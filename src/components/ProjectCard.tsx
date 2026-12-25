import { copy, type Lang } from "@/content";
import type { Drawn, Project } from "@/content/projects";
import { tone } from "./product";
import { Phone, Screen } from "./screens";

/** Screenshots of a real site, in a browser window and on a phone. */
function Shots({ id, bar, alt, wide, first }: { id: string; bar: string; alt: string; wide: boolean; first: boolean }) {
  const load = { loading: first ? "eager" : "lazy", fetchPriority: first ? "high" : "auto", decoding: "async" } as const;
  const src = `/projects/${id}`;
  return (
    <>
      <div className="shot">
        <i /><i /><i />
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, sizes are prepared by hand */}
        <img src={`${src}-1440.webp`} srcSet={`${src}-800.webp 800w, ${src}-1440.webp 1440w`} sizes={wide ? "(max-width: 900px) 84vw, 900px" : "(max-width: 600px) 84vw, 42vw"} width={1440} height={900} alt={alt} {...load} />
      </div>
      <Phone>
        <div className="shot-phone" style={{ background: bar }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${src}-phone.webp`} width={420} height={868} alt="" loading="lazy" decoding="async" />
        </div>
      </Phone>
    </>
  );
}

function DrawnScreen({ d, lang }: { d: Drawn; lang: Lang }) {
  const c = copy[lang];
  const k = c.builder.kinds.find((x) => x.id === d.product);
  return <Screen screen={d.screen} ui={c.ui} name={d.brand} item={k?.item ?? c.ui.cream} price={k?.price ?? c.ui.creamPrice} kind={d.product} {...d.shown} />;
}

export function ProjectCard({ p, lang, level = 3, wide = false, first = false }: { p: Project; lang: Lang; level?: 2 | 3; wide?: boolean; /** Visible on arrival, so load it at once. */ first?: boolean }) {
  const H = `h${level}` as "h2" | "h3";
  const t = p[lang];
  const w = copy[lang].workPage;
  const real = "href" in p;
  return (
    <article className={`project${wide ? " wide" : ""}`} data-market={p.market} style={tone(p.hue, p.sat)}>
      <div className={`art ${real ? "art-shots" : `art-${p.drawn.screen}`}`}>
        {/* Projects abroad show English screens in their own currency. */}
        {real ? <Shots id={p.id} bar={p.bar} alt={w.shotAlt.replace("{name}", t.title)} wide={wide} first={first} /> : <DrawnScreen d={p.drawn} lang={p.market === "intl" ? "en" : lang} />}
      </div>
      <div className="about">
        <H>{t.title}</H>
        <p className="meta">{t.type}, {t.place}{!real && <span className="sample">{w.sample}</span>}</p>
        <p>{t.summary}</p>
        <p className="built">{t.built.join(", ")}</p>
        {real && <a className="link" href={p.href} target="_blank" rel="noopener" aria-label={`${w.visit}: ${t.title}`}>{w.visit}</a>}
      </div>
    </article>
  );
}
