import type { CSSProperties } from "react";
import { Footer } from "@/components/Footer";
import { Wave } from "@/components/Hero";
import { Art, Decor } from "@/components/Lake";
import { Project } from "@/components/Project";
import { ServiceScreen } from "@/components/screens";
import { copy, type Lang, type Ui } from "@/content";
import { projects, samples, type Sample } from "@/content/projects";
import { crumbs, JsonLd } from "@/lib/seo";

const bnDigits = (v: string) => v.replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[+d]);
/** Page-language words, with the sample's own shop name and the English prices in its currency. */
function dress(s: Sample, lang: Lang): Ui {
  const walk = (en: unknown, own: unknown): unknown => {
    if (typeof en === "string" && typeof own === "string") {
      if (en === copy.en.ui.brand) return s.brand;
      const price = en.match(/\$([\d,]+\d)/)?.[1];
      if (!price) return own === "বিকাশ" ? "মোবাইল" : own;
      return own.replace(/\$[\d,]+\d|৳ [০-৯.,]+[০-৯](?: লাখ)?|[০-৯,]+ টাকা/, () => s.currency + (lang === "bn" ? bnDigits(price) : price));
    }
    if (Array.isArray(en)) return en.map((v, k) => walk(v, (own as unknown[])[k]));
    if (en && typeof en === "object") return Object.fromEntries(Object.entries(en).map(([k, v]) => [k, walk(v, (own as Record<string, unknown>)[k])]));
    return own;
  };
  return walk(copy.en.ui, copy[lang].ui) as Ui;
}

export function Work({ lang }: { lang: Lang }) {
  const t = copy[lang].workPage;
  return (
    <>
      <main id="main">
        <div className="wrap page-head"><h1>{t.title}</h1><p>{t.text}</p></div>
        <section className="wrap" aria-label={t.local}>
          <div className="cases">{projects.map((p, i) => <Project key={p.id} p={p} lang={lang} level={2} first={i === 0} />)}</div>
        </section>
        <section className="surface samples-home" data-water>
          <Wave />
          <Decor className="glints"><Art name="pads-a" className="one" /></Decor>
          <div className="wrap block">
          <div className="head"><h2>{t.intl}</h2><p>{t.intlText}</p></div>
          <div className="samples">
            {samples.map((s) => (
              <article key={s.id} style={{ "--h": s.hue } as CSSProperties}>
                <div className="sample-pic"><ServiceScreen id={s.screen} ui={dress(s, lang)} /></div>
                <h3>{s[lang].title}</h3>
                <p className="meta">{s[lang].place} <span>{t.sample}</span></p>
                <p>{s[lang].text}</p>
              </article>
            ))}
          </div>
          </div>
        </section>
        <JsonLd data={crumbs(lang, "work")} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
