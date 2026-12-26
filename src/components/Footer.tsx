import Link from "next/link";
import { copy, to, type Lang } from "@/content";
import { policies, policyKeys, policyPaths } from "@/content/policies";
import { pageKeys, paths, phoneHref, site } from "@/lib/site";
import { Wave } from "./Hero";
import { Art, Decor } from "./Lake";
import { Logo } from "./Logo";

export function Footer({ lang, cta = true }: { lang: Lang; cta?: boolean }) {
  const c = copy[lang];
  return (
    <footer className={cta ? "" : "short"}>
      {cta && (
        <div className="closing" data-water>
          <Wave />
          <Decor><Art name="shore" /><Art name="reeds-a" className="left" /><Art name="reeds-b" className="right" /></Decor>
          <div className="wrap"><p>{c.closing.text}</p><Link className="btn" href={to(lang, paths.contact)}>{c.start}</Link></div>
          <h2><span>{c.closing.title}</span></h2>
        </div>
      )}
      <div className="foot" data-water>
        <Wave />
        <Decor><Art name="fish" /><Art name="bed" /></Decor>
        {cta && <p className="mirror" aria-hidden="true"><span>{c.closing.title}</span></p>}
        <div className="wrap foot-grid">
          <div><Logo id="lake-foot-" /><p>{c.footer.text}</p></div>
          <nav aria-label={c.footer.pages}><h2>{c.footer.pages}</h2>{pageKeys.map((k) => <Link key={k} href={to(lang, paths[k])}>{c.nav[k]}</Link>)}</nav>
          <nav aria-label={c.footer.services}><h2>{c.footer.services}</h2>{c.services.map((s) => <Link key={s.id} href={`${to(lang, paths.services)}#${s.id}`}>{s.name}</Link>)}</nav>
          <div><h2>{c.footer.contact}</h2>
            {phoneHref ? <a href={phoneHref}>{site.phone}</a> : <span>{site.phone}</span>}
            <a href={`mailto:${site.email}`}>{site.email}</a><span>{site.address[lang]}</span></div>
        </div>
        <div className="wrap legal">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <nav aria-label={policies[lang].label}>{policyKeys.map((k) => <Link key={k} href={to(lang, policyPaths[k])}>{policies[lang].pages[k].name}</Link>)}</nav>
        </div>
      </div>
    </footer>
  );
}
