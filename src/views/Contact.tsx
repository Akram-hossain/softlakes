import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Wave } from "@/components/Hero";
import { Art } from "@/components/Lake";
import { copy, type Lang } from "@/content";
import { crumbs, JsonLd } from "@/lib/seo";
import { phoneHref, site } from "@/lib/site";

export function Contact({ lang }: { lang: Lang }) {
  const t = copy[lang].contactPage;
  return (
    <>
      <main id="main" className="wrap contact">
        <div className="page-head"><h1>{t.title}</h1><p>{t.text}</p></div>
        <ContactForm t={copy[lang].form} services={copy[lang].services.map(({ id, name }) => ({ id, name }))} />
        <aside>
          <Wave /><Art name="lily-side" now />
          <h2>{t.direct}</h2>
          <dl>
            <div><dt>{t.phone}</dt><dd>{phoneHref ? <a href={phoneHref}>{site.phone}</a> : site.phone}</dd></div>
            <div><dt>{t.email}</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt>{t.address}</dt><dd>{site.address[lang]}</dd></div>
            <div><dt>{t.area}</dt><dd>{t.areaValue}</dd></div>
          </dl>
        </aside>
        <JsonLd data={crumbs(lang, "contact")} />
      </main>
      <Footer lang={lang} cta={false} />
    </>
  );
}
