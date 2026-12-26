import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Wave } from "@/components/Hero";
import { Art, Decor } from "@/components/Lake";
import { ServiceScreen } from "@/components/screens";
import { copy, to, type Lang } from "@/content";
import { crumbs, JsonLd } from "@/lib/seo";
import { paths } from "@/lib/site";

export function Services({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const t = c.servicesPage;
  return (
    <>
      <main id="main">
        <div className="wrap page-head">
          <h1>{t.title}</h1>
          <p>{t.text}</p>
          <nav className="jump" aria-label={t.navLabel}>{c.services.map((s) => <a key={s.id} href={`#${s.id}`}>{s.name}</a>)}</nav>
        </div>
        {/* The page goes deeper into the water with every service. */}
        <div className="depths">
          {c.services.map((s, i) => (
            <section key={s.id} id={s.id} className="depth">
              {i === 2 && <><Wave /><div className="edge" aria-hidden="true"><Art name="reeds-a" className="right" /><Art name="lily-side" /></div><Decor><div className="rays" /></Decor></>}
              {(i === 3 || i === 5) && <Decor><Art name="fish" /></Decor>}
              <div className="wrap">
                <div className="depth-text">
                  <h2>{s.name}</h2>
                  <p>{s.intro}</p>
                  <ul>{s.includes.map((x) => <li key={x}>{x}</li>)}</ul>
                  <Link className="btn" href={to(lang, paths.contact)} aria-label={`${t.ask}: ${s.name}`}>{t.ask}</Link>
                </div>
                <div className="depth-pic"><ServiceScreen id={s.id} ui={c.ui} /></div>
              </div>
            </section>
          ))}
        </div>
        <JsonLd data={crumbs(lang, "services")} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
