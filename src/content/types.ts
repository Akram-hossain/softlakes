export type Lang = "en" | "bn";
export type ServiceId = "website" | "webapp" | "pos" | "software" | "seo" | "ai";
export type Meta = { title: string; description: string };
export type ItemKind = "chair" | "lamp" | "stool" | "vase";

export type Copy = {
  skip: string; menu: string; close: string; mainNav: string; homeLabel: string;
  nav: { home: string; services: string; work: string; process: string; contact: string };
  start: string;
  meta: { home: Meta; services: Meta; work: Meta; contact: Meta };
  hero: { line1: string; line2: string; text: string; work: string; above: string; below: string };
  servicesHome: { title: string; text: string; more: string };
  workHome: { title: string; text: string; all: string };
  promise: { title: string; text: string; items: [string, string][] };
  process: { title: string; steps: [string, string][] };
  faqTitle: string;
  closing: { title: string; text: string };
  servicesPage: { title: string; text: string; navLabel: string; ask: string };
  workPage: { title: string; text: string; local: string; intl: string; intlText: string; sample: string; visit: string; /** Uses {name}. */ shotAlt: string };
  contactPage: { title: string; text: string; direct: string; phone: string; email: string; address: string; area: string; areaValue: string };
  form: {
    name: string; phone: string; business: string; needs: string; details: string; detailsHint: string;
    sendWhatsapp: string; sendEmail: string; ready: string;
    /** Uses {app} and {to}. */
    opened: string;
    whatsapp: string; emailApp: string; copy: string; copied: string; subject: string;
    message: { hello: string; name: string; business: string; phone: string; needs: string; details: string };
  };
  footer: { text: string; pages: string; services: string; contact: string };
  notFound: { title: string; text: string; back: string };
  services: { id: ServiceId; name: string; short: string; intro: string; includes: string[] }[];
  faqs: [string, string][];
  ui: Ui;
};

/** Words inside the drawn product screens. One imaginary furniture shop runs through all of them. */
export type Ui = {
  brand: string; url: string; nav: string[]; headline: string; add: string;
  items: Record<ItemKind, [name: string, price: string]>;
  pos: { all: string; cats: string[]; sale: string; lines: [name: string, qty: string, price: string][]; total: string; amount: string; pay: string[]; charge: string };
  dash: { menu: string[]; title: string; stats: [string, string][]; chart: string; days: string[]; orders: string; rows: [string, string, string, string][] };
  stock: { title: string; cols: string[]; rows: [ItemKind, string, string, boolean][]; ok: string; low: string; invoice: string; to: string; due: string; amount: string };
  seo: { query: string; title: string; text: string; others: string[]; chart: string; months: string[] };
  ai: { chat: [string, string, string, string]; flow: [string, string][] };
};
