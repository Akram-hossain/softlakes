import type { Lang, ServiceId } from "./types";

type Text = { title: string; place: string; type: string; summary: string; built: string[] };

/** Live client sites. Screenshots live in public/projects, one set per language: <id>-<bn|en>-1440.webp, -800.webp and -phone.webp. */
export type Project = Record<Lang, Text> & {
  id: string;
  href: string;
  /** English address, when the client's site has a separate one. */
  hrefEn?: string;
  /** Card colour, taken from the client's site. `dark` gives it white text. */
  tint: string;
  dark: boolean;
  /** Colour behind the phone's status bar, matching the top of the site. */
  bar: string;
};

export const projects: Project[] = [
  {
    id: "nrtech", href: "https://nrtechbd.net/", tint: "#0b1a3f", dark: true, bar: "#060b1a",
    bn: { title: "এনআর টেক ওয়াইফাই জোন", place: "বগুড়া", type: "ইন্টারনেট সেবার ওয়েবসাইট", summary: "প্যাকেজের দাম, কোন এলাকায় লাইন আছে, বিকাশে বিল দেওয়ার নিয়ম, সব এক জায়গায়। নতুন লাইন নিতে এক চাপেই কল।", built: ["বাংলা ও ইংরেজি", "ডার্ক ও লাইট মোড", "কল ও WhatsApp বাটন"] },
    en: { title: "NR Tech Wifi Zone", place: "Bogura", type: "Website for an internet provider", summary: "Package prices, covered areas and how to pay the bill with bKash, all in one place. A new connection is one tap to call.", built: ["Bangla and English", "Dark and light mode", "Call and WhatsApp buttons"] },
  },
  {
    id: "milton", href: "https://www.milton-bd.com/", tint: "#f6e6dc", dark: false, bar: "#ffffff",
    bn: { title: "মিল্টন, বিসিক বগুড়া", place: "বগুড়া", type: "কারখানার ওয়েবসাইট", summary: "১৯৮৫ সালের শিল্প প্রতিষ্ঠান, তিনটি কারখানা, একটি ওয়েবসাইট। ফর্ম পূরণ করলেই WhatsApp বা ইমেইলে কোটেশনের বার্তা তৈরি।", built: ["বাংলা ও ইংরেজি", "তিন প্রতিষ্ঠানের আলাদা পাতা", "কোটেশন ফর্ম"] },
    en: { title: "Milton, BSCIC Bogura", place: "Bogura", type: "Website for a manufacturer", summary: "An industrial group from 1985, three factories, one website. The quote form writes the WhatsApp message or email for the buyer.", built: ["Bangla and English", "A page for each company", "Quote form"] },
  },
  {
    id: "overcast", href: "https://overcastinteriorltd.com/", hrefEn: "https://overcastinteriorltd.com/en", tint: "#143d43", dark: true, bar: "#faf8f4",
    bn: { title: "ওভারকাস্ট ইন্টেরিয়র", place: "বগুড়া", type: "ইন্টেরিয়র স্টুডিওর ওয়েবসাইট", summary: "বাসা ও অফিসের ইন্টেরিয়র কাজের পোর্টফোলিও। প্রতিটি কাজের মাপ, ধরন আর সাল দেওয়া, আর ফ্রি কনসালটেশন বুক করা যায় সাইট থেকেই।", built: ["বাংলা ও ইংরেজি", "ডার্ক ও লাইট মোড", "কনসালটেশন বুকিং"] },
    en: { title: "Overcast Interior", place: "Bogura", type: "Website for an interior studio", summary: "A portfolio of home and office interiors, each with its size, type and year. Visitors can book a free consultation on the site.", built: ["Bangla and English", "Dark and light mode", "Consultation booking"] },
  },
];

/** SAMPLES, marked "Sample project" on the page. Replace with real international work. */
export type Sample = Record<Lang, { title: string; place: string; text: string }> & {
  id: string;
  screen: ServiceId;
  /** Shop name and colour used inside the drawn screen. */
  brand: string;
  hue: number;
  currency: string;
};
export const samples: Sample[] = [
  {
    id: "showroom", screen: "pos", brand: "Fjell", hue: 162, currency: "C$",
    en: { title: "POS for a furniture showroom", place: "Toronto, Canada", text: "Counter sales, deliveries and three branches on one stock." },
    bn: { title: "ফার্নিচার শোরুমের POS", place: "টরন্টো, কানাডা", text: "কাউন্টারের বিক্রি, ডেলিভারি আর তিন শাখা, একটাই স্টকে।" },
  },
  {
    id: "distributor", screen: "webapp", brand: "Noor", hue: 268, currency: "$",
    en: { title: "Order portal for a distributor", place: "Dubai, UAE", text: "Retailers order online. The office approves, invoices and ships from one screen." },
    bn: { title: "ডিস্ট্রিবিউটরের অর্ডার পোর্টাল", place: "দুবাই, আরব আমিরাত", text: "দোকানিরা অনলাইনে অর্ডার দেন। অফিস এক স্ক্রিনেই অনুমোদন, ইনভয়েস আর ডেলিভারি সামলায়।" },
  },
  {
    id: "assistant", screen: "ai", brand: "Harlow", hue: 14, currency: "£",
    en: { title: "AI sales assistant", place: "London, UK", text: "Answers customers on WhatsApp, checks stock and creates the order." },
    bn: { title: "AI সেলস সহকারী", place: "লন্ডন, যুক্তরাজ্য", text: "WhatsApp-এ ক্রেতার উত্তর দেয়, স্টক দেখে, অর্ডার তৈরি করে।" },
  },
];
