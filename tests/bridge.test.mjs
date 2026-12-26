import { spawn } from 'node:child_process'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import http from 'node:http'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, describe, expect, it } from 'vitest'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const BRIDGE = path.join(ROOT, 'scripts', 'hauhau-bridge.mjs')
const TOKEN = 'test-bridge-token-value'
const ORIGIN = 'http://127.0.0.1:5174'

/** @type {import('node:child_process').ChildProcess[]} */
const children = []
/** @type {string[]} */
const homes = []

afterEach(async () => {
  for (const child of children.splice(0)) {
    if (child.exitCode === null) child.kill('SIGKILL')
  }
  for (const home of homes.splice(0)) {
    await rm(home, { recursive: true, force: true })
  }
})

function listenPort() {
  return 18000 + Math.floor(Math.random() * 1000)
}

async function startBridge() {
  const home = await mkdtemp(path.join(tmpdir(), 'bussen5-bridge-'))
  homes.push(home)
  const port = listenPort()
  const child = spawn(process.execPath, [BRIDGE], {
    cwd: ROOT,
    env: {
      ...process.env,
      HOME: home,
      BUSSEN5_BRIDGE_HOST: '127.0.0.1',
      BUSSEN5_BRIDGE_PORT: String(port),
      BUSSEN5_BRIDGE_TOKEN: TOKEN,
      BUSSEN5_BIN: path.join(home, 'missing-bussen5'),
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  children.push(child)
  let output = ''
  child.stdout.on('data', (chunk) => {
    output += chunk.toString('utf8')
  })
  child.stderr.on('data', (chunk) => {
    output += chunk.toString('utf8')
  })
  const started = Date.now()
  while (Date.now() - started < 4000) {
    if (output.includes(`bind 127.0.0.1:${port}`)) break
    if (child.exitCode !== null) {
      throw new Error(`bridge exited early: ${output}`)
    }
    await new Promise((r) => setTimeout(r, 40))
  }
  if (!output.includes(`bind 127.0.0.1:${port}`)) {
    throw new Error(`bridge did not start: ${output}`)
  }
  return { child, port, home, output: () => output }
}

function request(port, { method = 'GET', path: reqPath = '/health', headers = {}, body } = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path: reqPath,
        method,
        headers,
      },
      (res) => {
        const chunks = []
        res.on('data', (c) => chunks.push(c))
        res.on('end', () => {
          const text = Buffer.concat(chunks).toString('utf8')
          let json = null
          try {
            json = text ? JSON.parse(text) : null
          } catch {
            json = text
          }
          resolve({ status: res.statusCode, json, text })
        })
      },
    )
    req.on('error', reject)
    if (body) req.write(body)
    req.end()
  })
}

function authHeaders(extra = {}) {
  return {
    Origin: ORIGIN,
    Authorization: `Bearer ${TOKEN}`,
    ...extra,
  }
}

describe('hauhau bridge security', () => {
  it('binds to 127.0.0.1 by default and hides filesystem paths on /health', async () => {
    const { port, output } = await startBridge()
    expect(output()).toMatch(/bind 127\.0\.0\.1:/)
    const res = await request(port, { headers: authHeaders() })
    expect(res.status).toBe(200)
    expect(res.json).toEqual({ ok: true })
    expect(JSON.stringify(res.json).includes('.hauhau')).toBe(false)
  })

  it('rejects missing or invalid bearer tokens', async () => {
    const { port } = await startBridge()
    const missing = await request(port, { headers: { Origin: ORIGIN } })
    expect(missing.status).toBe(401)
    const wrong = await request(port, {
      headers: { Origin: ORIGIN, Authorization: 'Bearer wrong-token' },
    })
    expect(wrong.status).toBe(401)
  })

  it('rejects missing or invalid Origin and invalid Host', async () => {
    const { port } = await startBridge()
    const noOrigin = await request(port, {
      headers: { Authorization: `Bearer ${TOKEN}` },
    })
    expect(noOrigin.status).toBe(403)
    const badOrigin = await request(port, {
      headers: { Origin: 'https://evil.example', Authorization: `Bearer ${TOKEN}` },
    })
    expect(badOrigin.status).toBe(403)
    const badHost = await request(port, {
      headers: {
        Origin: ORIGIN,
        Authorization: `Bearer ${TOKEN}`,
        Host: 'evil.example:5175',
      },
    })
    expect(badHost.status).toBe(403)
  })

  it('rejects oversized POST /state bodies and serializes writes', async () => {
    const { port, home } = await startBridge()
    const huge = JSON.stringify({ lastStep: 'x'.repeat(300_000) })
    const tooBig = await request(port, {
      method: 'POST',
      path: '/state',
      headers: {
        ...authHeaders(),
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(huge),
      },
      body: huge,
    })
    expect(tooBig.status).toBe(413)

    const payload = (step) =>
      JSON.stringify({
        manualDone: {},
        objects: {},
        counts: {},
        lastStep: step,
      })
    const [a, b] = await Promise.all([
      request(port, {
        method: 'POST',
        path: '/state',
        headers: { ...authHeaders(), 'Content-Type': 'application/json' },
        body: payload('s1-first'),
      }),
      request(port, {
        method: 'POST',
        path: '/state',
        headers: { ...authHeaders(), 'Content-Type': 'application/json' },
        body: payload('s2-second'),
      }),
    ])
    expect(a.status).toBe(200)
    expect(b.status).toBe(200)
    const saved = JSON.parse(await readFile(path.join(home, '.hauhau', 'bussen5', 'progress.json'), 'utf8'))
    expect(['s1-first', 's2-second']).toContain(saved.lastStep)
  })
})
