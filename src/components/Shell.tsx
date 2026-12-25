import type { ReactNode } from "react";
import { copy, to, type Lang } from "@/content";
import { paths } from "@/lib/site";
import { JsonLd, organization } from "@/lib/seo";
import { Header } from "./Header";

export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  const c = copy[lang];
  return (
    <body>
      <a className="skip" href="#main">{c.skip}</a>
      <Header
        lang={lang}
        links={(["home", "services", "work"] as const).map((k) => ({ href: to(lang, paths[k]), label: c.nav[k] }))}
        contact={{ href: to(lang, paths.contact), label: c.contactUs }}
        t={{ menu: c.menu, close: c.close, nav: c.mainNav, home: c.homeLabel }}
      />
      {children}
      <JsonLd data={organization(lang)} />
    </body>
  );
}
