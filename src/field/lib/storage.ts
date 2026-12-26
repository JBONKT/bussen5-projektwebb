import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import { FA_HG_HINTS, OBJEKT_SEED, STALLVERK_SEED } from '../data/seed'
import type { InventoryObject, PhotoRecord, SeedTemplate } from '../types'

const LS_KEY = 'bussen5-inventering-v1'
const LS_CORRUPT_PREFIX = `${LS_KEY}-corrupt-`
const DB_NAME = 'bussen5-photos'
const DB_VERSION = 1

let lastLoadWarning = ''

export function getStorageWarning(): string {
  return lastLoadWarning
}

function backupCorruptJson(raw: string): void {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key?.startsWith(LS_CORRUPT_PREFIX) && localStorage.getItem(key) === raw) return
    }
    localStorage.setItem(`${LS_CORRUPT_PREFIX}${Date.now()}`, raw)
  } catch {
    // Quota or private mode: keep going so the field app still opens.
  }
}

function seedObjects(): InventoryObject[] {
  return [...STALLVERK_SEED, ...OBJEKT_SEED].map(fromSeed)
}

interface PhotoDB extends DBSchema {
  photos: {
    key: string
    value: PhotoRecord
    indexes: { 'by-object': string }
  }
}

let dbPromise: Promise<IDBPDatabase<PhotoDB>> | null = null

function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`
}

function fromSeed(t: SeedTemplate): InventoryObject {
  const now = new Date().toISOString()
  const checklist: Record<string, string> = {}
  for (const k of t.checklistKeys ?? []) checklist[k] = ''
  return {
    id: uid(),
    inventarieId: t.inventarieId,
    systemTyp: t.systemTyp,
    plats: t.plats,
    tillverkare: t.tillverkare,
    typRating: t.typRating,
    ar: t.ar,
    status: 'ej_besokt',
    faHg: t.faHg,
    lastbeskrivning: t.lastbeskrivning ?? '',
    matadZon: '',
    serviceaktor: '',
    senasteService: '',
    bilaga1Id: t.bilaga1Id,
    gapVsBilaga1: t.gapVsBilaga1,
    notes: t.notes,
    module: t.module,
    seeded: true,
    photoIds: [],
    checklist: Object.keys(checklist).length ? checklist : undefined,
    createdAt: now,
    updatedAt: now,
  }
}

export function loadObjects(): InventoryObject[] {
  lastLoadWarning = ''
  const raw = localStorage.getItem(LS_KEY)
  if (!raw) {
    const seeded = seedObjects()
    saveObjects(seeded)
    return seeded
  }
  try {
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) {
      throw new Error('sparad data är inte en lista')
    }
    return parsed as InventoryObject[]
  } catch {
    backupCorruptJson(raw)
    lastLoadWarning =
      'Sparad inventeringsdata var skadad. En backup av original-JSON finns i webbläsaren; seed-data har laddats i vyn utan att radera backupen.'
    return seedObjects()
  }
}

export function saveObjects(objects: InventoryObject[]): void {
  localStorage.setItem(LS_KEY, JSON.stringify(objects))
}

export function upsertObject(
  objects: InventoryObject[],
  obj: InventoryObject,
): InventoryObject[] {
  const next = [...objects]
  const i = next.findIndex((o) => o.id === obj.id)
  const updated = { ...obj, updatedAt: new Date().toISOString() }
  if (i >= 0) next[i] = updated
  else next.push(updated)
  saveObjects(next)
  return next
}

export function deleteObject(
  objects: InventoryObject[],
  id: string,
): InventoryObject[] {
  const next = objects.filter((o) => o.id !== id)
  saveObjects(next)
  void deletePhotosForObject(id)
  return next
}

export async function resetToSeed(): Promise<InventoryObject[]> {
  await clearPhotos()
  localStorage.removeItem(LS_KEY)
  return loadObjects()
}

export async function clearPhotos(): Promise<void> {
  const db = await getDb()
  await db.clear('photos')
}

function getDb() {
  if (!dbPromise) {
    dbPromise = openDB<PhotoDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        const store = db.createObjectStore('photos', { keyPath: 'id' })
        store.createIndex('by-object', 'objectId')
      },
    })
  }
  return dbPromise
}

export async function savePhoto(
  objectId: string,
  blob: Blob,
  caption = '',
): Promise<PhotoRecord> {
  const record: PhotoRecord = {
    id: uid(),
    objectId,
    blob,
    mimeType: blob.type || 'image/jpeg',
    createdAt: new Date().toISOString(),
    caption,
  }
  const db = await getDb()
  await db.put('photos', record)
  return record
}

export async function getPhotosForObject(objectId: string): Promise<PhotoRecord[]> {
  const db = await getDb()
  return db.getAllFromIndex('photos', 'by-object', objectId)
}

export async function deletePhoto(id: string): Promise<void> {
  const db = await getDb()
  await db.delete('photos', id)
}

async function deletePhotosForObject(objectId: string): Promise<void> {
  const photos = await getPhotosForObject(objectId)
  const db = await getDb()
  await Promise.all(photos.map((p) => db.delete('photos', p.id)))
}

export async function getAllPhotos(): Promise<PhotoRecord[]> {
  const db = await getDb()
  return db.getAll('photos')
}

export function createBlank(module: InventoryObject['module']): InventoryObject {
  const now = new Date().toISOString()
  return {
    id: uid(),
    inventarieId: '',
    systemTyp: 'Övrigt',
    plats: '',
    tillverkare: '',
    typRating: '',
    ar: '',
    status: 'ej_besokt',
    faHg: module === 'stallverk' ? 'HV' : '',
    lastbeskrivning: '',
    matadZon: '',
    serviceaktor: '',
    senasteService: '',
    bilaga1Id: '',
    gapVsBilaga1: module === 'stallverk',
    notes: '',
    module,
    seeded: false,
    photoIds: [],
    createdAt: now,
    updatedAt: now,
  }
}

function regexMatches(pattern: RegExp, text: string): boolean {
  pattern.lastIndex = 0
  return pattern.test(text)
}

export function hintFaHg(
  systemTyp: string,
  inventarieId: string,
): { faHg: InventoryObject['faHg']; note: string } | null {
  const text = `${systemTyp} ${inventarieId}`
  for (const h of FA_HG_HINTS) {
    const ok =
      typeof h.match === 'string'
        ? text.toLowerCase().includes(h.match.toLowerCase())
        : regexMatches(h.match, text) || regexMatches(h.match, inventarieId)
    if (ok) return { faHg: h.faHg, note: h.note }
  }
  return null
}
