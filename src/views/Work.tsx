import type { CSSProperties } from "react";
import { Footer } from "@/components/Footer";
import { Project } from "@/components/Project";
import { ServiceScreen } from "@/components/screens";
import { copy, type Lang, type Ui } from "@/content";
import { projects, samples, type Sample } from "@/content/projects";
import { crumbs, JsonLd } from "@/lib/seo";

/** Samples abroad show English screens with their own shop name and currency. */
const dress = (s: Sample): Ui => JSON.parse(JSON.stringify(copy.en.ui).replaceAll('"Aaram"', `"${s.brand}"`).replaceAll("$", s.currency));

export function Work({ lang }: { lang: Lang }) {
  const t = copy[lang].workPage;
  return (
    <>
      <main id="main">
        <div className="wrap page-head"><h1>{t.title}</h1><p>{t.text}</p></div>
        <section className="wrap" aria-label={t.local}>
          <div className="cases">{projects.map((p, i) => <Project key={p.id} p={p} lang={lang} level={2} first={i === 0} />)}</div>
        </section>
        <section className="wrap block">
          <div className="head"><h2>{t.intl}</h2><p>{t.intlText}</p></div>
          <div className="samples">
            {samples.map((s) => (
              <article key={s.id} style={{ "--h": s.hue } as CSSProperties}>
                <div className="sample-pic"><ServiceScreen id={s.screen} ui={dress(s)} /></div>
                <h3>{s[lang].title}</h3>
                <p className="meta">{s[lang].place} <span>{t.sample}</span></p>
                <p>{s[lang].text}</p>
              </article>
            ))}
          </div>
        </section>
        <JsonLd data={crumbs(lang, "work")} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
