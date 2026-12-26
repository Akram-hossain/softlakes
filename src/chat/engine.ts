/**
 * The chat assistant. It runs in the visitor's browser and sends nothing anywhere.
 * It finds the known question closest to what was typed, then answers from the website's own text.
 *
 * A question is [id, keywords, phrases, answer]. Phrases are separated by "|".
 * Keywords are words that point to this answer even inside a long message.
 */
import { copy, type Lang, type ServiceId } from "@/content";
import { projects } from "@/content/projects";
import { paths, phoneHref, site } from "@/lib/site";
import { banglish, tidy } from "./banglish";
import { vulgar } from "./manners";
import { moodOf } from "./mood";
import { starters, talk } from "./talk";
import { SERVICE_WORDS, topics } from "./topics";
import type { Answer, Facts, Pick, Reply } from "./types";

type Known = { id: string; answer: (typeof talk)[number][3]; keys: string[][]; phrases: string[] };
type Row = { entry: Known; phrase: string; list: string[]; total: number };
type Ranked = { entry: Known; score: number; phrase: string };

const BANGLA = /[\u0980-\u09ff]/;

/** Spelling varies a lot in Bangla and Banglish, so look-alike letters count as the same. */
function normalize(text: string) {
    return String(text)
        .normalize('NFC')
        .toLowerCase()
        .replace(/[০-৯]/g, (digit) => String('০১২৩৪৫৬৭৮৯'.indexOf(digit)))
        .replace(/[\u200c\u200d'’`]/g, '')
        .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ')
        .trim()
        .replace(/[\u09bc\u0981]/g, '')
        .replace(/[\u09dc\u09dd\u09df]/g, (letter) => ({ '\u09dc': 'ড', '\u09dd': 'ঢ', '\u09df': 'য' })[letter]!)
        .replace(/ী/g, 'ি').replace(/ূ/g, 'ু').replace(/ণ/g, 'ন').replace(/[শষ]/g, 'স').replace(/ৎ/g, 'ত').replace(/ো(?= |$)/g, '')
        .replace(/bh/g, 'v').replace(/ph/g, 'f').replace(/([kgcstd])h/g, '$1').replace(/z/g, 'j').replace(/ee/g, 'i').replace(/oo/g, 'u')
        .replace(/([a-z])\1+/g, '$1');
}

const ENDINGS = ['গুলোর', 'গুলির', 'গুলো', 'গুলি', 'গুলা', 'গুল', 'দের', 'যের', 'টার', 'টির', 'টা', 'টি', 'কে', 'তে', 'ের', 'র', 'ে', 'য', 'ই', 'ও'];

function stem(word: string) {
    if (BANGLA.test(word)) {
        const ending = ENDINGS.find((end) => word.endsWith(end) && word.length - end.length >= 3);
        return ending ? word.slice(0, -ending.length) : word;
    }
    return word.length > 4 ? word.replace(/(ing|es|ed|s)$/, '') : word;
}

const words = (text: string) => normalize(text).split(' ').filter(Boolean).map(stem);

// Words that say little about the subject.
const FILLER = new Set(words('হাই হ্যালো আচ্ছা ওকে আজ আজকে ঠিকমতো ভাই ভাইয়া আপু স্যার ম্যাডাম প্লিজ একটু আমি আমার আমাকে আপনি আপনার আপনারা আপনাদের তুমি তোমার তোমরা তোমাদের জি তো কি কী যে এই সেই একটা একটি টা করে করেন করো করিস করবেন করতে করা চাই চাচ্ছি জানতে বলুন বলেন হবে আছে সম্পর্কে নিয়ে জন্য এর hi hey hello ok okay today accha aj ajke vai bhai bro sir madam apu please plz pls ektu ami amar amake apni apnar apnara apnader tumi tomar tomra to ki je ei ekta kore koren koro koros korbo korben korte kora hoy chai jante bolun bolen hobe ache ase niye jonno er the a an is are am was be do does did you your u ur i me my we our us it of for to in on at and or can could would will about tell want know have has with there any some'));

function likeness(a: string, b: string) {
    if (a === b) return 1;
    // "koro" (do) is not a misspelled "khoroch" (cost).
    if (FILLER.has(a) || FILLER.has(b)) return 0;
    const [short, long] = a.length < b.length ? [a, b] : [b, a];
    if (short.length < 4) return 0;
    if (long.startsWith(short) && short.length / long.length >= 0.6) return 0.8;
    if (short.length < 5 || long.length - short.length > 1) return 0;
    // One wrong, missing or extra letter.
    let i = 0;
    while (i < short.length && short[i] === long[i]) i++;
    const rest = short.length === long.length ? short.slice(i + 1) === long.slice(i + 1) : short.slice(i) === long.slice(i + 1);
    return rest ? 0.75 : 0;
}

// Bangla words typed in English letters.
const BANGLISH = new Set('ki kivabe kibhabe kemne kemon koto kotha kothay koi kothai keno kobe kokhon kon konta ache achen acho ase asen apni apnar apnara apnader tumi tomar tomra ami amar amake amader koren korte kore korbo korben kora korle korechen korsen lagbe lage hobe hoy hoi jabe jay jai chai den deben diben dite nibo nite niben vai bhai apu valo bhalo dam taka khoroch kharoch basa basha bari ghor kaj na nai nei jante bolen bolun dekhan dekhte dekhi thik accha acha dhonnobad kichu kisu sathe diye theke moddhe ke ta er o te r jonno gula gulo salam assalamualaikum obostha khobor din'.split(' '));

// Subjects that come up inside other questions: "how long does a website take" is about time, not websites.
const BROAD: Record<string, number> = { website: 0.12, webapp: 0.1, pos: 0.12, software: 0.13, seo: 0.1, ai: 0.12, services: 0.13, work: 0.11, about: 0.1, mobile: 0.08, contact: 0.05 };

/** The price of potatoes is not our price. */
const OTHER_GOODS = /আলু|পেঁয়াজ|চাল(ের)? দাম|ডিম|মাছ|মাংস|সোনা|স্বর্ণ|ডলার|তেল|জমি|গাড়ি|\b(alu|peyaj|sona|gold|dollar|tel|chal|dim|mach|jomi|gari|potato|rice|onion|car|bitcoin|iphone \d+)\b/i;

const CRISIS = /আত্মহত্যা|মরে যেতে|মরতে চাই|বাঁচতে (চাই না|ইচ্ছ)|suicide|kill myself|want to die|end my life|morte chai|more jete chai|bachte chai na/i;

const facts = (lang: Lang): Facts => ({ ...copy[lang], lang, projects: projects.map((p) => ({ ...p, t: p[lang] })) });

export function createAssistant() {
    const content = { bn: facts("bn"), en: facts("en") };
    const entries: Known[] = [...talk, ...topics].map(([id, keys, phrases, answer]) => ({
        id,
        answer,
        keys: keys ? keys.split('|').map(words) : [],
        phrases: phrases.split('|').map((phrase) => phrase.trim()).filter(Boolean),
    }));

    const exact = new Map<string, Known>();
    const index: Row[] = [];
    const seenIn = new Map<string, number>();
    for (const entry of entries) {
        for (const phrase of entry.phrases) {
            const text = normalize(phrase);
            if (!exact.has(text)) exact.set(text, entry);
            const list = [...new Set(words(phrase))];
            index.push({ entry, phrase, list, total: 0 });
            list.forEach((word) => seenIn.set(word, (seenIn.get(word) ?? 0) + 1));
        }
    }
    // Words that only appear in the questions typed in Banglish give the language away as well.
    const latin = (text: string): string[] => String(text).toLowerCase().match(/[a-z]+/g) ?? [];
    const isBanglish = (phrase: string) => latin(phrase).some((word) => BANGLISH.has(word));
    const typed = index.map((row) => row.phrase).filter((phrase) => !BANGLA.test(phrase));
    const english = new Set(latin(JSON.stringify(content.en) + typed.filter((phrase) => !isBanglish(phrase)).join(' ')));
    const banglishWords = new Set([...BANGLISH, ...typed.filter(isBanglish).flatMap(latin).filter((word) => !english.has(word))]);
    const names: [string, string][] = [[site.address.bn, site.address.en], ...content.bn.projects.map((p, i): [string, string] => [p.t.title, content.en.projects[i].t.title])].map(([bangla, english]) => [tidy(bangla), english]);

    /** "bn", "en", or "banglish" for Bangla in English letters. The answer is written the same way. */
    function languageOf(text: string, fallback: Lang = 'en'): Lang | 'banglish' {
        if (BANGLA.test(text)) return 'bn';
        const found = latin(text);
        if (!found.length) return fallback;
        return found.some((word) => banglishWords.has(word)) ? 'banglish' : 'en';
    }

    const weight = (word: string) => (FILLER.has(word) ? 0.15 : 1) * (seenIn.has(word) ? Math.log(1 + index.length / seenIn.get(word)!) : 4);
    index.forEach((row) => (row.total = row.list.reduce((sum, word) => sum + weight(word), 0)));

    /** Every known question with how well it fits, best first. */
    function rank(question: string) {
        const asked = [...new Set(words(question))];
        const total = asked.reduce((sum, word) => sum + weight(word), 0);
        const best = new Map<Known, Ranked>();
        const offer = (entry: Known, score: number, phrase: string) => {
            if (score > (best.get(entry)?.score ?? 0)) best.set(entry, { entry, score, phrase });
        };
        for (const { entry, phrase, list, total: size } of index) {
            let shared = 0;
            for (const word of asked) {
                let top = 0;
                for (const known of list) top = Math.max(top, likeness(word, known) * weight(known));
                shared += top;
            }
            offer(entry, (2 * shared) / (total + size), phrase);
        }
        // A message mostly about something else, such as the price of potatoes, is not about us.
        // Numbers appear in our texts too, but say nothing about the subject.
        const strange = asked.filter((word) => !FILLER.has(word) && (!seenIn.has(word) || /^\d+$/.test(word))).length;
        for (const entry of strange > 3 && strange > asked.length / 2 ? [] : entries) {
            const hits = entry.keys.filter((key) => key.every((part) => asked.some((word) => likeness(word, part) >= 0.8)));
            if (hits.length) {
                // Rare words say more about the subject than common ones.
                const strength = Math.max(...hits.map((key) => key.reduce((sum, part) => sum + weight(part), 0)));
                const found = best.get(entry);
                offer(entry, Math.max(0.42 - (BROAD[entry.id] ?? 0) + 0.03 * strength + 0.02 * hits.length, (found?.score ?? 0) + 0.12), found?.phrase ?? entry.phrases[0]);
            }
        }
        return [...best.values()].sort((a, b) => b.score - a.score);
    }

    function find(question: string): { entry: Known | null; near: Ranked[] } {
        const same = exact.get(normalize(question));
        if (same) return { entry: same, near: [] };
        const mood = moodOf(normalize(question));
        if (mood) return { entry: entries.find((entry) => entry.id === mood)!, near: [] };
        // "Who is the president?" shares only "who" with "Who are you?", so small talk needs mostly known words.
        const asked = [...new Set(words(question))];
        const foreign = asked.filter((word) => !FILLER.has(word) && !seenIn.has(word)).length > asked.length / 2;
        const ours = !OTHER_GOODS.test(question) || SERVICE_WORDS.some(([, words]) => words.test(question));
        const ranked = rank(question).filter((row) => ours || row.entry.id !== 'price').filter((row) => !foreign || !row.entry.id.startsWith('talk'));
        return ranked[0]?.score >= 0.5 ? { entry: ranked[0].entry, near: [] } : { entry: null, near: ranked.filter((row) => row.score >= 0.4) };
    }

    /** The service a message names, so a price question can be answered for it. */
    const serviceIn = (text: string) => SERVICE_WORDS.find(([, words]) => words.test(text))?.[0];
    const WANTS = /চাই|লাগবে|দরকার|পারবেন|দিবেন|দেবেন|\b(need|want|can you|could you|chai|lagbe|dorkar|parben|diben|deben)\b/i;

    /** "My name is Rana", or just "Rana" right after she asked. */
    function nameIn(text: string, asked: boolean) {
        const said = text.trim().match(/^(?:আমার নাম|আমি হলাম|amar nam|my name is|my name's|i am called)\s+([\p{L}\p{M}. ]{2,30})$/iu)?.[1];
        const alone = asked && !find(text).entry && /^[\p{L}\p{M}. ]{2,24}$/u.test(text.trim()) && text.trim().split(/\s+/).length <= 3 ? text.trim() : undefined;
        return (said ?? alone)?.replace(/\s+(হলো|হল|holo)$/i, '').replace(/^[a-z]/, (letter) => letter.toUpperCase());
    }

    /** `last` is her previous reply, so "and how much?" is understood. */
    function reply(question: string, pageLanguage: Lang, last?: { about?: ServiceId; id?: string }): Reply {
        const language = languageOf(question, pageLanguage);
        const name = vulgar(question) ? undefined : nameIn(question, last?.id === 'talk-name');
        if (name) return { id: 'talk-nice-to-meet', about: last?.about, links: [], text: BANGLA.test(question) || (language !== 'en' ) || pageLanguage === 'bn' ? (BANGLA.test(question) || pageLanguage === 'bn' ? `${name}, পরিচিত হয়ে ভালো লাগল! বলুন, কী বানাতে চান?` : `${name}, porichito hoye bhalo laglo! Bolun, ki banate chan?`) : `Nice to meet you, ${name}! What would you like to build?` };
        if (language !== 'banglish') return answerIn(language, question, last?.about);
        const answer = answerIn('bn', question, last?.about);
        const latinText = <T extends string | undefined>(text: T) => (text ? banglish(text, names) : text) as T;
        // Suggested questions use the wording the assistant knows.
        const latinQuestion = (text: string) => exact.get(normalize(text))?.phrases.find((phrase) => !BANGLA.test(phrase) && languageOf(phrase) === 'banglish') ?? latinText(text);
        return {
            ...answer,
            title: latinText(answer.title),
            text: latinText(answer.text),
            note: latinText(answer.note),
            items: answer.items?.map(latinText),
            ask: answer.ask?.map(latinQuestion).map((text) => text[0].toUpperCase() + text.slice(1)),
            links: answer.links.map((link) => ({ ...link, label: latinText(link.label) })),
        };
    }

    function answerIn(language: Lang, question: string, last?: ServiceId): Reply {
        const pick: Pick = (bangla, english) => (language === 'bn' ? bangla : english);
        const named = serviceIn(question);

        if (CRISIS.test(question)) {
            return { text: pick('আপনার কথা শুনে সত্যিই চিন্তা হচ্ছে। দয়া করে এখনই কাছের কারও সঙ্গে কথা বলুন। জরুরি প্রয়োজনে ৯৯৯ নম্বরে কল করুন। আপনি একা নন।', 'I am really concerned to read that. Please talk to someone close to you right now. In an emergency in Bangladesh, call 999. You are not alone.'), links: [{ label: pick('৯৯৯ নম্বরে কল করুন', 'Call 999'), href: 'tel:999' }] };
        }
        const insult = vulgar(question);
        if (insult) {
            return { links: [], text: insult === 'bn'
                ? 'অনুগ্রহ করে সম্মান দিয়ে কথা বলুন। ভদ্রভাবে জিজ্ঞেস করলে খুশি হয়েই উত্তর দেব।'
                : 'Please speak with respect. Ask politely and I will gladly answer.' };
        }

        const { entry, near } = find(question);
        if (entry) {
            const answer = entry.answer(content[language], pick, language, named ?? last);
            if (answer.service && answer.text && WANTS.test(question) && !/^(হ্যাঁ|Yes|সত্যি|Nobody)/.test(answer.text)) answer.text = pick('জি, অবশ্যই পারব! ', 'Yes, we can do that! ') + answer.text;
            return { ...finish(answer, language, pick, answer.forward ? (last && !named ? `${content[language].services.find((s) => s.id === last)!.name}: ${question}` : question) : undefined, answer.service ?? named ?? last), id: entry.id };
        }

        const sameScript = near.filter((row) => languageOf(row.phrase, 'bn') === languageOf(question, 'bn') && !row.entry.id.startsWith('talk'));
        const close = sameScript.slice(0, 3).map((row) => row.phrase[0].toUpperCase() + row.phrase.slice(1));
        return finish({
            text: close.length
                ? pick('আপনি কি এগুলোর কোনোটা জানতে চাইছেন? না হলে প্রশ্নটা WhatsApp-এ পাঠিয়ে দিন, আমাদের টিম উত্তর দেবে।', 'Did you mean one of these? If not, send your question on WhatsApp and our team will answer.')
                : pick('এটা আমার ঠিক জানা নেই, আন্দাজে কিছু বলতে চাই না। নিচের WhatsApp বাটনে চাপ দিন, আপনার প্রশ্নটা ওখানে লেখাই থাকবে, টিমকে শুধু পাঠিয়ে দেবেন। আর এগুলো আমি এখনই বলতে পারি:', 'I don’t know that one, and I don’t want to guess. The WhatsApp button opens with your question already written, so the team can answer. I can help with these right now:'),
            ask: close.length ? close : starters(pick),
            contact: true,
        }, language, pick, question, last);
    }

    return { reply, find, entries, languageOf };
}

/** Turns an answer into what the chat window shows. */
function finish(answer: Answer, lang: Lang, pick: Pick, message: string | undefined, about: ServiceId | undefined): Reply {
    const { title, text, items, note } = answer;
    const root = lang === 'bn' ? '/bn' : '';
    const links = [...(answer.links ?? [])];
    if (answer.service) links.push({ label: pick('বিস্তারিত দেখুন', 'See the details'), href: `${root}${paths.services}#${answer.service}` });
    if (answer.page) links.push({ label: answer.page === 'work' ? pick('আমাদের কাজ', 'Our work') : answer.page === 'contact' ? pick('যোগাযোগের পাতা', 'Contact page') : pick('সব সেবা', 'All services'), href: root + paths[answer.page] });
    if (answer.contact) {
        links.push({ label: message ? pick('WhatsApp-এ পাঠান', 'Send on WhatsApp') : 'WhatsApp', href: `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}` });
        if (phoneHref) links.push({ label: pick('কল করুন', 'Call'), href: phoneHref });
    }
    return { title, text, items, note, ask: answer.start ? starters(pick) : answer.ask, links, about };
}
