export type ObjectGroup = 'LA' | 'LV' | 'UC' | 'Övrigt'

export type Bilaga1Object = {
  id: string
  group: ObjectGroup
  components: string
  frequency: string
  note?: string
}

export const BILAGA1_OBJECTS: Bilaga1Object[] = [
  {
    id: 'LA01',
    group: 'LA',
    components:
      'Tilluft · värmebatteri · filter · RVVX · shunt · kylbatteri ventilation · styr · frånluft',
    frequency: 'Kv2+Kv4 · T o S',
    note: 'Enda LA med kylbatteri ventilation',
  },
  {
    id: 'LA01-E4',
    group: 'LA',
    components: 'Kylaggregat · styr kyla',
    frequency: 'Kv2+Kv4 · T o S',
    note: 'Komfortkyla — HV alla (Bilaga 3)',
  },
  {
    id: 'LA01-E5',
    group: 'LA',
    components: 'Kylaggregat · styr kyla',
    frequency: 'Kv2+Kv4 · T o S',
    note: 'Komfortkyla — HV alla (Bilaga 3)',
  },
  {
    id: 'LA02',
    group: 'LA',
    components: 'Tilluft · värmebatteri · filter · RVVX · shunt · styr · frånluft',
    frequency: 'Kv2+Kv4 · T o S',
  },
  { id: 'LA02-145-FF1', group: 'LA', components: 'Axialfläktar', frequency: 'Kv2+Kv4 · T o S' },
  { id: 'LA02-147-FF1', group: 'LA', components: 'Axialfläktar', frequency: 'Kv2+Kv4 · T o S' },
  { id: 'LA02-160-FF1', group: 'LA', components: 'Axialfläktar', frequency: 'Kv2+Kv4 · T o S' },
  {
    id: 'LA03',
    group: 'LA',
    components: 'Samma som LA02 (8 komp.)',
    frequency: 'Kv2+Kv4 · T o S',
  },
  {
    id: 'LA04',
    group: 'LA',
    components: 'Samma som LA02 (8 komp.)',
    frequency: 'Kv2+Kv4 · T o S',
  },
  {
    id: 'LA05',
    group: 'LA',
    components: 'Samma som LA02 (8 komp.)',
    frequency: 'Kv2+Kv4 · T o S',
  },
  {
    id: 'LA06-ÖF1',
    group: 'LA',
    components: 'Tilluft · filter · shunt · styr',
    frequency: 'Kv2+Kv4 · T o S',
  },
  { id: 'LA06-243-FF1', group: 'LA', components: 'Axialfläktar', frequency: 'Kv2+Kv4 · T o S' },
  {
    id: 'LA06',
    group: 'LA',
    components: 'Tilluft · filter · shunt · styr',
    frequency: 'Kv2+Kv4 · T o S',
  },
  { id: 'LA06-FF1', group: 'LA', components: 'Axialfläktar', frequency: 'Kv2+Kv4 · T o S' },
  {
    id: 'LA07',
    group: 'LA',
    components: 'Tilluft · filter · RVVX · shunt · styr · frånluft',
    frequency: 'Kv2+Kv4 · T o S',
  },
  { id: 'LA07-244-FF1', group: 'LA', components: 'Radialfläktar', frequency: 'Kv2+Kv4 · T o S' },
  { id: '301-FF1', group: 'LA', components: 'Axialfläktar', frequency: 'Kv2+Kv4 · T o S' },
  { id: '302-FF1', group: 'LA', components: 'Axialfläktar', frequency: 'Kv2+Kv4 · T o S' },
  { id: '303-FF1', group: 'LA', components: 'Axialfläktar', frequency: 'Kv2+Kv4 · T o S' },
  ...Array.from({ length: 20 }, (_, i) => ({
    id: `LV${i + 1}`,
    group: 'LV' as const,
    components: 'Luftvärmare · styr LV',
    frequency: 'Kv2+Kv4 · T o S',
  })),
  {
    id: 'UC',
    group: 'UC',
    components: 'Elpanna · VVB · pumpar (4) · expansionskärl',
    frequency: 'Kv2+Kv4 · T o S',
    note: 'Jfr mejl ~500 kW elpanna — verifiera märkskylt',
  },
  {
    id: 'Rondering enl bif. AFF-lista',
    group: 'Övrigt',
    components: 'Rondering',
    frequency: 'Kv2+Kv4 · T o S',
    note: 'Aff Teknik-bilaga saknas i pack (not)',
  },
  {
    id: 'Årsrapportering',
    group: 'Övrigt',
    components: 'Årsrapportering',
    frequency: 'Kv2 · T o S',
  },
]

export const OBJECT_COUNT = BILAGA1_OBJECTS.length
