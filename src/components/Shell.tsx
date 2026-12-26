import type { ReactNode } from "react";
import { copy, to, type Lang } from "@/content";
import { paths } from "@/lib/site";
import { JsonLd, organization } from "@/lib/seo";
import { Chat } from "./Chat";
import { Header } from "./Header";
import { Ripples } from "./Ripples";

export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  const c = copy[lang];
  return (
    <body>
      <a className="skip" href="#main">{c.skip}</a>
      <Header
        lang={lang}
        home={to(lang, "/")}
        links={[{ href: to(lang, paths.services), label: c.nav.services }, { href: to(lang, paths.work), label: c.nav.work }, { href: `${to(lang, "/")}#process`, label: c.nav.process }]}
        contact={{ href: to(lang, paths.contact), label: c.start }}
        t={{ menu: c.menu, close: c.close, nav: c.mainNav, home: c.homeLabel }}
      />
      {children}
      <Ripples />
      <Chat lang={lang} />
      <JsonLd data={organization(lang)} />
    </body>
  );
}
