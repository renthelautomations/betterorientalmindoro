<div align="center">

<img src="docs/assets/banner.svg" alt="Better Oriental Mindoro: a civic portal with the MaHalTaNa pennants for Mangyan, Mount Halcon, Tamaraw and Naujan Lake" width="100%">

**A free, volunteer-led civic portal for the Province of Oriental Mindoro, Philippines.**<br>
Find services and hotlines. See how public money and projects reach your town.

[![Live site](https://img.shields.io/badge/live-betterorientalmindoro.org-2b4fa3?style=for-the-badge)](https://betterorientalmindoro.org)
[![BetterGov.PH](https://img.shields.io/badge/BetterGov.PH-LGU%20directory-d2402f?style=for-the-badge)](https://github.com/jmacj/better-lgu-directory)
[![License: MIT](https://img.shields.io/badge/license-MIT-3aa65b?style=for-the-badge)](LICENSE)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-1b2a4a?style=for-the-badge)](https://nextjs.org)

[Live site](https://betterorientalmindoro.org) · [Report an issue](https://github.com/renthelautomations/betterorientalmindoro/issues/new) · [Contribute](#contributing)

</div>

> **Not an official government website.** This project is not affiliated with, or representing, the Oriental Mindoro provincial government or any local government unit. Every figure shows its source. Amounts are published budgets, not spending.

## Overview

Better Oriental Mindoro brings scattered public information about the province into one fast, bilingual (English / Filipino) site. It is part of the [BetterGov.PH](https://bettergov.ph) initiative and is listed in the [BetterGov LGU directory](https://github.com/jmacj/better-lgu-directory) as the provincial portal.

## MaHalTaNa

The site's story and tagline is **MaHalTaNa**, the four icons of the province. They are the four pennants above and the four colors used across the site.

| | Icon | What it stands for |
|---|---|---|
| 🟦 **Ma** | Mangyan | The indigenous peoples of Mindoro |
| 🟩 **Hal** | Mount Halcon | The mountain and the province's best-known climb |
| 🟥 **Ta** | Tamaraw | The rare dwarf buffalo found only on Mindoro |
| 🔷 **Na** | Naujan Lake | The largest lake in the province |

Each has its own page on the site: [/ma](https://betterorientalmindoro.org/ma) · [/hal](https://betterorientalmindoro.org/hal) · [/ta](https://betterorientalmindoro.org/ta) · [/na](https://betterorientalmindoro.org/na). The Mangyan page stays a placeholder until the communities approve its content.

<img src="docs/assets/divider.svg" alt="" width="100%" height="6">

## Features

| | |
|---|---|
| **Services and hotlines** | Searchable services from the Provincial Citizen's Charter and emergency hotlines, each with its source and date checked. |
| **Bayan (towns)** | A page for each of the 15 LGUs: map, statistics, projects, elections and office directory. |
| **Projects** | DPWH infrastructure projects on a map, with filters, by-year charts and a page per project. |
| **Budget** | Budget lines for the province's two districts, with checks and red flags, set against the NEP and House bill. |
| **Transparency** | Government contracts (PhilGEPS), tax collection (BIR) and national tax allotments (DBM). |
| **Pamahalaan** | The provincial government's executive orders, bids and reports, read from scanned PDFs and linked back to the official file. |
| **Dynasties** | Surname networks and election winners by town. |

Full route list: [docs/sections.md](docs/sections.md).

<img src="docs/assets/divider.svg" alt="" width="100%" height="6">

## Principles

- **Sourced.** Every number links to where it came from.
- **Honest about data.** A dash means "no data", never zero. Budgets are what documents publish, not what was spent.
- **Pointers, not accusations.** Automatic notes and surname patterns are things to check. They are never allegations against any office, official or business.
- **Private.** No cookies, no personal data. Business names only; owners and officers are not repeated.
- **Respectful of culture.** Mangyan content is published only with community approval and credit.

<img src="docs/assets/divider.svg" alt="" width="100%" height="6">

## Architecture

```mermaid
flowchart LR
  A[Public sources<br/>BetterGov, PSA, DPWH, DBM, ormindoro.gov.ph] -->|fetch scripts| B[Committed JSON snapshots<br/>src/data, public/data]
  B --> C[Next.js 16 static build<br/>React, Tailwind, MapLibre]
  C --> D[Vercel CDN]
  S[(Supabase<br/>read-only tables, visit counter)] --> C
```

The site never calls an upstream service at runtime. Data is snapshotted into the repository by scripts, tested with Vitest, and built into mostly static pages. A failing data test blocks the build.

| Layer | Choice |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, cache components), React 19, Tailwind CSS 4 |
| Maps | [MapLibre GL](https://maplibre.org), no basemap tiles, no API key |
| Database | [Supabase](https://supabase.com) Postgres, public read-only with row-level security |
| Tests | [Vitest](https://vitest.dev) for data and logic |
| Hosting | [Vercel](https://vercel.com) with cookie-free Web Analytics |
| Document reading | Optional Python (PyMuPDF, RapidOCR) for scanned PDFs |

<img src="docs/assets/divider.svg" alt="" width="100%" height="6">

## Getting started

Requires Node.js 22 or newer.

```bash
npm install
cp .env.example .env.local   # optional: the site runs without any variables
npm run dev                  # http://localhost:3000
```

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm test` | Data and logic tests |
| `npm run build` | Tests, then production build |
| `npm start` | Serve the production build |

Environment variables are listed in [`.env.example`](.env.example). Never commit secrets.

## Data

Snapshots are refreshed by scripts in [`scripts/`](scripts). Sources include [BetterGov Open Data](https://data.bettergov.ph), the [BetterGov Budget API](https://budget.bettergov.ph), [Dynasties by BetterGov](https://dynasties.bettergov.ph), DPWH, [DBM COMPASS](https://compass.gov.ph), PSA and the provincial site [ormindoro.gov.ph](https://ormindoro.gov.ph). Each source keeps its own license, shown where the data appears.

Script table, database migrations and the OCR workflow: [docs/data.md](docs/data.md). A weekly GitHub Action refreshes provincial news.

## Project layout

```
src/app/          routes (App Router)
src/components/   UI (kit/ is the synced design kit; site/ is built on it)
src/lib/          data access and pure logic, each with a .test.ts
src/data/         committed data snapshots
public/data/      Oriental Mindoro boundaries (GeoJSON)
scripts/          fetch, OCR, extraction and seed scripts
supabase/         SQL migrations
docs/             data reference, routes, design kit sync, translation review
```

## Translations

Interface strings are `[English, Filipino]` pairs in `src/lib/i18n/dict/`. A test requires both. The Filipino drafts need review by native speakers: run `node scripts/export-translations.mjs` for the review list.

<img src="docs/assets/divider.svg" alt="" width="100%" height="6">

## Contributing

Contributions are welcome: code, corrections, translations and verified local information. If a hotline, fee, office hour, summary or automatic note is wrong or out of date, [open an issue](https://github.com/renthelautomations/betterorientalmindoro/issues/new) with a link to the official source. Run `npm test` before opening a pull request.

Entries in the [BetterGov LGU directory](https://github.com/jmacj/better-lgu-directory) are kept up to date as described in its [CONTRIBUTING.md](https://github.com/jmacj/better-lgu-directory/blob/main/CONTRIBUTING.md).

## Maintainers

[@renthelautomations](https://github.com/renthelautomations) (Renthel Cueto) and volunteers from Oriental Mindoro.

## License

[MIT](LICENSE). Public data keeps the license of its source. Government documents remain on their official site.
