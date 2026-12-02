export type GapSeverity = 'critical' | 'high' | 'medium' | 'info'
export type GapCategory = 'el' | 'kyla' | 'plats' | 'dokument'

export type GapItem = {
  id: string
  title: string
  /** Why this is a discrepancy vs Bilaga 1 */
  why: string
  faHg: string
  /** Suggested field / plats IDs */
  fieldIds: string[]
  action: string
  severity: GapSeverity
  category: GapCategory
  /** What Bilaga 1 covers (or explicitly lacks) for this theme */
  bilaga1: string
  /** What exists on site / in Bilaga 3 */
  onSite: string
  /** Related Bilaga 1 IDs to cross-check in parallel (not the gap itself) */
  relatedBilaga1Ids?: string[]
  /** Short tag for cards */
  tag: string
}

export const GAP_SEVERITY_LABEL: Record<GapSeverity, string> = {
  critical: 'Kritisk',
  high: 'Hög',
  medium: 'Medel',
  info: 'Info',
}

export const GAP_CATEGORY_LABEL: Record<GapCategory, string> = {
  el: 'El / ställverk',
  kyla: 'Kyla / process',
  plats: 'Platsdata',
  dokument: 'Dokument',
}

/** Priority order for display */
export const SEVERITY_ORDER: GapSeverity[] = ['critical', 'high', 'medium', 'info']

export const GAPS: GapItem[] = [
  {
    id: 'stallverk',
    title: 'Ställverk / elcentraler',
why: 'Saknas i Bilaga 1-objektsförteckningen. Finns på plats (HT 0,4 kV, ritn. 070636).',
    faHg: 'HV alla (Bilaga 3)',
    fieldIds: ['SV-HT-070636', 'T1', 'T2', 'T3', 'fack-ID'],
    action: 'Inventera med plats-ID i inventeringsappen (modul Ställverk).',
    severity: 'critical',
    category: 'el',
    bilaga1: 'Inget ställverks-ID i Bilaga 1 (endast LA/LV/UC/övrigt).',
    onSite: 'HT Ställverk AB 0,4 kV · order 070636 · skåp T1–T3 · truckladd-fack · matning trafo 1–3.',
    relatedBilaga1Ids: ['UC'],
    tag: 'Prio 1',
  },
  {
    id: 'processkyl',
    title: 'Processkyl / frys- & kallager',
    why: 'Endast komfortkyla LA01-E4/E5 i Bilaga 1. Process/frys finns på enlinje (LT/HT/AS-KYLA).',
    faHg: 'HV äger · HG drift/UH/utbyte',
    fieldIds: ['Plats-/zon-ID', 'LT-KYLA', 'HT-KYLA', 'AS-KYLA'],
    action: 'Separata fältrader; förväxla inte med komfort.',
    severity: 'critical',
    category: 'kyla',
    bilaga1: 'Endast komfort: LA01-E4, LA01-E5 (+ LA01 kylbatteri ventilation).',
    onSite: 'Processkyl / frys- & kallager · skenor LT/HT/AS-KYLA · temperaturlarm process.',
    relatedBilaga1Ids: ['LA01-E4', 'LA01-E5', 'LA01'],
    tag: 'Split FA/HG',
  },
  {
    id: 'truckladd',
    title: 'Truckladdningsaggregat',
    why: 'Ej listade i Bilaga 1. Fyra kända fack i ställverket.',
    faHg: 'HG alla',
    fieldIds: ['16-A1H', '17-A1J', '22-A1D', '32-A1C'],
    action: 'Inventera fack/etiketter; märk aggregatansvar HG.',
    severity: 'high',
    category: 'el',
    bilaga1: 'Inga truckladd-ID.',
    onSite: 'Fack 16 A1H, 17 A1J, 22 A1D (frys), 32 A1C (frys) i HT-ställverk.',
    tag: 'HG',
  },
  {
    id: 'reservkraft',
    title: 'Reservkraft',
    why: 'Ej i Bilaga 1. Assemblin: inmatning på högspänningssidan.',
    faHg: 'HG alla',
    fieldIds: ['Plats-ID', 'HS-gränssnitt'],
    action: 'Okulär notering — ingen brytning.',
    severity: 'high',
    category: 'el',
    bilaga1: 'Inget reservkraft-ID.',
    onSite: 'Förväntad inmatning HS-sida (Assemblin). Bilaga 3 = HG alla.',
    tag: 'HG · no-break',
  },
  {
    id: 'rum',
    title: 'Rum / zon per objekt',
    why: 'Bilaga 1 anger inte plats/rum per objekt.',
    faHg: '—',
    fieldIds: ['Fältmärkning per besök'],
    action: 'Lägg plats på varje rad i inventeringsappen.',
    severity: 'medium',
    category: 'plats',
bilaga1: 'Bilaga 1 anger ID/komponenter — ingen rum/zon-kolumn.',
    onSite: 'Fält måste bära plats, zon och matad lasttext.',
    tag: 'Datakvalitet',
  },
  {
    id: 'nu06',
    title: 'NU 06 + Aff Teknik',
    why: 'Avtalets §7 Bilaga 3/4 saknas som filer i pack.',
    faHg: '—',
    fieldIds: [],
    action: 'Not — blockerar inte inventeringsplanering.',
    severity: 'info',
    category: 'dokument',
    bilaga1: 'Rondering hänvisar till AFF-lista som saknas i pack.',
    onSite: 'Inventering kan fortsätta; dokumentgap eskaleras separat.',
    relatedBilaga1Ids: ['Rondering enl bif. AFF-lista'],
    tag: 'Pack-not',
  },
]

export const GAP_COUNT = GAPS.length

export const PARALLEL_TRACKS = [
  {
    id: 'komfort',
    title: 'Komfortkyla — kryssa Bilaga 1',
    ids: ['LA01-E4', 'LA01-E5'],
    note: 'HV alla. Skilj från processkyl-gapet ovan.',
  },
  {
    id: 'uc',
    title: 'UC / elpanna',
    ids: ['UC'],
    note: 'Verifiera märkskylt (~500 kW mejl). Matning från ställverk.',
  },
  {
    id: 'vent',
    title: 'Ventilation LA / FF1 / LV',
ids: ['LA01–LA07', '…-FF1', 'LV1–LV20'],
    note: 'Avtalsfacit i Bilaga 1 (19 LA-rader inkl. FF1/ÖF1, 20 LV, ej gap). Kryssa parallellt.',
  },
] as const
