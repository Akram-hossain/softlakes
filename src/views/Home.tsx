import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Hero, Wave } from "@/components/Hero";
import { Art, Decor } from "@/components/Lake";
import { Project } from "@/components/Project";
import { ServiceScreen } from "@/components/screens";
import { ServiceExplorer } from "@/components/ServiceExplorer";
import { copy, to, type Lang } from "@/content";
import { projects } from "@/content/projects";
import { faqLd, JsonLd } from "@/lib/seo";
import { paths } from "@/lib/site";

export function Home({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const services = to(lang, paths.services);
  return (
    <>
      <main id="main">
        <Hero lang={lang} />

        <section className="services-home">
          <Decor><div className="rays" /><Art name="fish" /></Decor>
          <div className="wrap">
            <div className="head"><h2>{c.servicesHome.title}</h2><p>{c.servicesHome.text}</p></div>
            <ServiceExplorer items={c.services.map((s) => ({ id: s.id, name: s.name, short: s.short, href: `${services}#${s.id}`, screen: <ServiceScreen id={s.id} ui={c.ui} /> }))} />
            <Link className="btn white" href={services}>{c.servicesHome.more}</Link>
          </div>
        </section>

        {/* Back at the surface, among the lilies. */}
        <section className="surface home-work" data-water>
          <Wave />
          <Decor className="glints"><Art name="pads-a" className="one" /><Art name="pads-b" className="two" /></Decor>
          <div className="wrap block">
          <div className="head"><h2>{c.workHome.title}</h2><p>{c.workHome.text}</p></div>
          <div className="cases">{projects.slice(0, 3).map((p) => <Project key={p.id} p={p} lang={lang} />)}</div>
          <Link className="btn ghost" href={to(lang, paths.work)}>{c.workHome.all}</Link>
          </div>
        </section>

        <section className="promise" data-water>
          <Decor className="glints"><Art name="pads-b" /></Decor>
          <div className="wrap">
            <div><h2>{c.promise.title}</h2><p>{c.promise.text}</p></div>
            <dl>{c.promise.items.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
          </div>
        </section>

        {/* Four stepping stones, across to the other bank. */}
        <section className="process" id="process" data-water>
          <Decor className="glints" />
          <div className="wrap block">
          <h2>{c.process.title}</h2>
          <ol>{c.process.steps.map(([a, b], i) => (
            <li key={a}><Art name={(["stone-1", "stone-2", "stone-3", "stone-4"] as const)[i]} /><div><h3>{a}</h3><p>{b}</p></div></li>
          ))}</ol>
          </div>
        </section>

        <section className="wrap block faq">
          <h2>{c.faqTitle}</h2>
          <div>{c.faqs.map(([q, a], i) => <details key={q} open={i === 0} name="faq"><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>
        <JsonLd data={faqLd(lang)} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
