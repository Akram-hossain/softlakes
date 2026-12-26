import type { Metadata } from "next";
import { copy, to, type Lang } from "@/content";
import { policies, policyPaths, type PolicyKey } from "@/content/policies";
import { paths, site, type PageKey } from "./site";

export const pageMeta = (lang: Lang, page: PageKey) => meta(lang, paths[page], copy[lang].meta[page], page);
export const policyMeta = (lang: Lang, page: PolicyKey) => {
  const { title, description } = policies[lang].pages[page];
  return meta(lang, policyPaths[page], { title: `${title} | ${site.name}`, description }, "home");
};

function meta(lang: Lang, path: string, { title, description }: { title: string; description: string }, picture: PageKey): Metadata {
  const url = to(lang, path);
  const images = [{ url: `/og/${picture}-${lang}.png`, width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    alternates: { canonical: url, languages: { bn: to("bn", path), en: to("en", path), "x-default": to("en", path) } },
    openGraph: { type: "website", siteName: site.name, locale: lang === "bn" ? "bn_BD" : "en_US", alternateLocale: lang === "bn" ? "en_US" : "bn_BD", url, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const baseMeta: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  formatDetection: { telephone: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
};

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function organization(lang: Lang) {
  const c = copy[lang];
  const home = `${site.url}${to(lang, "/")}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: `${site.url}/`,
        logo: `${site.url}/icon-512.png`,
        image: `${site.url}/og/home-${lang}.png`,
        description: c.meta.home.description,
        email: site.email,
        ...(phoneKnown ? { telephone: site.phone } : {}),
        address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.city, addressCountry: "BD" },
        areaServed: [{ "@type": "Country", name: "Bangladesh" }, "Worldwide"],
        knowsLanguage: ["en", "bn"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: c.nav.services,
          itemListElement: c.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.short, url: `${site.url}${to(lang, "/services/")}#${s.id}` } })),
        },
      },
      { "@type": "WebSite", "@id": `${home}#website`, url: home, name: site.name, inLanguage: lang, publisher: { "@id": `${site.url}/#organization` } },
    ],
  };
}
const phoneKnown = !/x/i.test(site.phone);

export const crumbs = (lang: Lang, page: PageKey) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: (["home", page] as const).map((p, i) => ({ "@type": "ListItem", position: i + 1, name: copy[lang].nav[p], item: `${site.url}${to(lang, paths[p])}` })),
});
export const faqLd = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: lang,
  mainEntity: copy[lang].faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});
