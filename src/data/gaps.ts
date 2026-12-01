export type GapItem = {
  id: string
  title: string
  why: string
  faHg: string
  fieldIds: string
  action: string
}

export const GAPS: GapItem[] = [
  {
    id: 'stallverk',
    title: 'Ställverk / elcentraler',
    why: 'Saknas bland Bilaga 1:s 42 ID. Finns på plats (HT 0,4 kV, ritn. 070636).',
    faHg: 'HV alla (Bilaga 3)',
    fieldIds: 'SV-HT-070636 · T1 · T2 · T3 · fack-ID',
    action: 'Inventera med plats-ID i inventeringsappen (modul Ställverk).',
  },
  {
    id: 'processkyl',
    title: 'Processkyl / frys- & kallager',
    why: 'Endast komfortkyla LA01-E4/E5 i Bilaga 1. Process/frys finns på enlinje (LT/HT/AS-KYLA).',
    faHg: 'HV äger · HG drift/UH/utbyte',
    fieldIds: 'Plats-/zon-ID (inte LA-E4/E5)',
    action: 'Separata fältrader; förväxla inte med komfort.',
  },
  {
    id: 'truckladd',
    title: 'Truckladdningsaggregat',
    why: 'Ej listade i Bilaga 1. Fyra kända fack i ställverket.',
    faHg: 'HG alla',
    fieldIds: '16-A1H · 17-A1J · 22-A1D · 32-A1C',
    action: 'Inventera fack/etiketter; märk aggregatansvar HG.',
  },
  {
    id: 'reservkraft',
    title: 'Reservkraft',
    why: 'Ej i Bilaga 1. Assemblin: inmatning på högspänningssidan.',
    faHg: 'HG alla',
    fieldIds: 'Plats-ID / gränssnitt noterat',
    action: 'Okulär notering — ingen brytning.',
  },
  {
    id: 'rum',
    title: 'Rum / zon per objekt',
    why: 'Bilaga 1 anger inte plats/rum per objekt.',
    faHg: '—',
    fieldIds: 'Fältmärkning per besök',
    action: 'Lägg plats på varje rad i inventeringsappen.',
  },
  {
    id: 'nu06',
    title: 'NU 06 + Aff Teknik',
    why: 'Avtalets §7 Bilaga 3/4 saknas som filer i pack.',
    faHg: '—',
    fieldIds: '—',
    action: 'Not — blockerar inte inventeringsplanering.',
  },
]
