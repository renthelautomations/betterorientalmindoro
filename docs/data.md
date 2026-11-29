# Data, scripts and database

Reference for maintainers. High-level overview: [README](../README.md).

## Data refresh scripts

Data is snapshotted into the repository so the site never depends on an upstream service at runtime. Refresh a snapshot by re-running its script:

| Script | Writes | Source |
|---|---|---|
| `node scripts/fetch-boundaries.mjs` | `public/data/*.geojson` | NAMRIA/PSA boundaries via [BetterGov Open Data](https://data.bettergov.ph) (MIT) |
| `node scripts/fetch-dpwh.mjs` | `src/data/dpwh.json` | DPWH Infrastructure Transparency Dataset via BetterGov Open Data (CC0) |
| `node scripts/fetch-dynasties.mjs` | `src/data/dynasties/` | [Dynasties by BetterGov](https://dynasties.bettergov.ph) API, from Open Halalan, PSA and PSGC |
| `node scripts/fetch-badyet.mjs` | `src/data/badyet.json` | [BetterGov Budget API](https://budget.bettergov.ph/api/v1) ([docs](https://budget.bettergov.ph/docs); it also has an [MCP server](https://budget.bettergov.ph/docs#mcp) for AI tools) |
| `node scripts/fetch-redflags.mjs` | `src/data/redflags.json` | The same API: FY2027 House bill rows (DPWH, farm-to-market roads, health facilities) in Oriental Mindoro, set against the NEP. The red-flag basket itself (`src/data/redflags-basket.json`) is the [People's Budget Coalition](https://budget.bettergov.ph/hgab/2027/1T-redflags)'s assessment, copied with attribution |
| `node scripts/fetch-stats.mjs` | `src/data/stats.json` | PSA and BLGF/COA figures via Wikidata (CC0) |
| `node scripts/fetch-gov.mjs` | `src/data/gov/*.json` | Public pages and feeds of [ormindoro.gov.ph](https://ormindoro.gov.ph) (one polite pass, volunteer User-Agent, no PDFs downloaded) |
| `python scripts/gov-ocr.py <shard> <shards>` | local cache `../gov-cache` (not committed) | Downloads each listed PDF once and reads it with OCR. Setup: `python3 -m venv venv && venv/bin/pip install pymupdf rapidocr-onnxruntime` |
| `node --experimental-strip-types scripts/gov-extract.mjs` | `src/data/gov/{procurement-docs,projects,flags}.json` | Extracts facts from the OCR cache and runs the checks (set `GOV_CACHE` if the cache is elsewhere) |
| `node scripts/fetch-bir.mjs` | `src/data/bir.json` | BIR tax collection by area and month, 2020-2024, via the BetterGov [BIR dataset](https://huggingface.co/datasets/bettergovph/bir-tax-collection) (CC0). Millions of pesos |
| `python scripts/fetch-philgeps.py` | `src/data/philgeps/*.json` | The Oriental Mindoro slice of the open [PhilGEPS dataset](https://huggingface.co/datasets/bettergovph/philgeps-v2) (CC0, 18.5 million line items): awards counted once, matched by delivery area or procuring office. Needs `duckdb` (`venv/bin/pip install duckdb`) |
| `python scripts/fetch-nta.py` | `src/data/nta.json` | DBM [COMPASS](https://compass.gov.ph/api-docs) public National Tax Allotment export (FY2022 to FY2027, pesos) for the province, Calapan and the 14 municipalities. No API key needed |
| `node scripts/seed-supabase.mjs` | Supabase tables | Loads hotlines and projects (needs `SUPABASE_DB_URL`) |
| `node scripts/seed-gov.mjs` | Supabase `gov_items`, `gov_meta` | Loads every `src/data/gov/*.json` (needs `SUPABASE_DB_URL`; safe to re-run) |

`src/data/hotlines.json`, `src/data/lgu-contacts.json`, `src/data/lgu-directory.json` and `src/data/services.ts` are curated by hand from official pages. Each entry carries its source and the date it was checked. The summaries in `src/data/gov/eo-docs.json` and `reports-docs.json` were written from the OCR text with every quote checked against it.

## Honesty rules

- A dash means "no data", never zero.
- Budget amounts and contract prices are what the documents publish, not spending. The NEP and the House bill are two versions of one budget and are never added together.
- Comparison groups such as "in the House bill only" and automatic notes are things to check, not findings, and never allegations about any office, official or business.
- A shared surname is a pattern, not proof of kinship or wrongdoing.
- Hotlines not taken from the provincial government site are marked "unconfirmed".
- Figures read from scans carry a confidence level; the PDF is always one click away.

## Database

Migrations in `supabase/migrations/`:

- `0001_init.sql`: `hotlines` and `projects` tables.
- `0003_gov.sql`: `gov_items` and `gov_meta` for the government records.
- `0003_lgu_contacts.sql`: official LGU contacts.
- `0002_visits.sql`: the anonymous visit counter (`site_stats`, closed to direct access; the site only calls `bump_views()` and `get_views()`; one number, no personal data).

All tables use row-level security with public read-only policies. The seed scripts apply what they need and upsert the data. Use the service role key only for seeding.

## Pamahalaan: the provincial government's public records

The Provincial Government publishes its executive orders, bids and reports as **scanned PDFs**. We read them (OCR), write short summaries, pull out the key facts, and give every document its own page that links to the official PDF.

- **Summaries are aids, not the document.** Each page says it was read from a scan and links the official PDF. Numbers and dates can be misread; open the PDF to confirm.
- **Notes to review** (`/pamahalaan/mga-tala`) lists automatic checks (for example a contract price above its approved budget, stage dates out of order, a single bidder, how awards are spread among contractors, an invitation with no award listed). A note is a pointer to look closer, **never an allegation**. Every note shows the rule, the evidence, how to verify it, the legal references, a confidence level and a "report a mistake" link.
- **Privacy:** published data keeps business names only. The names of owners and officers that appear in the notices are not repeated.
- Documents are **not re-hosted**. Titles, dates, extracted facts and links are stored; the PDFs stay on [ormindoro.gov.ph](https://ormindoro.gov.ph).
