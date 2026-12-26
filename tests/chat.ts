/**
 * Asks Nila every question she knows, plus questions worded in ways she has not seen.
 * Run: npm run test:chat
 */
import { createAssistant } from "../src/chat/engine";
import { vulgar } from "../src/chat/manners";

const nila = createAssistant();
const problems: string[] = [];
const seen = new Map<string, string>();
let asked = 0;

for (const entry of nila.entries) for (const phrase of entry.phrases) {
  const key = phrase.toLowerCase();
  if (seen.has(key)) { problems.push(`Listed twice: "${phrase}" in ${seen.get(key)} and ${entry.id}`); continue; }
  seen.set(key, entry.id);
  if (vulgar(phrase)) problems.push(`Taken for an insult: "${phrase}"`);
  for (const lang of ["bn", "en"] as const) {
    asked++;
    const a = nila.reply(phrase, lang);
    const text = [a.title, a.text, ...(a.items ?? []), a.note, ...(a.ask ?? []), ...a.links.flatMap((l) => [l.label, l.href])];
    if (!a.text && !a.items?.length) problems.push(`Empty: "${phrase}" (${entry.id})`);
    if (text.some((t) => /undefined|null|\[object|NaN/.test(String(t ?? "")))) problems.push(`Broken: "${phrase}" ${JSON.stringify(a)}`);
    if (a.links.some((l) => !/^(https:\/\/|tel:|mailto:|\/)/.test(l.href))) problems.push(`Bad link: "${phrase}"`);
    for (const q of a.ask ?? []) if (!nila.find(q).entry) problems.push(`Suggests a question she cannot answer: "${q}"`);
  }
  const got = nila.find(phrase).entry?.id;
  if (got !== entry.id) problems.push(`"${phrase}" should be ${entry.id}, got ${got}`);
}

// The first part is what the answer must be about.
const unseen = `
talk-how-are-you: apu kemon achen
talk-how-are-you: কেমন আছো আপু
talk-how-are-you: hi how are you today
talk-doing: ki koro apu
talk-doing: এখন কি করো
talk-doing: ki korteso
talk-robot: tumi ki real manush naki bot
talk-robot: are you a real human or a bot
price: koto taka lagbe website banate
price: ওয়েবসাইট বানাতে কত টাকা লাগবে ভাই
price: একটা ই-কমার্স সাইটের খরচ কেমন পড়বে
price: pos er dam koto
price: how much would a small company website cost
price: vai ekta app banate koto khoroch hobe
price: আমার দোকানের জন্য POS নিলে কত পড়বে
price: what is the price of seo
time: ওয়েবসাইট বানাতে কত দিন লাগবে
time: website ready hote koto din lagbe
time: how long would it take to build a pos
website: আমার স্কুলের জন্য একটা ওয়েবসাইট বানাতে চাই
website: amar company r jonno ekta website dorkar
website: can you make a website for my restaurant
shop: আমি অনলাইনে শাড়ি বিক্রি করতে চাই
shop: i want to sell clothes online
pos: আমার মুদি দোকানের জন্য একটা সফটওয়্যার লাগবে
pos: do you have pos for a pharmacy
software: i need inventory software for my factory
seo: গুগলে সার্চ দিলে আমার ওয়েবসাইট আসে না কেন
ai: amar facebook page e auto reply dorkar
ai: can you make a chatbot for my business
mobile: ami ekta android app banate chai
address: apnader office ta kothay bolben
address: where exactly is your office
phone: apnader number ta ektu den
phone: ফোন নাম্বারটা একটু দেন
contact: ami ekjon manusher sathe kotha bolte chai
work: apnara age ki ki website banaisen
work: can i see some of your previous work
guarantee: কাজের কোনো গ্যারান্টি আছে
support: পরে কোনো সমস্যা হলে সাপোর্ট পাব
owner: ডোমেইনটা কি আমার নামে থাকবে
domain: apnara ki domain hosting den
improve: amar purano website ta thik kore dite parben
abroad: i live in canada can you work with me
discount: একটু কম রাখা যায় না আপু
talk-thanks: অনেক ধন্যবাদ আপু
talk-salam: assalamu alaikum apu
talk-number: 01712345678
start: ami ekta kaj korate chai
refund: kaj pochondo na hole taka ferot diben
refund: if i cancel will you give my money back
terms: apnara ki likhito chukti koren
privacy: আমার নাম্বার কি অন্য কাউকে দিবেন
none: who is the president of america
none: ঢাকা থেকে কক্সবাজার বাস কয়টায় ছাড়ে
none: আলুর দাম কত আজকে বাজারে
none: what is the capital of france
none: write me a python program
`.trim().split("\n").map((l) => [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 2)]);
for (const [want, q] of unseen) {
  const got = nila.find(q).entry?.id ?? "none";
  if (got !== want) problems.push(`"${q}" should be ${want}, got ${got}`);
}

// "And how much?" follows the service just talked about.
const pos = nila.reply("POS লাগবে", "bn");
if (pos.about !== "pos" || !nila.reply("কত টাকা?", "bn", pos).title?.includes("POS")) problems.push("Price does not follow the last service");
if (!nila.reply("how much?", "en", pos).links.some((l) => l.href.includes("text=POS"))) problems.push("WhatsApp message does not name the service");

if (!/Rana/.test(nila.reply("Rana", "en", nila.reply("what is your name", "en")).text!) || !/রানা/.test(nila.reply("আমার নাম রানা", "bn").text!)) problems.push("Does not take in the visitor's name");

if (process.argv.includes("--show")) for (const [, q] of unseen) { const a = nila.reply(q, "bn"); console.log(`\n> ${q}\n${[a.title, a.text, ...(a.items ?? []).map((i) => ` - ${i}`), a.note, a.ask && `[${a.ask.join(" | ")}]`, a.links.map((l) => l.label).join(", ")].filter(Boolean).join("\n")}`); }
console.log(problems.length ? problems.join("\n") : "All good.", `\n${asked} known, ${unseen.length} new questions, ${problems.length} problems`);
process.exit(problems.length ? 1 : 0);
