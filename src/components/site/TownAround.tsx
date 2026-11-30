import { T } from "@/lib/i18n/i18n";
import TownStat from "@/components/stats/TownStat";
import { FIESTA, FIESTA_DEEP } from "@/components/kit/Patterns";
import { getAround, getPlacecheckMeta, getPlacecheckProvince } from "@/lib/placecheck";
import { fmtInt } from "@/lib/stats";

const pct = (n: number, total: number) => `${Math.round((n / total) * 100)}%`;

/** Facilities, poverty estimate and age structure for one LGU, from the PlaceCheck snapshot. Renders nothing if the LGU is missing. */
export default function TownAround({ psgc }: { psgc: string }) {
  const a = getAround(psgc);
  if (!a?.facilities) return null;
  const prov = getPlacecheckProvince();
  const f = a.facilities;
  const meta = getPlacecheckMeta();
  const c = a.census2020;
  return (
    <div>
      <h3 className="mb-1 text-sm font-semibold tracking-widest text-black/65 uppercase"><T k="around.h" /></h3>
      <p className="mb-3 max-w-prose text-sm text-black/75"><T k="around.p" /></p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <TownStat label="around.schools" value={fmtInt(f.schools)} hint={<>{f.per10k.schools} <T k="around.per10k" /> · <T k="around.prov" /> {prov.facilities!.per10k.schools}</>} icon="school" color={FIESTA.blue} />
        <TownStat label="around.health" value={fmtInt(f.healthFacilities)} hint={<>{f.per10k.healthFacilities} <T k="around.per10k" /> · <T k="around.prov" /> {prov.facilities!.per10k.healthFacilities}</>} icon="health" color={FIESTA_DEEP.green} />
        <TownStat label="around.hosp" value={fmtInt(f.hospitals)} hint={<>{f.per10k.hospitals} <T k="around.per10k" /> · <T k="around.prov" /> {prov.facilities!.per10k.hospitals}</>} icon="shield" color={FIESTA_DEEP.sky} />
        {a.poverty && (
          <TownStat label="around.pov" value={`${a.poverty.incidencePct.toFixed(1)}%`} icon="people" color={FIESTA_DEEP.orange}
            hint={<>{a.poverty.year}. <T k="around.pov.hint" />{a.poverty.ci90Pct ? <> <T k="around.pov.ci" /> {`${a.poverty.ci90Pct[0].toFixed(1)}%–${a.poverty.ci90Pct[1].toFixed(1)}%`}.</> : null}</>} />
        )}
        {c && (
          <TownStat label="around.age" value={c.medianAge.toFixed(1)} icon="calendar" color={FIESTA.navy}
            hint={<><T k="around.age.hint" /> {pct(c.age0to14, c.total)} / {pct(c.age15to64, c.total)} / {pct(c.age65plus, c.total)}</>} />
        )}
      </div>
      <p className="mt-3 max-w-prose text-xs text-black/70"><T k="around.caveat" /></p>
      <p className="mt-1 text-xs text-black/70"><T k="around.src" /> {meta.fetchedAt}.</p>
      <div className="mt-4 rounded-2xl bg-fiesta-mint p-5">
        <p className="font-semibold text-fiesta-navy"><T k="around.cta" /></p>
        <p className="mt-1 text-sm text-black/75"><T k="around.cta.p" /></p>
        <a href={a.placecheckUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-fiesta-blue underline underline-offset-2">placecheck.bettergov.ph →</a>
      </div>
    </div>
  );
}
