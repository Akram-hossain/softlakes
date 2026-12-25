export type Lang = "bn" | "en";
export type ServiceId = "website" | "store" | "ai" | "app" | "software" | "seo";
export type ProductKind = "perfume" | "tshirt" | "headphone" | "honey" | "cream";
export type Meta = { title: string; description: string };

export type Copy = {
  skip: string; menu: string; close: string; mainNav: string; homeLabel: string;
  nav: { home: string; services: string; work: string; contact: string };
  contactUs: string;
  meta: { home: Meta; services: Meta; work: Meta; contact: Meta };
  hero: { line1: string; line2: string; text: string; cta: string; second: string };
  builder: { title: string; text: string; name: string; nameDefault: string; product: string; color: string; cta: string; kinds: { id: ProductKind; label: string; item: string; price: string }[]; colors: string[] };
  inbox: { title: string; text: string; before: string; after: string; chats: string[]; orders: [string, string, string][] };
  servicesHome: { title: string; more: string };
  workHome: { title: string; all: string };
  process: { title: string; steps: [string, string][] };
  faqTitle: string;
  closing: { title: string; text: string };
  servicesPage: { title: string; text: string; navLabel: string; goodFor: string; ask: string };
  workPage: { title: string; text: string; filter: string; all: string; local: string; intl: string; sample: string; visit: string; /** Uses {name}. */ shotAlt: string };
  contactPage: { title: string; text: string; direct: string; phone: string; email: string; address: string; area: string; areaValue: string };
  form: {
    name: string; phone: string; business: string; businessHint: string; needs: string; details: string;
    sendWhatsapp: string; sendEmail: string; ready: string;
    /** Uses {app} and {to}. */
    opened: string;
    whatsapp: string; emailApp: string; copy: string; copied: string; subject: string;
    message: { hello: string; name: string; business: string; phone: string; needs: string; details: string };
  };
  footer: { text: string; pages: string; services: string; contact: string };
  notFound: { title: string; text: string; back: string };
  services: { id: ServiceId; name: string; short: string; intro: string; includes: string[]; goodFor: string }[];
  faqs: [string, string][];
  /** Words inside the drawn store screens. */
  ui: {
    brand: string; cream: string; creamPrice: string; item: string; price: string; cod: string; buy: string; size: [string, string]; weight: [string, string]; newOrder: string; justNow: string;
    menu: [string, string, string]; headline: string;
    chat: [string, string, string, string]; chatGadget: [string, string, string, string]; salesAmount: string; dueAmount: string; sales: string; stock: string; due: string; days: string[];
    search: string; result: string; resultText: string; track: string; steps: [string, string, string];
  };
};
