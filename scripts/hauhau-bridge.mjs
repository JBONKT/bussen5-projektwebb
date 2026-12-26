#!/usr/bin/env node
// Brygga mellan inventeringsappen och HauHau.
// Standard: lyssnar endast på localhost. Sätt BUSSEN5_BRIDGE_HOST för ett annat bind-värdnamn.
import { spawn } from 'node:child_process'
import { randomBytes, randomUUID, timingSafeEqual } from 'node:crypto'
import { existsSync, realpathSync } from 'node:fs'
import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import http from 'node:http'
import { homedir, networkInterfaces } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const PORT = Number(process.env.BUSSEN5_BRIDGE_PORT ?? 5175)
const HOST = process.env.BUSSEN5_BRIDGE_HOST ?? '127.0.0.1'
const HOME = homedir()
const PROGRESS_FILE = path.join(HOME, '.hauhau', 'bussen5', 'progress.json')
const BUSSEN5_BIN = process.env.BUSSEN5_BIN ?? path.join(HOME, '.local', 'bin', 'bussen5')
const MAX_BODY = 256_000
const MAX_PROMPT = 2000
const ASK_TIMEOUT_MS = 280_000
const KILL_GRACE_MS = 5_000
const APP_PORTS = new Set(['5173', '4173', '5174', '4174'])
const STATUSES = new Set(['ej_besokt', 'ok', 'anmarkning', 'akut', 'ej_patraffat'])
const ANSI = new RegExp(`${String.fromCharCode(27)}\\[[0-9;?]*[ -/]*[@-~]`, 'g')

const TOKEN = resolveToken()
const children = new Set()

let askBusy = false
let stateChain = Promise.resolve()
let shuttingDown = false

function resolveToken() {
  const fromEnv = process.env.BUSSEN5_BRIDGE_TOKEN?.trim()
  if (fromEnv) return fromEnv
  return randomBytes(32).toString('hex')
}

function isPrivateHostname(host) {
  if (!host) return false
  const h = host.toLowerCase()
  if (h === 'localhost' || h === '127.0.0.1' || h === '[::1]' || h === '::1') return true
  // IPv4 private / link-local
  if (/^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(h)) return true
  if (/^192\.168\.\d{1,3}\.\d{1,3}$/.test(h)) return true
  if (/^172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3}$/.test(h)) return true
  if (/^169\.254\.\d{1,3}\.\d{1,3}$/.test(h)) return true
  // Common .local mDNS name on LAN
  if (h.endsWith('.local')) return true
  return false
}

function parseHostHeader(hostHeader) {
  if (!hostHeader || typeof hostHeader !== 'string') return null
  const raw = hostHeader.trim().toLowerCase()
  if (!raw) return null
  if (raw.startsWith('[')) {
    const end = raw.indexOf(']')
    if (end === -1) return null
    const hostname = raw.slice(0, end + 1)
    const rest = raw.slice(end + 1)
    if (!rest) return { hostname, port: '' }
    if (!rest.startsWith(':')) return null
    return { hostname, port: rest.slice(1) }
  }
  const colon = raw.lastIndexOf(':')
  if (colon === -1) return { hostname: raw, port: '' }
  if (raw.indexOf(':') !== colon) return { hostname: raw, port: '' }
  return { hostname: raw.slice(0, colon), port: raw.slice(colon + 1) }
}

function allowedHostnames() {
  const names = new Set(['localhost', '127.0.0.1', '[::1]', '::1'])
  if (HOST && HOST !== '0.0.0.0' && HOST !== '::') names.add(HOST.toLowerCase())
  if (HOST === '0.0.0.0' || HOST === '::') {
    for (const list of Object.values(networkInterfaces())) {
      for (const net of list ?? []) {
        if (net.family === 'IPv4' && isPrivateHostname(net.address)) names.add(net.address)
      }
    }
  }
  return names
}

function isAllowedHost(hostHeader) {
  const parsed = parseHostHeader(hostHeader)
  if (!parsed) return false
  const expectedPort = String(PORT)
  if (parsed.port) {
    if (parsed.port !== expectedPort) return false
  } else if (PORT !== 80) {
    return false
  }
  const hostname = parsed.hostname.replace(/^\[|\]$/g, '')
  const allowed = allowedHostnames()
  if (allowed.has(parsed.hostname) || allowed.has(hostname)) return true
  if ((HOST === '0.0.0.0' || HOST === '::') && isPrivateHostname(hostname)) return true
  return false
}

function isAllowedOrigin(origin) {
  if (!origin) return false
  try {
    const u = new URL(origin)
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return false
    if (!APP_PORTS.has(u.port || (u.protocol === 'https:' ? '443' : '80'))) return false
    return isPrivateHostname(u.hostname)
  } catch {
    return false
  }
}

function tokensMatch(provided, expected) {
  const a = Buffer.from(String(provided ?? ''), 'utf8')
  const b = Buffer.from(String(expected ?? ''), 'utf8')
  if (a.length !== b.length) {
    timingSafeEqual(b, b)
    return false
  }
  return timingSafeEqual(a, b)
}

function bearerToken(req) {
  const header = req.headers.authorization
  if (!header || typeof header !== 'string') return ''
  const match = /^Bearer\s+(\S+)$/i.exec(header.trim())
  return match ? match[1] : ''
}

function lanUrls() {
  const urls = [`http://127.0.0.1:${PORT}`]
  if (HOST === '127.0.0.1' || HOST === 'localhost' || HOST === '::1') return urls
  for (const list of Object.values(networkInterfaces())) {
    for (const net of list ?? []) {
      if (net.family !== 'IPv4' || net.internal) continue
      if (isPrivateHostname(net.address)) urls.push(`http://${net.address}:${PORT}`)
    }
  }
  return urls
}

function safeArg(text) {
  return text.startsWith('-') ? `Notering: ${text}` : text
}

function emptyProgress() {
  return { manualDone: {}, objects: {}, counts: {}, visits: [], lastStep: '', updatedAt: '' }
}

async function readProgress() {
  try {
    const parsed = JSON.parse(await readFile(PROGRESS_FILE, 'utf8'))
    return { ...emptyProgress(), ...parsed }
  } catch {
    return emptyProgress()
  }
}

async function writeProgress(progress) {
  await mkdir(path.dirname(PROGRESS_FILE), { recursive: true })
  const tmp = path.join(path.dirname(PROGRESS_FILE), `${randomUUID()}.tmp`)
  try {
    await writeFile(tmp, `${JSON.stringify(progress, null, 2)}\n`, 'utf8')
    await rename(tmp, PROGRESS_FILE)
  } catch (err) {
    await unlink(tmp).catch(() => {})
    throw err
  }
}

function enqueueState(task) {
  const run = stateChain.then(task, task)
  stateChain = run.then(
    () => undefined,
    () => undefined,
  )
  return run
}

function sanitizeState(body) {
  const manualDone = {}
  for (const [id, mark] of Object.entries(body.manualDone ?? {})) {
    if (!/^s\d+[\w-]*$/.test(id) || typeof mark !== 'object' || mark === null) continue
    manualDone[id] = {
      at: String(mark.at ?? '').slice(0, 10),
      note: String(mark.note ?? '').slice(0, 500),
      by: String(mark.by ?? 'bussen5-app').slice(0, 40),
    }
  }
  const objects = {}
  for (const [id, o] of Object.entries(body.objects ?? {})) {
    if (typeof o !== 'object' || o === null || !STATUSES.has(o.status)) continue
    objects[String(id).slice(0, 80)] = {
      status: o.status,
      photos: Number.isFinite(o.photos) ? Math.max(0, Math.trunc(o.photos)) : 0,
    }
  }
  const counts = {}
  for (const [module, c] of Object.entries(body.counts ?? {})) {
    if (typeof c !== 'object' || c === null) continue
    counts[String(module).slice(0, 20)] = {
      total: Math.max(0, Math.trunc(Number(c.total) || 0)),
      visited: Math.max(0, Math.trunc(Number(c.visited) || 0)),
    }
  }
  return { manualDone, objects, counts, lastStep: String(body.lastStep ?? '').slice(0, 60) }
}

function stopChild(child) {
  if (!child || child.killed || child.exitCode !== null) return
  child.kill('SIGTERM')
  const killer = setTimeout(() => {
    if (child.exitCode === null) child.kill('SIGKILL')
  }, KILL_GRACE_MS)
  child.once('close', () => clearTimeout(killer))
}

function run(args, timeoutMs) {
  return new Promise((resolve) => {
    if (shuttingDown) {
      resolve({ ok: false, output: 'bryggan stänger' })
      return
    }
    if (!existsSync(BUSSEN5_BIN)) {
      resolve({ ok: false, output: `hittar inte ${BUSSEN5_BIN}` })
      return
    }
    const child = spawn(BUSSEN5_BIN, args, { stdio: ['ignore', 'pipe', 'pipe'] })
    children.add(child)
    let output = ''
    const collect = (chunk) => {
      output += chunk.toString('utf8')
      if (output.length > 200_000) output = output.slice(-200_000)
    }
    child.stdout.on('data', collect)
    child.stderr.on('data', collect)
    const timer = setTimeout(() => stopChild(child), timeoutMs)
    child.on('error', (err) => {
      clearTimeout(timer)
      children.delete(child)
      resolve({ ok: false, output: err.message })
    })
    child.on('close', (code) => {
      clearTimeout(timer)
      children.delete(child)
      resolve({ ok: code === 0, output: output.replace(ANSI, '').trim() })
    })
  })
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0
    let tooLarge = false
    const chunks = []
    req.on('data', (chunk) => {
      if (tooLarge) return
      size += chunk.length
      if (size > MAX_BODY) {
        tooLarge = true
        const err = new Error('för stor förfrågan')
        err.statusCode = 413
        req.pause()
        reject(err)
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      if (tooLarge) return
      try {
        resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {})
      } catch {
        reject(new Error('ogiltig JSON'))
      }
    })
    req.on('error', reject)
  })
}

function send(res, status, payload, origin) {
  const headers = { 'Content-Type': 'application/json; charset=utf-8' }
  if (status === 413) headers.Connection = 'close'
  if (origin && isAllowedOrigin(origin)) {
    headers['Access-Control-Allow-Origin'] = origin
    headers.Vary = 'Origin'
  }
  res.writeHead(status, headers)
  res.end(JSON.stringify(payload))
}

async function handleState(body) {
  const incoming = sanitizeState(body)
  const current = await readProgress()
  const newlyDone = Object.keys(incoming.manualDone).filter((id) => !current.manualDone[id])
  await writeProgress({
    ...current,
    manualDone: incoming.manualDone,
    objects: incoming.objects,
    counts: incoming.counts,
    lastStep: incoming.lastStep || current.lastStep,
    updatedAt: new Date().toISOString(),
  })
  const remembered = []
  for (const id of newlyDone) {
    const note = incoming.manualDone[id].note
    const result = await run(['klar', id, ...(note ? [safeArg(note)] : [])], 60_000)
    remembered.push({ id, ok: result.ok })
  }
  return { ok: true, remembered }
}

function reject(res, status, error, origin) {
  send(res, status, { ok: false, error }, origin)
}

const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin
  if (!isAllowedHost(req.headers.host)) {
    reject(res, 403, 'host ej tillåten', undefined)
    return
  }
  if (!isAllowedOrigin(origin)) {
    reject(res, 403, 'origin ej tillåten', undefined)
    return
  }
  if (req.method === 'OPTIONS') {
    const headers = {
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '600',
      Vary: 'Origin',
      'Access-Control-Allow-Origin': origin,
    }
    res.writeHead(204, headers)
    res.end()
    return
  }
  if (!tokensMatch(bearerToken(req), TOKEN)) {
    reject(res, 401, 'ogiltig eller saknad token', origin)
    return
  }
  try {
    const url = new URL(req.url ?? '/', `http://${req.headers.host}`)
    if (req.method === 'GET' && url.pathname === '/health') {
      send(res, 200, { ok: true }, origin)
    } else if (req.method === 'GET' && url.pathname === '/progress') {
      send(res, 200, await readProgress(), origin)
    } else if (req.method === 'POST' && url.pathname === '/state') {
      const body = await readBody(req)
      send(res, 200, await enqueueState(() => handleState(body)), origin)
    } else if (req.method === 'POST' && url.pathname === '/visit') {
      const body = await readBody(req)
      const note = String(body.note ?? '').slice(0, 300)
      send(res, 200, await run(['besok', ...(note ? [safeArg(note)] : [])], 60_000), origin)
    } else if (req.method === 'POST' && url.pathname === '/ask') {
      const body = await readBody(req)
      const prompt = String(body.prompt ?? '').trim()
      if (!prompt || prompt.length > MAX_PROMPT) {
        send(res, 400, { ok: false, output: `fråga 1-${MAX_PROMPT} tecken` }, origin)
      } else if (askBusy) {
        send(res, 429, { ok: false, output: 'HauHau svarar redan på en fråga, vänta' }, origin)
      } else {
        askBusy = true
        try {
          send(res, 200, await run(['fraga', safeArg(prompt)], ASK_TIMEOUT_MS), origin)
        } finally {
          askBusy = false
        }
      }
    } else {
      send(res, 404, { ok: false, error: 'okänd väg' }, origin)
    }
  } catch (err) {
    const status = err && typeof err === 'object' && 'statusCode' in err ? Number(err.statusCode) || 400 : 400
    send(res, status, { ok: false, error: err instanceof Error ? err.message : 'fel' }, origin)
    if (status === 413) {
      // Drain the unread body so the client can finish writing and read the 413.
      req.resume()
    }
  }
})

function waitForChild(child) {
  return new Promise((resolve) => {
    if (!child || child.exitCode !== null) {
      resolve()
      return
    }
    child.once('close', resolve)
  })
}

async function shutdown() {
  if (shuttingDown) return
  shuttingDown = true
  const closed = new Promise((resolve) => server.close(resolve))
  const deadline = Date.now() + KILL_GRACE_MS + 250
  while (Date.now() < deadline) {
    const live = [...children]
    for (const child of live) stopChild(child)
    if (live.length === 0) break
    await Promise.race([
      Promise.all(live.map((child) => waitForChild(child))),
      new Promise((resolve) => setTimeout(resolve, 50)),
    ])
  }
  for (const child of children) {
    if (child.exitCode === null) child.kill('SIGKILL')
  }
  await Promise.race([
    closed,
    new Promise((resolve) => setTimeout(resolve, Math.max(0, deadline - Date.now()))),
  ])
  process.exit(0)
}

function isDirectRun() {
  const entry = process.argv[1]
  if (!entry) return false
  try {
    return realpathSync(fileURLToPath(import.meta.url)) === realpathSync(entry)
  } catch {
    return false
  }
}

if (isDirectRun()) {
  process.on('SIGTERM', shutdown)
  process.on('SIGINT', shutdown)
  server.listen(PORT, HOST, () => {
    console.log(`HauHau-brygga bind ${HOST}:${PORT}`)
    for (const url of lanUrls()) console.log(`  ${url}`)
    if (!process.env.BUSSEN5_BRIDGE_TOKEN?.trim()) {
      console.log(`Tillfällig Bearer-token (sätt BUSSEN5_BRIDGE_TOKEN för en fast token): ${TOKEN}`)
    } else {
      console.log('Bearer-token krävs (Authorization: Bearer …)')
    }
    console.log('CORS: http(s) från privat LAN-IP / localhost på port 5173, 4173, 5174 eller 4174')
  })
}

export {
  HOST,
  MAX_BODY,
  PORT,
  TOKEN,
  isAllowedHost,
  isAllowedOrigin,
  server,
  tokensMatch,
}
