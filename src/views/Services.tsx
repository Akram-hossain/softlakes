import Link from "next/link";
import { Footer } from "@/components/Footer";
import { ServiceArt } from "@/components/screens";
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
          <nav aria-label={t.navLabel}>{c.services.map((s) => <a key={s.id} href={`#${s.id}`}>{s.name}</a>)}</nav>
        </div>
        {c.services.map((s) => (
          <section key={s.id} id={s.id} className="wrap service">
            <ServiceArt id={s.id} c={c} />
            <div>
              <h2>{s.name}</h2>
              <p className="lead">{s.intro}</p>
              <ul className="ticks">{s.includes.map((i) => <li key={i}>{i}</li>)}</ul>
              <p className="for"><strong>{t.goodFor}</strong> {s.goodFor}</p>
              <Link className="btn" href={to(lang, paths.contact)}>{t.ask}</Link>
            </div>
          </section>
        ))}
        <JsonLd data={crumbs(lang, "services")} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
