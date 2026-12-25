import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { OnPlinth } from "@/components/product";
import { copy, type Lang } from "@/content";
import { crumbs, JsonLd } from "@/lib/seo";
import { phoneHref, site } from "@/lib/site";

export function Contact({ lang }: { lang: Lang }) {
  const t = copy[lang].contactPage;
  return (
    <>
      <main id="main" className="wrap contact">
        <div>
          <h1>{t.title}</h1>
          <p className="lead">{t.text}</p>
          <ContactForm t={copy[lang].form} services={copy[lang].services.map(({ id, name }) => ({ id, name }))} />
        </div>
        <aside>
          <OnPlinth kind="perfume" name={copy[lang].ui.brand} tall={90} />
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
