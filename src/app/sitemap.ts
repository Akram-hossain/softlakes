import type { MetadataRoute } from "next";
import { to } from "@/content";
import { pageKeys, paths, site } from "@/lib/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return pageKeys.flatMap((k) => {
    const bn = site.url + to("bn", paths[k]);
    const en = site.url + to("en", paths[k]);
    return [bn, en].map((url) => ({ url, lastModified: new Date(), alternates: { languages: { bn, en, "x-default": bn } } }));
  });
}
