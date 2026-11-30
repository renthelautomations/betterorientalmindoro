import data from "@/data/placecheck.json";

// Snapshot of PlaceCheck's open figures (placecheck.bettergov.ph, MIT) per LGU, keyed by 10-digit PSGC code.
export type Around = {
  psgc: string;
  placecheckUrl: string;
  census2020: { total: number; male: number; female: number; age0to14: number; age15to64: number; age65plus: number; medianAge: number } | null;
  facilities: { schools: number; hospitals: number; healthFacilities: number; shopsAndServices: number; per10k: { schools: number; hospitals: number; healthFacilities: number } } | null;
  poverty: { scope: string; year: number; incidencePct: number; ci90Pct: [number, number] | null } | null;
};

const all = data as unknown as { source: string; fetchedAt: string; notes: Record<string, string>; province: Around; lgus: Record<string, Around> };

export const getPlacecheckMeta = () => ({ source: all.source, fetchedAt: all.fetchedAt, notes: all.notes });
export const getPlacecheckProvince = (): Around => all.province;
/** `psgc` is the 10-digit code in the boundary files (`psgc_code`). */
export const getAround = (psgc: string): Around | undefined => all.lgus[psgc];
