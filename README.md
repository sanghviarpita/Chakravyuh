# Mahabharata — The Eternal Path of Dharma

A Next.js gamified level tree built around the Mahabharata epic, featuring animated character portraits, a 3D book modal, pyrotechnic completion effects, and dramatic story popups.

## Project Structure

```
mahabharata-nextjs/
├── pages/
│   ├── _app.js          # Global CSS import
│   ├── _document.js     # Font preloading
│   └── index.js         # Entry page (dynamic import → no SSR)
├── components/
│   ├── data.js          # Level & branch config
│   ├── CharImg.js       # Next/Image wrapper with lighten blend
│   ├── LevelTree.js     # Main tree component + state
│   ├── BookModal.js     # 3D book open/close modal
│   ├── BattlePopup.js   # Kurukshetra war popup (after level 4)
│   ├── FinalChapterPopup.js  # Doom popup with divine eye (after level 6)
│   ├── VictoryPopup.js  # Completion popup (after level 7)
│   └── Pyrotechnics.js  # SparkleRing, FireworkBurst, GrandFinale
├── public/
│   └── images/          # Character PNGs (black background, lighten blend)
│       ├── arjuna.png
│       ├── bhishma.png
│       ├── krishna.png
│       ├── sahadeva.png
│       ├── shakuni.png
│       ├── vidura.png
│       └── yudhishthira.png
└── styles/
    └── globals.css      # All keyframes + class-based styles
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel

```bash
npx vercel
```

Or push to GitHub and connect the repo to [vercel.com](https://vercel.com) — it auto-detects Next.js.

## Key Next.js Patterns Used

- **`dynamic(() => import(...), { ssr: false })`** — prevents hydration mismatches from `Math.random()` in animation components
- **`next/image`** with `fill` + `objectFit: contain` — optimised image loading with the lighten blend trick for black-bg PNGs  
- **`pages/_document.js`** — Google Fonts loaded in `<Head>` for optimal performance
- **`styles/globals.css`** — all CSS keyframes and class rules centralised; imported once in `_app.js`
- **`useRef` stable initialisation** — random star/particle arrays created once per mount, avoiding re-renders
