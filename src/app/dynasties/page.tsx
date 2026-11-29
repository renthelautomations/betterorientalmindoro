import type { Metadata } from "next";
import Attribution from "@/components/dynasties/Attribution";
import DynNote from "@/components/site/DynNote";
import DynFinder from "@/components/site/DynFinder";
import DynSurnames from "@/components/site/DynSurnames";
import { WinnersGrid } from "@/components/site/DynGrid";
import WinnersViews from "@/components/site/WinnersViews";
import { TBreadcrumbs, TF, TPageTitle } from "@/components/site/DynBits";
import { T } from "@/lib/i18n/i18n";
import Link from "@/components/NoPrefetchLink";
import SurnameMap from "@/components/site/SurnameMap";
import TownEmblem from "@/components/kit/TownEmblem";
import KitIcon from "@/components/kit/KitIcon";
import { allWinners, getProvince, getTown, provinceSurnames, sharedSurnames, surnameNetwork, surnameOf, titleCase, winnersGrid, type Town } from "@/lib/dynasties";
import { getMunicipalities } from "@/lib/municipalities";

export const metadata: Metadata = { title: "Dynasties", description: "Mga apelyidong paulit-ulit sa halalan ng Oriental Mindoro, 2001–2025." };

export default function Dynasties() {
  const p = getProvince();
  const towns = p.towns.map(getTown).filter((t): t is Town => !!t);
  const names = getMunicipalities().filter((m) => p.towns.includes(m.slug));
  const nameOf = Object.fromEntries(names.map((m) => [m.slug, m.name]));
  const gridTowns = names.map((m) => ({ slug: m.slug, name: m.name, contests: towns.find((t) => t.slug === m.slug)!.contests }));
  const years = p.elections.map((e) => e.year);
  const links = surnameNetwork(towns);
  const stat = (label: string, value: string) => <div className="rounded-2xl border border-black/10 bg-white p-3"><dt className="text-xs text-black/70"><T k={label} /></dt><dd className="mt-1 font-serif text-2xl font-bold text-fiesta-navy">{value}</dd></div>;
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <TBreadcrumbs items={[{ label: "dyn.home", href: "/" }, { label: "dyn.crumb" }]} />
      <div className="mt-4"><TPageTitle eyebrow="dyn.eyebrow.dyn" title="dyn.title" /></div>
      <p className="mt-4 max-w-2xl text-black/75"><TF k="dyn.intro" v={[years[0], years.at(-1) ?? ""]} /></p>
      <div className="mt-5"><DynFinder current={null} towns={names} years={years} rows={allWinners(towns)} /></div>
      <div className="mt-5"><DynNote /></div>

      <dl className="mt-8 grid grid-cols-3 gap-3 text-center">
        {stat("dyn.stat.poverty", p.poverty != null ? `${p.poverty}%` : "-")}
        {stat("dyn.stat.elections", String(p.elections.length))}
        {stat("dyn.stat.towns", String(towns.length))}
      </dl>

      <h2 className="mt-10 text-sm font-semibold tracking-widest text-black/70"><T k="dyn.net.h" /></h2>
      <p className="mb-3 mt-2 text-sm text-black/75"><T k="dyn.net.p" /></p>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-black/5 lg:sticky lg:top-28 md:p-6"><SurnameMap edges={links.map((l) => ({ a: l.a, b: l.b, weight: l.weight, surnames: l.surnames }))} /></div>
        <div>
          <h3 className="text-sm font-semibold text-black/70"><T k="dyn.net.pairs" /></h3>
          {links.length ? (
            <ul className="mt-3 grid gap-3">
              {links.map((l) => (
                <li key={l.a + l.b} className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-black/5">
                  <div className="flex items-center gap-3">
                    <TownEmblem slug={l.a} name={nameOf[l.a]} className="h-10 w-10 shrink-0" capital={l.a === "calapan-city"} />
                    <p className="min-w-0 flex-1 font-serif text-lg font-bold leading-tight text-fiesta-navy">{nameOf[l.a]} <span className="font-sans text-sm font-normal text-black/65"><T k="dyn.and" /></span> {nameOf[l.b]}</p>
                    <TownEmblem slug={l.b} name={nameOf[l.b]} className="h-10 w-10 shrink-0" capital={l.b === "calapan-city"} />
                  </div>
                  <ul className="mt-3 flex flex-wrap gap-1.5">{l.surnames.map((x) => <li key={x} className="rounded-full bg-fiesta-mint px-3 py-1 text-sm font-semibold text-fiesta-navy">{titleCase(x)}</li>)}<li className="rounded-full bg-fiesta-navy px-3 py-1 text-sm font-bold text-white">× {l.weight}</li></ul>
                </li>
              ))}
            </ul>
          ) : <p className="mt-2 text-sm text-black/70"><T k="dyn.net.none" /></p>}
        </div>
      </div>

      <h2 className="mt-10 text-sm font-semibold tracking-widest text-black/70"><T k="dyn.rep.h" /></h2>
      <p className="mb-3 mt-2 text-sm text-black/75"><T k="dyn.rep.p" /></p>
      <DynSurnames rows={provinceSurnames(towns, 10)} towns={towns} names={nameOf} />

      <h2 className="mt-10 text-sm font-semibold tracking-widest text-black/70"><T k="dyn.win.h" /></h2>
      <p className="mb-3 mt-2 text-sm text-black/75"><T k="dyn.win.p" /></p>
      <WinnersViews years={years} table={<WinnersGrid towns={gridTowns} years={years} caption="dyn.cap.all" />} towns={gridTowns.map((g) => ({
        slug: g.slug, name: g.name,
        seats: winnersGrid(g.contests, years).rows.map((r) => ({ position: r.position, cells: r.cells.map((c) => ({ year: c.year, surname: c.winners[0] ? titleCase(surnameOf(c.winners[0].ballot) || c.winners[0].name) : null, full: c.winners.map((w) => titleCase(w.name)).join(", ") })) })),
      }))} />
      <h2 className="mt-10 text-sm font-semibold tracking-widest text-black/70"><T k="dyn.all.h" /></h2>
      <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {names.map((m) => {
          const n = sharedSurnames(towns.find((t) => t.slug === m.slug)!.contests).length;
          return (
            <li key={m.slug}>
              <Link href={`/dynasties/${m.slug}`} className="group flex items-center gap-4 rounded-2xl border border-black/10 bg-white p-3 shadow-sm transition hover:border-fiesta-navy/40 hover:shadow-md">
                <TownEmblem slug={m.slug} name={m.name} className="h-14 w-14 shrink-0" capital={m.slug === "calapan-city"} />
                <span className="min-w-0 flex-1"><span className="block font-serif text-lg font-bold text-fiesta-navy">{m.name}</span><span className="block text-xs text-black/65">{n ? <TF k="dyn.town.reps" v={[n]} /> : <T k="dyn.town.none" />}</span></span>
                <KitIcon name="arrow" className="h-5 w-5 shrink-0 text-black/30 transition group-hover:translate-x-0.5 group-hover:text-fiesta-navy" />
              </Link>
            </li>
          );
        })}
      </ul>
      <Attribution />
    </main>
  );
}
