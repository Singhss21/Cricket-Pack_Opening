# Cricket Card Pack–Opening Game (React + Vite)

A frontend-only pack-opening experience inspired by FIFA-style reveals, built with **React + Vite**, **TailwindCSS**, **Framer Motion**, and **Zustand**. No backend — player data is a local JSON file and odds are applied via RNG per card slot.

https://user-images.example/demo-video.mp4 (replace with your uploaded clip)

## ✨ Features
- **Packs:** Bronze / Silver / Gold (5 cards each) with configurable odds and prices.
- **Cinematic Opening:** shake → glow → staggered flips; rare hits trigger SFX + confetti.
- **Card Tiers:** Common / Rare / Epic / Legend; distinct styling and rating/stats.
- **Inventory & Dupes:** Saved to `localStorage`. Duplicates are **auto-converted** into coins based on rarity.
- **My Collection:** filters by rarity, role, team, and search by name.
- **UX:** responsive, gradients + glassmorphism + metallic borders; 60fps animations.
- **Audio:** open/flip/rare synthesized via WebAudio (no asset files). Mute toggle included.
- **State mgmt:** Zustand store with persistence.

## 🧪 Odds
Default odds per slot (can be changed in `src/utils/rng.js`):
- **Bronze:** 70%/25%/4.5%/0.5% (Common/Rare/Epic/Legend)
- **Silver:** 40%/45%/13%/2%
- **Gold:** 20%/50%/25%/5%

Tooltip with exact odds is present in the UI.

## 🧮 RNG Logic
For each pack slot, we sample a rarity according to the pack's odds (`pickRarity()`), then pick a random player of that rarity (`pickOne()`). Pulls may contain duplicates. After the cinematic completes, the pulled cards are added to the inventory; duplicates convert to coins:
- Common: +20
- Rare: +60
- Epic: +150
- Legend: +400

This behavior lives in `src/utils/rng.js` and `src/store/useStore.js`.

## 🗂️ Project Structure
```
cricket-pack-opening/
├─ src/
│  ├─ components/       # UI components (Header, PackSelector, Card, Opener, Collection, SummaryModal)
│  ├─ data/players.json # Mock player pool
│  ├─ store/useStore.js # Zustand state (coins, inventory, mute, persistence)
│  ├─ utils/rng.js      # Pack definitions + RNG helpers
│  ├─ App.jsx           # App shell
│  └─ main.jsx
├─ index.html
├─ package.json
├─ tailwind.config.js
├─ postcss.config.js
└─ vite.config.js
```

## 🚀 Getting Started
```bash
npm install
npm run dev
```
Open http://localhost:5173

## 📦 Build
```bash
npm run build
npm run preview
```

## 📹 Demo Video
Record a 30–60s clip (e.g. OBS or your OS recorder) showing:
- Opening Bronze → Silver → Gold
- At least one **rare/legend** hit
- Summary modal and My Collection filters

Upload to any host (Google Drive/YouTube/Streamable) and paste the link above.

## ☁️ Deploy
- **Vercel:** New Project → Import GitHub repo → Framework: *Vite* → Build `npm run build` → Output `. /dist`
- **Netlify:** New site from Git → Build `npm run build` → Publish directory `dist`

## 🖼️ Assets & Credits
- Player dataset is synthetic (names from public cricket fandom). Photos default to generated initials. You may replace `photoUrl` in `src/data/players.json` with free images.
- UI inspiration: FIFA pack opening videos.
- Libraries: React, Vite, TailwindCSS, Framer Motion, Zustand.

## 🔧 Extending
- Add *Reveal All* animation sequencing.
- Upgrade path for duplicates (e.g. 3 dupes → +1 rating).
- Three.js stage for 3D pack and spark particles.
- Better sound design using free CC0 SFX (credit in this section).

---

Made with ❤️ for the pack-opening assignment.
