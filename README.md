# Bussen 5 — Projektwebb

Interaktiv svensk översiktshub för **Inventering Bussen 5**. Samlar planer, Sodexo 1751-objekt, FA/HG (Bilaga 3), gaplista och öppna frågor, samt länkar till fältappen `bussen5-inventering`.

## Starta

```bash
cd /Users/johan/Desktop/bussen5-projektwebb
npm install
npm run dev
```

Öppna `http://127.0.0.1:5174`.

## Inventeringsapp (syskon)

```bash
cd /Users/johan/Desktop/bussen5-inventering
npm run dev
```

Typiskt `http://127.0.0.1:5173`.

## Bygg

```bash
npm run build
npm run preview
```

## GitHub Pages

Produktion deployas automatiskt från `main` via GitHub Actions (`.github/workflows/pages.yml`).

- Site: https://jbonkt.github.io/bussen5-projektwebb/
- Build sätter `GITHUB_PAGES=true` → Vite `base` `/bussen5-projektwebb/`
- Lokal dev behåller `base: /`
- Deep links: `public/404.html` omdirigerar till index med path i query; `index.html` återställer URL via `history.replaceState`

Se Project-store: `docs/projektwebb.md`.
