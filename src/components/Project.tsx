import { copy, type Lang } from "@/content";
import type { Project as P } from "@/content/projects";

/** A live client site: its real home page in a window and on a phone, on the client's own colour. */
export function Project({ p, lang, level = 3, first = false }: { p: P; lang: Lang; level?: 2 | 3; /** Visible on arrival, so load it at once. */ first?: boolean }) {
  const H = `h${level}` as "h2" | "h3";
  const t = p[lang];
  const w = copy[lang].workPage;
  const src = `/projects/${p.id}-${lang}`;
  const load = { loading: first ? "eager" : "lazy", fetchPriority: first ? "high" : "auto", decoding: "async" } as const;
  return (
    <article className={`case${p.dark ? " dark" : ""}`} style={{ background: p.tint }}>
      <div className="case-text">
        <H>{t.title}</H>
        <p className="meta">{t.type}, {t.place}</p>
        <p>{t.summary}</p>
        <ul>{t.built.map((b) => <li key={b}>{b}</li>)}</ul>
        <a className="btn" style={p.dark ? { background: "#fff", color: "#081532" } : { background: "#081532" }} href={(lang === "en" && p.hrefEn) || p.href} target="_blank" rel="noopener" aria-label={`${w.visit}: ${t.title}`}>{w.visit}</a>
      </div>
      <div className="case-pic">
        <div className="shot"><i /><i /><i />
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, sizes are prepared by hand */}
          <img src={`${src}-1440.webp`} srcSet={`${src}-800.webp 800w, ${src}-1440.webp 1440w`} sizes="(max-width: 900px) 92vw, 760px" width={1440} height={900} alt={w.shotAlt.replace("{name}", t.title)} {...load} />
        </div>
        <div className="handset" style={{ background: p.bar }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${src}-phone.webp`} width={420} height={868} alt="" loading="lazy" decoding="async" />
        </div>
      </div>
    </article>
  );
}
