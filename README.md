# Bussen 5 — Projektwebb

Hub och fältinventering för **Inventering Bussen 5** i ett Vite + React-projekt.
Hubben samlar planer, Sodexo 1751-objekt, FA/HG (Bilaga 3), gaplista och öppna frågor.
Fältvyn under `/falt` tar emot ställverk, objekt, foto, status och export.

Baseline: **Sodexo 1751** + Bilaga 3. Vanås-utkast = ej i kraft.

## Starta

```bash
git clone https://github.com/JBONKT/bussen5-projektwebb.git
cd bussen5-projektwebb
npm install
npm run dev
```

Vite lyssnar på alla nätverksgränssnitt, port **5174**. Öppna `http://127.0.0.1:5174` lokalt,
eller den **Network**-URL Vite skriver ut (t.ex. `http://192.168.x.x:5174`) i telefonen på samma Wi‑Fi.

- Hub: `/`, `/stallverk`, `/objekt`, `/fahg`, `/gaplista`, `/app`, `/fragor`
- Fältvy: `/falt`

Produktion/preview:

```bash
npm run build
npm run preview
```

Preview använder port **4174**.

## GitHub Pages

Produktion deployas automatiskt från `main` via GitHub Actions (`.github/workflows/pages.yml`).

- Site: https://jbonkt.github.io/bussen5-projektwebb/
- Fältvy: https://jbonkt.github.io/bussen5-projektwebb/falt
- Build sätter `GITHUB_PAGES=true` → Vite `base` `/bussen5-projektwebb/`
- Lokal dev behåller `base: /`
- Deep links: `public/404.html` omdirigerar till index med path i query; `index.html` återställer URL via `history.replaceState`

Fältdata (objekt, foton, guidesteg) sparas i webbläsaren på den origin som används.
Pages-URL:en är en annan origin än tidigare `http://…:5173`. Exportera JSON från den gamla
fältappen innan du byter, om du har osparat fältarbete där.

`backups/*.json` publiceras inte till Pages.

## HauHau-guide

Fältvyn har **HauHau-guide**: nästa steg, återuppta där du slutade och länkar rakt in i rätt
objekt/vy. Guiden fungerar offline (stegen ligger i `src/field/data/guide-steps.json`).

För kopplingen till HauHau (permanent minne, frågor) på Macen — i en **andra** terminal:

```bash
# Kräver Bearer-token. Bryggan lyssnar som standard på 127.0.0.1:5175.
BUSSEN5_BRIDGE_TOKEN='byt-mig' npm run bridge
bussen5 start         # guide + HauHau i terminalen
```

Samma token måste finnas i fältappen: sätt `VITE_BRIDGE_TOKEN` när Vite startas, eller klistra in
token i HauHau-guidens tokenfält (sparas i `localStorage`).

Appen anropar bryggan på **samma hostnamn** som sidan. Överskriv vid behov med `VITE_BRIDGE_URL`.
LAN-bind kräver uttryckligen `BUSSEN5_BRIDGE_HOST=0.0.0.0`.

Bryggan delar framsteg via `~/.hauhau/bussen5/progress.json`. Anrop kräver giltig `Origin`,
`Host` och `Authorization: Bearer …`. CORS tillåter privat LAN/localhost på portarna 5173, 4173,
5174 och 4174. Exponera inte portarna mot internet (ingen portforward).
Publika HTTPS-byggen (GitHub Pages) pollar inte bryggan.

Uppdatera stegen från HauHau-skillen med `npm run sync-steps`.

## Fältvy och export

- **Ställverk (prio 1):** seedade HT 070636, T1–T3, truckladd 16/17/22/32, kylskenor, övriga elrum + checklistor
- **Objektinventering:** Bilaga 1-ID (LA/LV/UC …)
- Foto via kamera/fil → IndexedDB
- Gaplista vs Bilaga 1
- Export CSV + JSON-backup (foton som base64)
- Offline: localStorage + Workbox-PWA (samma service worker som hubben)

localStorage-nycklar är oförändrade från de tidigare apparna, så data på **samma origin** laddas fortfarande:

- `bussen5-inventering-v1` — fältobjekt
- `bussen5-photos` — IndexedDB-foton
- `bussen5-guide-v1` — guidestatus
- `bussen5-projektwebb-stallverk-checks` — hubbens ställverkskryss
- `bussen5-projektwebb-gap-tracked` — hubbens gap-spårning

### I fältvyn

1. Öppna `/falt` (dev, preview eller Pages).
2. Gå till export/backup (samma flöde som guidesteget **s12-export**).
3. Välj:
   - **CSV** — tabell med objektfält och `photoCount` (ingen bilddata). Bra för Excel/Sheets.
   - **JSON-backup** — full portabel dump: `meta`, `objects` och `photos` med `dataBase64`.
4. Filen laddas ner i enheten.

Filnamn (tidsstämpel):

- `bussen5-inventering-YYYYMMDD-HHMM.csv`
- `bussen5-backup-YYYYMMDD-HHMM.json`

Implementation: `src/field/lib/export.ts` (`toCsv`, `toJsonBackup`, `downloadText`).

### JSON-backup-format

```json
{
  "meta": { "fastighet": "...", "exportedAt": "ISO-8601", "photoMetaCount": 0 },
  "objects": [ { "id": "...", "status": "ok|ej_besokt|...", "photoIds": [], "...": "..." } ],
  "photos": [ { "id": "...", "objectId": "...", "mimeType": "image/jpeg", "createdAt": "...", "caption": "", "dataBase64": "..." } ]
}
```

Backupfilen kan bli stor (tiotals–hundratals MB) när foton ingår.

### Repo-kopia under `backups/`

Fältbackuper som checkas in ska ligga i `backups/` och spåras med **Git LFS**.

```bash
# Krävs en gång per klon/maskin om LFS-filer finns
brew install git-lfs   # eller motsvarande
git lfs install
git lfs pull

# Lägg in en ny export från Downloads
cp ~/Downloads/bussen5-backup-YYYYMMDD-HHMM.json backups/
git add backups .gitattributes README.md
git commit -m "Add field backup YYYYMMDD-HHMM"
git push
```

Den ~107 MB stora backupen från 2026-12-02 ligger kvar i
[bussen5-inventering](https://github.com/JBONKT/bussen5-inventering) och publiceras inte här.

CSV-exporter checkas normalt **inte** in.

## Känd data-skillnad (ej förenad i denna merge)

Hubbens Bilaga 1-lista använder id `Rondering enl bif. AFF-lista`. Fältseed använder `Rondering`.
META-objekt är också fortfarande två kopior. Det påverkar inte kompilering; förening kommer senare.
