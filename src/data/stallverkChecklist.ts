export type CheckItem = {
  id: string
  label: string
  hint?: string
}

export type CheckSection = {
  id: string
  title: string
  items: CheckItem[]
}

export const STALLVERK_SECTIONS: CheckSection[] = [
  {
    id: 'fore',
    title: 'Före besök',
    items: [
      {
        id: 'fore-1',
        label: 'Ha denna plan + V4 + foton 3646–3656 + blank kvartalschecklista',
      },
      { id: 'fore-2', label: 'Tom tabell (plats-ID, märkdata, foto, FA/HG) i telefon/Sheets' },
      {
        id: 'fore-3',
        label: 'Tillträde klart — Menigo endast om enstaka fråga',
        hint: 'Johan har fullt tillträde',
      },
    ],
  },
  {
    id: 'antal',
    title: 'Antal ställverk / elrum',
    items: [
      {
        id: 'antal-1',
        label: 'Bekräfta: fler huvudställverk än HT 0,4 kV (070636)?',
        hint: 'Ja / Nej / Osäkert — spekulera inte',
      },
      { id: 'antal-2', label: 'Notera plats/rum/foto-ID om ja' },
      {
        id: 'antal-3',
        label: 'Elrum 100A / 202 / Traforum — vad är de?',
        hint: 'Ej anta = huvudställverk',
      },
    ],
  },
  {
    id: 'ht',
    title: 'HT 070636 — anläggning',
    items: [
      {
        id: 'ht-1',
        label: 'HT-skylt: fabrikat, order 0070639, ritn. 070636, år',
      },
      { id: 'ht-2', label: 'Foto rumsdörr/skylt + HT-skylt' },
      { id: 'ht-3', label: 'Översikt lineup T1–T3 + sektionering' },
      { id: 'ht-4', label: 'Vägg: huvudledningsschema + effektbrytar-tabell' },
      { id: 'ht-5', label: 'Enlinje: Trafo 1–3 → T1–T3; kylmaskinsskena; elpanna' },
      { id: 'ht-6', label: 'Styr truckladd: tryckvakt / 230 VAC / tidrelä (om synligt)' },
      { id: 'ht-7', label: 'Reservkraft-gränssnitt synligt på 0,4 kV? (förväntat HS)' },
      { id: 'ht-8', label: 'Serviceetiketter Sevab / Assemblin / övrigt' },
    ],
  },
  {
    id: 't1',
    title: 'Skåp T1',
    items: [
      { id: 't1-1', label: 'Skåp-ID / huvudbrytare-etikett T1' },
      { id: 't1-2', label: 'Foto översikt + närbild huvudbrytare' },
      { id: 't1-3', label: 'Typ: ABB SACE E2N 20? Trip PR121/P? 2000 A?' },
      { id: 't1-4', label: 'Status synlig: ON / fjäder DISCHARGED? (läs endast)' },
      { id: 't1-5', label: 'Damm/skada/anmärkning' },
      { id: 't1-6', label: 'Sektioneringsbrytare / SB i sektionen' },
      { id: 't1-7', label: 'Utgående fack — lista ID + lasttext' },
      { id: 't1-8', label: 'Truckladd i skåpet? (≈ A1H/A1J)' },
      { id: 't1-9', label: 'Mätare / CT / displayvärden om synliga' },
      { id: 't1-10', label: 'Etiketttext ordagrant (MAX vs INSTÄLLD)' },
    ],
  },
  {
    id: 't2',
    title: 'Skåp T2',
    items: [
      { id: 't2-1', label: 'Skåp-ID / huvudbrytare-etikett T2' },
      { id: 't2-2', label: 'Foto översikt + närbild huvudbrytare' },
      { id: 't2-3', label: 'Typ: ABB SACE E2N 20? Trip PR121/P? 2000 A?' },
      { id: 't2-4', label: 'Status synlig: ON / fjäder DISCHARGED? (läs endast)' },
      { id: 't2-5', label: 'Damm/skada/anmärkning' },
      { id: 't2-6', label: 'Sektioneringsbrytare / SB i sektionen' },
      { id: 't2-7', label: 'Utgående fack — lista ID + lasttext' },
      { id: 't2-8', label: 'Truckladd i skåpet? (≈ A1D)' },
      { id: 't2-9', label: 'Mätare / CT / displayvärden om synliga' },
      { id: 't2-10', label: 'Etiketttext ordagrant (MAX vs INSTÄLLD)' },
    ],
  },
  {
    id: 't3',
    title: 'Skåp T3',
    items: [
      { id: 't3-1', label: 'Skåp-ID / huvudbrytare-etikett T3' },
      { id: 't3-2', label: 'Foto översikt + närbild huvudbrytare' },
      { id: 't3-3', label: 'Typ: ABB SACE E2N 20? Trip PR121/P? 2000 A?' },
      { id: 't3-4', label: 'Status synlig: ON / fjäder DISCHARGED? (läs endast)' },
      { id: 't3-5', label: 'Damm/skada/anmärkning' },
      { id: 't3-6', label: 'Sektioneringsbrytare / SB i sektionen' },
      { id: 't3-7', label: 'Utgående fack — lista ID + lasttext' },
      { id: 't3-8', label: 'Truckladd i skåpet? (≈ A1C)' },
      { id: 't3-9', label: 'Mätare / CT / displayvärden om synliga' },
      { id: 't3-10', label: 'Etiketttext ordagrant (MAX vs INSTÄLLD)' },
    ],
  },
  {
    id: 'truck',
    title: 'Truckladd (fyra kända)',
    items: [
      {
        id: 'truck-16',
        label: '16 A1H — etikett + gul lapp; MAX/In; inställd; foto',
        hint: 'Mejl: krånglar',
      },
      {
        id: 'truck-17',
        label: '17 A1J — etikett ≠ “12 A1J”?; MAX/In; inställd; foto',
        hint: 'Mejl skrev “12”',
      },
      {
        id: 'truck-22',
        label: '22 A1D (frys) — MAX 200? In 250?; INSTÄLLD 250?; foto',
        hint: 'MAX≠INSTÄLLD?',
      },
      {
        id: 'truck-32',
        label: '32 A1C (frys) — MAX 200? In 250?; INSTÄLLD 250?; foto',
        hint: 'MAX≠INSTÄLLD?',
      },
      { id: 'truck-extra', label: 'Canalis/skenor A1P/A1R, reserv-fack, lappar 31–35 om synliga' },
    ],
  },
  {
    id: 'efter',
    title: 'Efter besök',
    items: [
      { id: 'efter-1', label: 'Fyll output-mall samma dag (sammanfattning + objekttabell)' },
      { id: 'efter-2', label: 'Fotoindex: foto-ID → filnamn → objekt-ID' },
      { id: 'efter-3', label: 'Avvikelser: 12 vs 17, MAX vs INSTÄLLD, 16 A1H-status' },
      { id: 'efter-4', label: 'Gaplista: ställverk/truck/reservkraft saknas i Bilaga 1' },
      {
        id: 'efter-5',
        label: 'Skicka endast frågor som behöver beslut till Linus/Menigo',
      },
    ],
  },
]

export const STALLVERK_SAFETY = [
  'Ingen strömbrytning — endast okulär inventering.',
  'ESA: endast behörig personal i ställverksrum (Johan: ESA 14).',
  'Kyl/frys: max 12–18 h utan ström → kassation — rör inte brytare.',
  'Håll luckor stängda efter foto.',
] as const

export const KNOWN_IDS = [
  { id: '070636 / 0070639', meaning: 'HT Ställverk AB 0,4 kV' },
  { id: 'T1–T3', meaning: 'Huvudbrytare ABB SACE E2N 20 / PR121/P / 2000 A' },
  { id: '16 A1H', meaning: 'Truckladd 1 (T1) — mejl krångel' },
  { id: '17 A1J', meaning: 'Truckladd 2 (T1) — mejl “12 A1J”?' },
  { id: '22 A1D', meaning: 'Truckladd frys (T2)' },
  { id: '32 A1C', meaning: 'Truckladd frys (T3)' },
] as const
