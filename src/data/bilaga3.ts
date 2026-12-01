export type FaHgRow = {
  object: string
  owner: string
  drift: string
  uh: string
  utbyte: string
  inventering: string
  highlight?: boolean
}

export const FA_HG_HIGHLIGHTS: FaHgRow[] = [
  {
    object: 'Ställverk / elcentraler / pannrum',
    owner: 'HV',
    drift: 'HV',
    uh: 'HV',
    utbyte: 'HV',
    inventering: 'FA = HV alla. Ej i Bilaga 1 → plats-ID + gaplista.',
    highlight: true,
  },
  {
    object: 'Elanläggningar fram t.o.m. centraler',
    owner: 'HV',
    drift: 'HV',
    uh: 'HV',
    utbyte: 'HV',
    inventering: 'FA.',
    highlight: true,
  },
  {
    object: 'Truckladdningsaggregat',
    owner: 'HG',
    drift: 'HG',
    uh: 'HG',
    utbyte: 'HG',
    inventering: 'HG alla. Ej i Bilaga 1. Inventera fack i ställverket ändå.',
    highlight: true,
  },
  {
    object: 'Reservkraftanläggning',
    owner: 'HG',
    drift: 'HG',
    uh: 'HG',
    utbyte: 'HG',
    inventering: 'HG alla. Ej i Bilaga 1. Förväntat: HS-sida (Assemblin).',
    highlight: true,
  },
  {
    object: 'Komfortkyla (styr, aggregat, fläktar, köldbärare, service)',
    owner: 'HV',
    drift: 'HV',
    uh: 'HV',
    utbyte: 'HV',
    inventering: 'HV alla. Bilaga 1: LA01-E4, LA01-E5 (+ LA01 kylbatteri).',
    highlight: true,
  },
  {
    object: 'Processkyl / frys- & kallager (styr, aggregat, fläktar …)',
    owner: 'HV',
    drift: 'HG',
    uh: 'HG',
    utbyte: 'HG',
    inventering: 'HV äger; HG drift·UH·utbyte. Ej i Bilaga 1 — skilj från komfort.',
    highlight: true,
  },
  {
    object: 'Temperaturlarm kyl/frys · driftlarm processkyla',
    owner: 'HV',
    drift: 'HG',
    uh: 'HG',
    utbyte: 'HG',
    inventering: 'HV äger / HG drift·UH.',
  },
  {
    object: 'Centralventilation, aggregat, kanaler, styr, filter, service',
    owner: 'HV',
    drift: 'HV',
    uh: 'HV',
    utbyte: 'HV',
    inventering: 'HV alla. Bilaga 1: LA01–LA07 + FF1.',
  },
  {
    object: 'Luftvärmare (aerotemprar)',
    owner: 'HV',
    drift: 'HG',
    uh: 'HG',
    utbyte: 'HV',
    inventering: 'HV äger; drift ofta HG. Bilaga 1: LV1–LV20.',
  },
  {
    object: 'Värme / pannor / VVB / UC-relaterat',
    owner: 'HV',
    drift: 'HV',
    uh: 'HV',
    utbyte: 'HV',
    inventering: 'HV alla. Bilaga 1: UC.',
  },
]

export const FA_HG_NOTE =
  'Källa: Sodexo/Menigo Bilaga 3 (191220). Vanås-utkast Bilaga3_… gäller inte än. HV = hyresvärd/FA · HG = hyresgäst.'
