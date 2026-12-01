export type Question = {
  id: string
  title: string
  detail: string
  blocksInventory: boolean
  source: string
}

export const OPEN_QUESTIONS: Question[] = [
  {
    id: 'q1',
    title: 'Ett vs flera ställverk',
    detail:
      'Uppdrag säger ofta två; foto/ritn. 070636 visar en 0,4 kV-anläggning med tre skåp (T1–T3). Bekräfta övriga elrum (Elrum 100A/202, Traforum) på plats.',
    blocksInventory: false,
    source: 'stallverk-plan §2 · inventeringsplan §5',
  },
  {
    id: 'q2',
    title: '12 A1J vs 17 A1J',
    detail: 'Mejl skrev “12 A1J”; V4/foto visar 17 A1J. Verifiera etikett.',
    blocksInventory: false,
    source: 'stallverk-plan §11 · Linus-brief',
  },
  {
    id: 'q3',
    title: 'MAX 200 A vs INSTÄLLD 250 A (frys-truck)',
    detail: 'A1D/A1C — dokumentera, tolka inte i fält.',
    blocksInventory: false,
    source: 'stallverk-plan §5.2',
  },
  {
    id: 'q4',
    title: 'Sevab-avtal / kund-org.nr',
    detail: 'Gällande serviceavtal och rätt Sevab-kontakt oklart (ärende 37771787).',
    blocksInventory: false,
    source: 'Linus #1 · mail #9/#20',
  },
  {
    id: 'q5',
    title: 'Reservkraft-spec / lastöverföring',
    detail: 'Assemblin HS-sida; påverkar eventuellt framtida brytarbyte — inte okulär inventering.',
    blocksInventory: false,
    source: 'Linus #12 · inventeringsplan §5',
  },
  {
    id: 'q6',
    title: 'Kylmaskinsoffert',
    detail: 'Status / vilken maskin öppet i mejlmaterialet. Mappa till LA01-E4/E5 om komfort, annars process-gap.',
    blocksInventory: false,
    source: 'Linus #2',
  },
  {
    id: 'q7',
    title: 'Elrevision FA-Excel (#22)',
    detail: 'Excel ej i uploads; Johan åtog sig att gå igenom — resultat syns inte i tråden.',
    blocksInventory: false,
    source: 'Linus #8',
  },
  {
    id: 'q8',
    title: 'Hyresförhandling / FA/HG-ändring',
    detail: 'Kan ändra gränsdragning. Tills dess gäller Sodexo Bilaga 3 (191220).',
    blocksInventory: false,
    source: 'Linus #7 · preferences',
  },
  {
    id: 'q9',
    title: 'Bilaga 1 vs plats (42 ID)',
    detail: 'Vilka ID finns / saknas / felmärkta (2011-arv) plus gap ställverk/process/truck.',
    blocksInventory: false,
    source: 'objektsforteckning · inventeringsplan §5',
  },
  {
    id: 'q10',
    title: 'Menigo-kontakt före besök?',
    detail: 'Nej — fullt tillträde. Kontakt endast enstaka vid behov.',
    blocksInventory: false,
    source: 'preferences · stallverk-plan §11',
  },
]
