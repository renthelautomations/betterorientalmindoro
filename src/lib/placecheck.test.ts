import { describe, expect, it } from "vitest";
import { getAround, getPlacecheckMeta, getPlacecheckProvince } from "./placecheck";
import { getMunicipalities } from "./municipalities";
import { readFileSync } from "node:fs";

const psgcOf = (f: string) => JSON.parse(readFileSync(`public/data/${f}.geojson`, "utf8")).features.map((x: { properties: { psgc_code: string } }) => x.properties.psgc_code) as string[];

describe("placecheck snapshot", () => {
  it("has every LGU of the province with its figures", () => {
    const codes = [...psgcOf("municipalities"), ...psgcOf("component_cities")];
    expect(codes).toHaveLength(15);
    for (const c of codes) {
      const a = getAround(c);
      expect(a, c).toBeTruthy();
      expect(a!.placecheckUrl, c).toMatch(/^https:\/\/placecheck\.bettergov\.ph\/places\//);
      expect(a!.census2020!.total, c).toBeGreaterThan(1000);
      expect(a!.facilities!.schools, c).toBeGreaterThan(0);
      expect(a!.poverty!.incidencePct, c).toBeGreaterThan(0);
    }
  });
  it("census age groups add up to the total", () => {
    for (const m of getMunicipalities()) { const c = getAround(m.psgc)!.census2020!; expect(c.age0to14 + c.age15to64 + c.age65plus, m.name).toBe(c.total); }
  });
  it("province poverty is flagged as an average of the town estimates", () => {
    expect(getPlacecheckProvince().poverty!.scope).toBe("province");
    expect(getPlacecheckMeta().notes.povertyProvince).toMatch(/not a PSA provincial estimate/i);
  });
});
