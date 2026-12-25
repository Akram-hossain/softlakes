import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { copy, type Lang } from "@/content";
import { projects } from "@/content/projects";
import { crumbs, JsonLd } from "@/lib/seo";

export function Work({ lang }: { lang: Lang }) {
  const t = copy[lang].workPage;
  return (
    <>
      <main id="main">
        <div className="wrap page-head"><h1>{t.title}</h1><p>{t.text}</p></div>
        <div className="wrap work">
          {/* Filtering is done in CSS with :has(), so this page needs no extra JavaScript. */}
          <fieldset className="filter">
            <legend>{t.filter}</legend>
            {([["all", t.all], ["local", t.local], ["intl", t.intl]] as const).map(([v, label]) => (
              <label key={v}><input type="radio" name="market" value={v} defaultChecked={v === "all"} /><span>{label}</span></label>
            ))}
          </fieldset>
          <div className="projects">{projects.map((p, i) => <ProjectCard key={p.id} p={p} lang={lang} level={2} wide={i === 0} first={i === 0} />)}</div>
        </div>
        <JsonLd data={crumbs(lang, "work")} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
