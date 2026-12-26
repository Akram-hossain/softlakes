import type { MetadataRoute } from "next";
import { to } from "@/content";
import { policyPaths } from "@/content/policies";
import { pageKeys, paths, site } from "@/lib/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [...pageKeys.map((k) => paths[k]), ...Object.values(policyPaths)].flatMap((path) => {
    const bn = site.url + to("bn", path);
    const en = site.url + to("en", path);
    return [en, bn].map((url) => ({ url, lastModified: new Date(), alternates: { languages: { bn, en, "x-default": en } } }));
  });
}
