import type { Lang, ProductKind } from "./types";

type Text = { title: string; place: string; type: string; summary: string; built: string[] };

/** A sample project: the screen is drawn in code, in the brand's colour. */
export type Drawn = {
  screen: "phone" | "browser" | "chat" | "dashboard" | "app";
  product: ProductKind;
  brand: string;
  shown?: { item?: string; price?: string; sales?: string; due?: string };
};

export type Project = Record<Lang, Text> & {
  id: string;
  market: "local" | "intl";
  /** Panel colour: hue and saturation. */
  hue: number;
  sat: number;
} & (
    | {
        /** A real client site. Screenshots live in public/projects: <id>-1440.webp, <id>-800.webp and <id>-phone.webp. */
        href: string;
        /** Colour behind the phone's status bar, matching the top of the site. */
        bar: string;
      }
    /** Marked "Sample project" on the page. */
    | { drawn: Drawn }
  );

export const projects: Project[] = [
  {
    id: "nrtech", market: "local", hue: 218, sat: 70, href: "https://nrtechbd.net/", bar: "#060b1a",
    bn: { title: "এনআর টেক ওয়াইফাই জোন", place: "বগুড়া", type: "ইন্টারনেট সেবার ওয়েবসাইট", summary: "প্যাকেজের দাম, কোন এলাকায় লাইন আছে, বিকাশে বিল দেওয়ার নিয়ম, সব এক জায়গায়। নতুন লাইন নিতে এক চাপেই কল।", built: ["বাংলা ও ইংরেজি", "ডার্ক ও লাইট মোড", "কল ও WhatsApp বাটন"] },
    en: { title: "NR Tech Wifi Zone", place: "Bogura", type: "Website for an internet provider", summary: "Package prices, covered areas and how to pay the bill with bKash, all in one place. A new connection is one tap to call.", built: ["Bangla and English", "Dark and light mode", "Call and WhatsApp buttons"] },
  },
  {
    id: "milton", market: "local", hue: 20, sat: 75, href: "https://www.milton-bd.com/", bar: "#ffffff",
    bn: { title: "মিল্টন, বিসিক বগুড়া", place: "বগুড়া", type: "কারখানার ওয়েবসাইট", summary: "১৯৮৫ সালের শিল্প প্রতিষ্ঠান, তিনটি কারখানা, একটি ওয়েবসাইট। ফর্ম পূরণ করলেই WhatsApp বা ইমেইলে কোটেশনের বার্তা তৈরি।", built: ["বাংলা ও ইংরেজি", "তিন প্রতিষ্ঠানের আলাদা পাতা", "কোটেশন ফর্ম"] },
    en: { title: "Milton, BSCIC Bogura", place: "Bogura", type: "Website for a manufacturer", summary: "An industrial group from 1985, three factories, one website. The quote form writes the WhatsApp message or email for the buyer.", built: ["Bangla and English", "A page for each company", "Quote form"] },
  },
  {
    id: "overcast", market: "local", hue: 36, sat: 45, href: "https://overcastinteriorltd.vercel.app/", bar: "#54463c",
    bn: { title: "ওভারকাস্ট ইন্টেরিয়র", place: "বগুড়া", type: "ইন্টেরিয়র স্টুডিওর ওয়েবসাইট", summary: "বাসা ও অফিসের ইন্টেরিয়র কাজের পোর্টফোলিও। প্রতিটি প্রজেক্টের নিজের পাতা, আর সেখান থেকেই পরামর্শের জন্য যোগাযোগ।", built: ["প্রজেক্ট পোর্টফোলিও", "ক্লায়েন্টদের মতামত", "যোগাযোগ ফর্ম"] },
    en: { title: "Overcast Interior", place: "Bogura", type: "Website for an interior studio", summary: "A portfolio of home and office interiors. Every project has its own page, with a consultation one step away.", built: ["Project portfolio", "Client reviews", "Contact form"] },
  },

  // SAMPLES: replace with real international work.
  {
    id: "oud", market: "intl", hue: 18, sat: 58, drawn: { screen: "phone", product: "perfume", brand: "Oudh", shown: { price: "AED 240" } },
    bn: { title: "উদ পারফিউম স্টোর", place: "দুবাই, ইউএই", type: "অনলাইন স্টোর", summary: "আরবি ও ইংরেজি দুই ভাষায়, গিফট বক্স আর একই দিনে ডেলিভারির অপশনসহ।", built: ["দুই ভাষা", "গিফট বক্স", "কার্ড পেমেন্ট"] },
    en: { title: "Oud perfume store", place: "Dubai, UAE", type: "Online store", summary: "In Arabic and English, with gift boxes and a same-day delivery option.", built: ["Two languages", "Gift boxes", "Card payment"] },
  },
  {
    id: "vinyl", market: "intl", hue: 350, sat: 75, drawn: { screen: "app", product: "headphone", brand: "Halo", shown: { price: "£129" } },
    bn: { title: "অডিও ব্র্যান্ডের অ্যাপ", place: "লন্ডন, যুক্তরাজ্য", type: "মোবাইল অ্যাপ", summary: "অর্ডার ট্র্যাক, ওয়ারেন্টি আর নতুন প্রোডাক্টের খবর এক অ্যাপে।", built: ["অ্যান্ড্রয়েড ও আইফোন", "অর্ডার ট্র্যাকিং", "ওয়ারেন্টি"] },
    en: { title: "App for an audio brand", place: "London, UK", type: "Mobile app", summary: "Order tracking, warranty and new product news in one app.", built: ["Android and iPhone", "Order tracking", "Warranty"] },
  },
  {
    id: "honey", market: "intl", hue: 150, sat: 45, drawn: { screen: "browser", product: "honey", brand: "Wattle", shown: { item: "Raw bush honey", price: "A$18" } },
    bn: { title: "ছোট খামারের মধুর ব্র্যান্ড", place: "মেলবোর্ন, অস্ট্রেলিয়া", type: "ওয়েবসাইট ও SEO", summary: "প্রতি মাসের সাবস্ক্রিপশন, আর গুগলে খুঁজে পাওয়ার মতো রেসিপির পাতা।", built: ["সাবস্ক্রিপশন", "রেসিপি", "SEO"] },
    en: { title: "Small-farm honey brand", place: "Melbourne, Australia", type: "Website and SEO", summary: "A monthly subscription, and recipe pages made to be found on Google.", built: ["Subscription", "Recipes", "SEO"] },
  },
  {
    id: "fitness", market: "intl", hue: 190, sat: 60, drawn: { screen: "dashboard", product: "tshirt", brand: "Stride", shown: { item: "Training tee", sales: "C$ 18,450", due: "C$ 3,275" } },
    bn: { title: "জিমওয়্যার ব্র্যান্ডের স্টক সিস্টেম", place: "টরন্টো, কানাডা", type: "সফটওয়্যার", summary: "তিনটি গুদামের স্টক আর অনলাইন অর্ডার এক ড্যাশবোর্ডে।", built: ["একাধিক গুদাম", "রিটার্ন", "টিম লগইন"] },
    en: { title: "Stock system for a gymwear brand", place: "Toronto, Canada", type: "Software", summary: "Stock from three warehouses and online orders on one dashboard.", built: ["Many warehouses", "Returns", "Team logins"] },
  },
];
