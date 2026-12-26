import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { getStorageWarning, hintFaHg, loadObjects } from '../src/field/lib/storage'

const LS_KEY = 'bussen5-inventering-v1'

function installMemoryStorage() {
  const store = new Map<string, string>()
  const memory: Storage = {
    get length() {
      return store.size
    },
    clear() {
      store.clear()
    },
    getItem(key) {
      return store.has(key) ? store.get(key)! : null
    },
    key(index) {
      return [...store.keys()][index] ?? null
    },
    removeItem(key) {
      store.delete(key)
    },
    setItem(key, value) {
      store.set(key, String(value))
    },
  }
  Object.defineProperty(globalThis, 'localStorage', { value: memory, configurable: true })
  return store
}

describe('loadObjects corrupt backup', () => {
  let store: Map<string, string>

  beforeEach(() => {
    store = installMemoryStorage()
  })

  afterEach(() => {
    store.clear()
  })

  it('backs up corrupt JSON, warns, and does not overwrite the original key', () => {
    const corrupt = '{not-json'
    localStorage.setItem(LS_KEY, corrupt)
    const objects = loadObjects()
    expect(objects.length).toBeGreaterThan(0)
    expect(getStorageWarning()).toMatch(/skadad/)
    expect(localStorage.getItem(LS_KEY)).toBe(corrupt)
    const backups = [...store.entries()].filter(([key]) => key.startsWith(`${LS_KEY}-corrupt-`))
    expect(backups).toHaveLength(1)
    expect(backups[0]?.[1]).toBe(corrupt)
    loadObjects()
    const backupsAfterReload = [...store.entries()].filter(([key]) => key.startsWith(`${LS_KEY}-corrupt-`))
    expect(backupsAfterReload).toHaveLength(1)
  })

  it('treats non-array JSON as corrupt', () => {
    localStorage.setItem(LS_KEY, '{"oops":true}')
    loadObjects()
    expect(getStorageWarning()).toMatch(/skadad/)
    expect(localStorage.getItem(LS_KEY)).toBe('{"oops":true}')
  })
})

describe('hintFaHg regexes', () => {
  it('matches Bilaga 1 ids even when system type comes first', () => {
    expect(hintFaHg('Tilluftsaggregat', 'LA01')?.faHg).toBe('HV')
    expect(hintFaHg('Luftvärmare', 'LV3')?.faHg).toBe('HV')
    expect(hintFaHg('Elpanna', 'UC')?.faHg).toBe('HV')
  })

  it('does not treat unrelated ids as Bilaga 1 ventilation objects', () => {
    expect(hintFaHg('Övrigt', 'TRAFORUM')).toBeNull()
  })
})
