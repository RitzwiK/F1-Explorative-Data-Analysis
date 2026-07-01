# Slipstream

An exploratory data analysis of Formula 1, built as a statically-exported Next.js site.

This is a rebuild of my earlier [F1-Explorative-Data-Analysis](https://github.com/RitzwiK/F1-Explorative-Data-Analysis) Streamlit app. The analysis is the same; the interface is not. I moved it off Streamlit and rebuilt the front end as a telemetry-console-style site with a Three.js hero, real 2026 standings, and charts computed from the source CSVs.

Live site: _add your Netlify URL here_

<!-- ============================================================
     HERO SCREENSHOT
     Drop an image at docs/hero.png (or paste one into the GitHub
     editor and it will upload for you), then update the path below.
     ============================================================ -->
![Slipstream homepage](docs/hero.png)

---

## What's here

Eleven pages, one per analysis area. Nothing from the original was dropped — every table, chart, filter, and Tableau embed carried over.

| Page | What it covers |
|------|----------------|
| Home | Hero, live 2026 standings, lap-time distribution and race-pace charts, module index |
| Predictions | Ridge-regression championship forecast, predicted-vs-actual, driver and constructor tables, feature weights, model comparison |
| Pit & Lap | Pit-stop duration and lap pace by year (2018-2022), DHL fastest-pit-stop history |
| Constructors | Team profiles, podium/win/points breakdowns (2021-2023), title history |
| Drivers | The full grid with wins, championships and debut races |
| 2023 Season | Round-by-round points progression and the season's rivalries |
| Historical | Age extremes, longest win droughts, reliability records |
| Tableau | Two embedded Tableau Public dashboards |
| Circuits | All 24 calendar venues with layouts, records and history |
| Tech | Six F1-engineering explainers |
| References | Data sources and methodology |

<!-- ============================================================
     MORE SCREENSHOTS
     Add a few here - the standings cards, a module page, the
     predictions charts. Put files in docs/ and link them.
     ============================================================ -->
<!--
![2026 standings](docs/standings.png)
![Predictions page](docs/predictions.png)
-->

---

## On the model

The original build reported R2 around 0.96, but that number was measured on the same data the model trained on, so it wasn't a real accuracy estimate. Evaluated properly with leave-one-out cross-validation, the honest figure is lower and more useful:

- Compared 10 models and switched from Lasso to a tuned Ridge regressor (alpha = 1.0)
- Added 2023 points as a feature and clipped impossible negative predictions
- Result: **R2 = 0.831, MAE ~= 37 points, RMSE ~= 49** - the best of the models tested

The Predictions page shows this alongside the original in-sample table, so the difference between the two is visible rather than hidden.

## On the images

The original hot-linked third-party images (circuit maps, team graphics, driver photos), many of which are hotlink-protected and break. Slipstream loads the original URL first and falls back to a bundled, on-brand SVG (team liveries, driver monograms, circuit glyphs) if the source fails, so nothing renders broken. Fallbacks live in `public/img/`.

## Homepage data

The 2026 standings are the official values from formula1.com (after Round 7). The lap-time distribution, race-pace progression, and the corpus stat strip are all computed from the historical `lap_times`, `pit_stops`, `results` and `qualifying` CSVs - see `lib/homecharts.ts` and `lib/standings2026.ts`. No placeholder numbers anywhere.

---

## Tech

Next.js 16 (App Router, static export), TypeScript, Three.js (hero), Recharts (charts). Analytics are pre-computed from the original CSVs into typed modules under `lib/`, so there's no runtime backend - it deploys as static files anywhere.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export -> ./out
```

## Deploying

It's a static export, so any static host works. This repo includes a `netlify.toml`:

1. Push to GitHub.
2. On Netlify, import the repo (build command `npm run build`, publish directory `out` - both pre-filled from `netlify.toml`).
3. Deploy. Every push to `main` redeploys automatically.

No environment variables needed. Vercel, Cloudflare Pages and Render work the same way.

## Structure

```
slipstream/
|- app/           # routes (home + 10 modules)
|- components/    # Nav, Footer, HeroScene, charts, per-page clients
|- lib/           # computed analytics + data (generated from CSVs)
|  |- data.ts            # predictions, pit/lap, constructor data
|  |- standings2026.ts   # 2026 standings + race schedule
|  |- homecharts.ts      # lap distribution, pace, corpus stats
|  |- content.ts         # drivers, constructors, circuits, image fallbacks
|- public/img/    # logo + bundled SVG fallbacks
```

## Disclaimer

Educational project. Not affiliated with Formula 1, the FIA, or any team. Predictions are for exploration, not betting. Circuit, team and driver fallback graphics are original illustrations.

---

Built by [Ritwik](https://www.linkedin.com/in/ritwikk03/) - [GitHub](https://github.com/RitzwiK)
