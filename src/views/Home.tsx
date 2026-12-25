import Link from "next/link";
import { BrandBuilder } from "@/components/BrandBuilder";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { OnPlinth } from "@/components/product";
import { Phone, ServiceArt, StoreScreen, Toast } from "@/components/screens";
import { copy, to, type Lang } from "@/content";
import { projects } from "@/content/projects";
import { faqLd, JsonLd } from "@/lib/seo";
import { paths } from "@/lib/site";

const featured = ["nrtech", "milton", "overcast"].flatMap((id) => projects.filter((p) => p.id === id));

export function Home({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const { ui } = c;
  const contact = to(lang, paths.contact);
  const service = (id: string) => `${to(lang, paths.services)}#${id}`;
  const big = c.services.filter((s) => s.id === "store" || s.id === "ai");
  const rest = c.services.filter((s) => s.id !== "store" && s.id !== "ai");
  return (
    <>
      <main id="main">
        <section className="hero wrap">
          <h1>{c.hero.line1} <em>{c.hero.line2}</em></h1>
          <div className="hero-text">
            <p>{c.hero.text}</p>
            <div className="actions"><Link className="btn" href={contact}>{c.hero.cta}</Link><Link className="link" href={to(lang, paths.work)}>{c.hero.second}</Link></div>
          </div>
          <div className="stage">
            <OnPlinth kind="cream" name={ui.brand} tall={105} />
            <Phone><StoreScreen ui={ui} name={ui.brand} item={ui.item} price={ui.price} kind="perfume" /></Phone>
            <OnPlinth kind="perfume" name={ui.brand} tall={175} />
            <Toast ui={ui} />
          </div>
        </section>

        <BrandBuilder t={c.builder} ui={ui} contactHref={contact} />

        <section className="band wrap inbox">
          <div className="head"><h2>{c.inbox.title}</h2><p>{c.inbox.text}</p></div>
          <div className="before">
            <h3>{c.inbox.before}</h3>
            <ul>{c.inbox.chats.map((m) => <li key={m}>{m}</li>)}</ul>
          </div>
          <div className="after">
            <h3>{c.inbox.after}</h3>
            <ul>{c.inbox.orders.map(([item, info, price]) => <li key={item}><span><b>{item}</b>{info}</span><strong>{price}</strong></li>)}</ul>
          </div>
        </section>

        <section className="band wrap">
          <div className="head split"><h2>{c.servicesHome.title}</h2><Link className="link" href={to(lang, paths.services)}>{c.servicesHome.more}</Link></div>
          <div className="offers">
            {big.map((s) => (
              <article key={s.id} className={`offer o-${s.id}`}>
                <div><h3><Link href={service(s.id)}>{s.name}</Link></h3><p>{s.short}</p></div>
                <ServiceArt id={s.id} c={c} />
              </article>
            ))}
          </div>
          <ul className="rows">{rest.map((s) => <li key={s.id}><h3><Link href={service(s.id)}>{s.name}</Link></h3><p>{s.short}</p></li>)}</ul>
        </section>

        <section className="band wrap">
          <div className="head split"><h2>{c.workHome.title}</h2><Link className="link" href={to(lang, paths.work)}>{c.workHome.all}</Link></div>
          <div className="projects">{featured.map((p, i) => <ProjectCard key={p.id} p={p} lang={lang} wide={i === 0} />)}</div>
        </section>

        <section className="band wrap process">
          <h2>{c.process.title}</h2>
          <ol>{c.process.steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </section>

        <section className="band wrap faq">
          <h2>{c.faqTitle}</h2>
          <div>{c.faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>
        <JsonLd data={faqLd(lang)} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
