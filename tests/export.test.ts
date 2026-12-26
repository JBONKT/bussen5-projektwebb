import { describe, expect, it } from 'vitest'
import { escapeCsv, toCsv } from '../src/field/lib/export'
import type { InventoryObject } from '../src/field/types'

describe('escapeCsv', () => {
  it('prefixes formula-like cells', () => {
    expect(escapeCsv('=1+1')).toBe("'=1+1")
    expect(escapeCsv('+SUM(A1)')).toBe("'+SUM(A1)")
    expect(escapeCsv('-2')).toBe("'-2")
    expect(escapeCsv('@cmd')).toBe("'@cmd")
    expect(escapeCsv('\tsecret')).toBe("'\tsecret")
    expect(escapeCsv('\rhidden')).toBe('"\'\rhidden"')
  })

  it('still quotes commas and quotes', () => {
    expect(escapeCsv('a,b')).toBe('"a,b"')
    expect(escapeCsv('säg "hej"')).toBe('"säg ""hej"""')
  })

  it('neutralizes formulas in exported rows', () => {
    const row = {
      inventarieId: '=HYPERLINK("http://evil")',
      systemTyp: 'Pump',
      plats: '',
      tillverkare: '',
      typRating: '',
      ar: '',
      status: 'ok',
      faHg: 'HV',
      lastbeskrivning: '',
      matadZon: '',
      serviceaktor: '',
      senasteService: '',
      bilaga1Id: '',
      gapVsBilaga1: false,
      notes: '',
      module: 'objekt',
      seeded: false,
      photoIds: [],
      createdAt: '',
      updatedAt: '',
      id: '1',
    } as InventoryObject
    const csv = toCsv([row])
    expect(csv).toContain(`"'=HYPERLINK(""http://evil"")"`)
  })
})
