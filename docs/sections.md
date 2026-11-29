# Site sections and routes

Every section is **one main page**, with its records laid out on it; each record opens its own detail page. The whole site switches between **English and Filipino** with the EN / FIL toggle (interface text switches; source data and official titles stay as published). Visual design comes from the design kit in `src/components/kit` and the site components built on it in `src/components/site`.

| Section | Main page | Detail pages |
|---|---|---|
| Home | `/` (smart search, live weather and province facts, headlines from the provincial site) | |
| MaHalTaNa | `/mahaltana` (the four pillars) | `/ma` `/hal` `/ta` `/na` (the Mangyan page is a placeholder until communities approve content) |
| Bayan | `/bayan` (map, chart, sortable table, compare) | `/bayan/[slug]`: one page per bayan with tabs for overview, hotlines, projects, elections and the office directory |
| Serbisyo | `/serbisyo` (search, life events, every category) | `/serbisyo/[category]/[service]` (sourced from the Provincial Citizen's Charter; every entry marked draft) |
| Hotlines | `/hotlines` (smart search, filters by place, type and office; each number has its source and date checked; official contacts and office directories for the LGUs) | |
| Proyekto | `/proyekto` (map, dropdown filters, cards or table, by-year chart) | `/proyekto/[id]` |
| Estatistika | `/estatistika` (shaded map, town cards or table, growth, compare) | rows open `/bayan/[slug]` |
| Badyet | `/badyet` (the two districts, with checks and flags) | `/badyet/1st`, `/badyet/2nd`, `/badyet/redflags` (the People's Budget Coalition's red-flag basket, narrowed to Oriental Mindoro's projects) |
| Dinastiya | `/dynasties` (surname network, winners in three views, repeated surnames) | `/dynasties/[town]` |
| Transparency | `/transparency` (government contracts from PhilGEPS and BIR tax collection, narrowed to Oriental Mindoro) | `/transparency/kontrata` (every award of 2023 to 2025) |
| Pamahalaan | `/pamahalaan` (officials and offices, executive orders, procurement, financial reports, jobs, investment) | `/pamahalaan/eo/[id]`, `/pamahalaan/ulat/[id]`, `/pamahalaan/bidding/[ref]`, `/pamahalaan/dokumento/[id]`, `/pamahalaan/mga-tala` |
| Help | `/terms` `/privacy` `/accessibility` `/faq` | |

Older URLs redirect (`/datos`, `/bayan/[slug]/tulong` and the other tab routes, `/serbisyo/[category]`); see `next.config.ts`.
