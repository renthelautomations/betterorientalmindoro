// Snapshots PlaceCheck's open area figures (https://placecheck.bettergov.ph, MIT) for the province and its 15 LGUs
// through its public, read-only MCP server (free, no key). Writes src/data/placecheck.json. One polite pass, 1 s apart.
import { readFileSync, writeFileSync } from "node:fs";

const MCP = "https://placecheck.bettergov.ph/mcp";
const pcodes = (f) => JSON.parse(readFileSync(`public/data/${f}.geojson`, "utf8")).features.map((x) => ({ name: x.properties.ADM3_EN, psgc: x.properties.psgc_code }));
const lgus = [...pcodes("municipalities"), ...pcodes("component_cities")];
const PROVINCE = "1705200000";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function profile(psgc, id) {
  const init = { method: "POST", headers: { "content-type": "application/json", accept: "application/json, text/event-stream", "user-agent": "better-oriental-mindoro-data (volunteer civic site)" }, body: JSON.stringify({ jsonrpc: "2.0", id, method: "tools/call", params: { name: "get_place_profile", arguments: { psgc } } }) };
  let r;
  for (let i = 0; i < 4; i++) { // transient network errors and 5xx: back off and retry
    try { r = await fetch(MCP, { ...init, signal: AbortSignal.timeout(30000) }); if (r.status < 500) break; } catch { r = undefined; }
    await sleep(3000 * (i + 1));
  }
  if (!r?.ok) throw new Error(`${psgc} ${r?.status ?? "no response"}`);
  const j = await r.json();
  if (j.error || j.result?.isError) throw new Error(`${psgc} ${JSON.stringify(j.error ?? j.result.content).slice(0, 200)}`);
  return JSON.parse(j.result.content[0].text);
}

const pick = (p) => {
  const m = p.people?.municity ?? null;
  const f = p.facilities?.here ?? null;
  return {
    psgc: p.place.psgc,
    placecheckUrl: p.placecheckUrl,
    census2020: m ? { total: m.total, male: m.male, female: m.female, age0to14: m.age0to14, age15to64: m.age15to64, age65plus: m.age65plus, medianAge: m.medianAge } : null,
    facilities: f ? { schools: f.schools, hospitals: f.hospitals, healthFacilities: f.healthFacilities, shopsAndServices: f.shopsAndServices, per10k: f.per10k } : null,
    poverty: p.poverty?.incidencePct != null ? { scope: p.poverty.scope, year: p.poverty.year, incidencePct: p.poverty.incidencePct, ci90Pct: p.poverty.ci90Pct ?? null } : null,
  };
};

const out = { source: "https://placecheck.bettergov.ph", mcp: MCP, fetchedAt: new Date().toISOString().slice(0, 10), notes: {}, province: null, lgus: {} };
const prov = await profile(PROVINCE, 1);
out.province = pick(prov);
out.notes.facilities = prov.facilities?.note ?? "";
out.notes.povertyProvince = prov.poverty?.note ?? "";
let id = 2;
for (const l of lgus) {
  await sleep(1000);
  out.lgus[l.psgc] = pick(await profile(l.psgc, id++));
}
if (Object.keys(out.lgus).length !== 15) throw new Error(`expected 15 LGUs, got ${Object.keys(out.lgus).length}`);
writeFileSync("src/data/placecheck.json", JSON.stringify(out, null, 2) + "\n");
console.log("wrote src/data/placecheck.json", Object.keys(out.lgus).length, "LGUs");
