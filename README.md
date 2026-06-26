# 🏎️ SLIPSTREAM — F1 Data Intelligence Console

A complete rebuild of the **F1-Explorative-Data-Analysis** Streamlit app as a modern,
statically-exported **Next.js 16** application — preserving 100% of the original analytical
depth while reimagining the interface as a retro-futuristic telemetry console.

**Design language:** dark, minimal and premium, taking cues from Apple, Linear, Vercel,
Darkroom and modern Formula 1 telemetry interfaces. The homepage hero centres on a cinematic
Three.js scene: a large telemetry globe of ~1,600 glowing nodes with travelling pulses and
atmospheric glow, positioned to the right, with a multi-curve red racing line and a car light
sweeping across the lower hero. The DARKROOM-scale SLIPSTREAM wordmark overlaps the scene.
Below the hero, four glass analytics cards (2026 driver & constructor standings, lap-time
distribution and race-pace progression) sit above a corpus stat strip. Inter / Archivo /
JetBrains Mono type. Red is used strictly as an accent.

---

## ✅ Every original module — preserved & expanded

| # | Module | Original (Streamlit) | Slipstream |
|---|--------|----------------------|------------|
| 00 | **Home** | Hero + features + live standings | Console hero, live standings panel, module index, constructor strip |
| 01 | **Predictions** | Lasso points forecast + comparison table | Ridge forecast (honest LOOCV), predicted-vs-actual, driver + constructor tables, feature radar, model bake-off, original comparison preserved |
| 02 | **Pit & Lap** | Pit/lap by year (2018–22), DHL winners | Same, with year selectors, KPIs, DHL dynasty + tyre primer |
| 03 | **Constructors** | 10 team cards, podium/wins/points pies (21–23), titles | All preserved + metric toggle, 3-season trend, titles donut + table |
| 04 | **Drivers** | 20 driver cards w/ photos | All 20 + team filter, championship badges, fallback monograms |
| 05 | **2023 Season** | 4 race-by-race Plotly charts | All 4 (driver pts, constructor pts, HAM v VER, RBR v MER v FER), interactive |
| 06 | **Historical** | Youngest/oldest winners, most-no-win, unlucky drivers | All 4 sections — tables + distribution charts |
| 07 | **Tableau** | 2 embedded Tableau Public dashboards | Both embedded live in glass panels |
| 08 | **Circuits** | 24 tracks, official F1 maps + data | All 24 + search, official maps with branded SVG fallbacks |
| 09 | **Tech (About)** | 6 expandable F1-tech sections + images | All 6 as an interactive accordion with images |
| 10 | **References** | Tech stack, ML framework, data sources | All preserved + rebuild notes |

Nothing was removed. Every table, metric, chart, image, filter, Tableau dashboard and insight
from the original is present.

---

## 🖼️ The image fix

The original relied on hot-linked third-party images (F1 CDN circuit maps, team GIFs, driver
photos). Many of these are hotlink-protected or unreliable. Slipstream uses a **SmartImage**
component that:

1. Loads the **original image URL** first (so real photos/maps appear when reachable),
2. Falls back to a **bundled, on-brand SVG** if the source fails — team liveries, driver
   monograms, circuit glyphs and tech panels — so **no image is ever broken or missing**.

All fallbacks live in `public/img/{teams,drivers,circuits,tech}/`.

---

## 📈 The ML upgrade

The original reported **R² ≈ 0.96** — but that was *in-sample* (the model graded its own
training data). Evaluated honestly with **leave-one-out cross-validation**:

- Benchmarked 10 models; switched **Lasso → tuned Ridge (α=1.0)**
- Added 2023 points as a feature; clipped impossible negative predictions
- **Honest result: R² = 0.831, MAE ±37 pts, RMSE 49** — the best of every model tested

The Predictions page shows this transparently, and preserves the original in-sample comparison
table for full honesty.

---

## 🧱 Tech stack

Next.js 16 (App Router, static export) · TypeScript · Recharts · Chakra Petch / Titillium Web /
JetBrains Mono. Data pre-computed from the original CSVs into typed modules in `/lib`. Zero
runtime backend — deploys anywhere static.

## 🚀 Run & deploy

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export → ./out
```

Deploy: push to a public GitHub repo → import at [vercel.com/new](https://vercel.com/new) →
framework preset **Next.js** → deploy. No env vars needed.

## 📁 Structure

```
slipstream/
├─ app/                    # 11 routes (home + 10 modules)
├─ components/             # Nav, Footer, ui, charts + per-page clients
├─ lib/
│  ├─ data.ts              # computed analytics + ML (generated from CSVs)
│  ├─ year.ts              # 2023 race-by-race series
│  ├─ content.ts           # drivers, constructors, circuits + image fallbacks
│  └─ about.ts             # tech sections, references, Tableau configs
└─ public/img/             # logo + bundled SVG fallbacks
```

## ⚖️ Disclaimer

Educational project. **Not affiliated** with Formula 1, the FIA, or any team. Predictions are
for exploration, not betting. Circuit/team/driver fallback graphics are original illustrations.


## Homepage data

The 2026 standings come from formula1.com (after Round 7). The lap-time distribution and race-pace progression charts, and the corpus stat strip, are computed from the historical `lap_times`, `pit_stops`, `results` and `qualifying` CSVs (see `lib/homecharts.ts` and `lib/standings2026.ts`). No placeholder values are used.
