import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";
import { getMunicipalities } from "@/lib/municipalities";
import { getProvince } from "@/lib/dynasties";
import { getServices } from "@/lib/services";
import { ICON_KEYS } from "@/lib/brand";
import { getAllBarangays } from "@/lib/barangays";

const BASE = siteUrl();

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/bayan", "/hotlines", "/mga-opisyal", "/barangay", "/batas", "/proyekto", "/estatistika", "/badyet", "/badyet/1st", "/badyet/2nd", "/badyet/redflags", "/transparency", "/transparency/kontrata", "/terms", "/privacy", "/accessibility", "/faq",
    ...ICON_KEYS.map((k) => `/${k}`),
    ...getMunicipalities().map((m) => `/bayan/${m.slug}`),
    ...getAllBarangays().map((b) => `/bayan/${b.town}/${b.slug}`),
    "/pamahalaan", "/pamahalaan/mga-tala", 
    "/dynasties", ...getProvince().towns.map((t) => `/dynasties/${t}`),
    "/serbisyo", ...getServices().map((s) => `/serbisyo/${s.category}/${s.id}`),
  ];
  return paths.map((p) => ({ url: BASE + p }));
}
