import Link from "next/link";
import { Footer } from "@/components/Footer";
import { to, type Lang } from "@/content";
import { policies, policyKeys, policyPaths, type PolicyKey } from "@/content/policies";
import { paths } from "@/lib/site";

/** Privacy, terms or refunds: one page each, with the other two a click away. */
export function Policy({ lang, page }: { lang: Lang; page: PolicyKey }) {
  const t = policies[lang];
  const p = t.pages[page];
  return (
    <>
      <main id="main" className="wrap policy">
        <div className="page-head"><h1>{p.title}</h1><p>{t.updated}</p></div>
        <nav aria-label={t.label}>{policyKeys.map((k) => <Link key={k} href={to(lang, policyPaths[k])} aria-current={k === page ? "page" : undefined}>{t.pages[k].name}</Link>)}</nav>
        <div className="policy-text">
          <div className="policy-short"><strong>{t.inShort}</strong><p>{p.short}</p></div>
          {p.sections.map(([title, lines]) => <section key={title}><h2>{title}</h2>{lines.map((line) => <p key={line}>{line}</p>)}</section>)}
          <p className="policy-ask">{t.questions} <Link href={to(lang, paths.contact)}>{t.ask}</Link></p>
        </div>
      </main>
      <Footer lang={lang} cta={false} />
    </>
  );
}
