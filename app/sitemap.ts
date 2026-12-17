import type { MetadataRoute } from "next";
import top10 from "@/data/content/chungnam-top10.json";
import { breweries, breweryPath, getSigungu } from "@/lib/data";
import { SITE_URL } from "@/lib/base";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/chungnam/", "/nearby/", "/stories/", "/about/", `/top10/${top10.slug}/`,
    ...getSigungu("chungnam").map(r => `/chungnam/${r.slug}/`), ...breweries.map(b => breweryPath(b) + "/")];
  return paths.map(p => ({ url: SITE_URL + p, lastModified: "2026-12-17" }));
}
