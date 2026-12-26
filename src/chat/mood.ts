/**
 * Reads how a message is meant. Comparing words alone would take "I did not like it" for "I like it".
 * The text has been through normalize() in engine.ts, so ভালো is ভাল, য় is য, "bhalo" is "valo" and "good" is "gud".
 */
const QUESTION = /(^| )(কি|কেন|কোন|কিভাবে|কেমন|কত|হলে|লাগলে|যদি|ki|keno|kon|kivabe|hole|lagle|jodi|what|how|why|which|if|should|can)( |$)/;
const HEALTH = /(^| )(মন|সরির|mon|sorir) (\S+ )?(ভাল|খারাপ|valo|karap)/;
const ME = /(^| )(আমি|আমার|ami|amar|i)( |$)/;

const DISLIKE = [
    /(^| )(ভাল|পছন্দ|সুন্দর|খুসি|সন্তুস্ট|মনমত|মনের মত|মন মত) ((লাগ|হয|হই|হচ্|কর)\S*? ?(না|নাই|নি|নেই)|না|নয)( |$)/,
    /(^| )(valo|balo|pocondo|posondo|sundor|kusi|monmoto|moner moto) ((lag|hoy|hoi|hoc|hos|kor)\S*? ?(na|nai|ni|nei)|na|noy)( |$)/,
    /(^| )(not|dont|didnt|doesnt|isnt|never|wasnt) (realy |so |very |that |much )?(like|love|gud|hapy|satisfied|impresed|nice)( |$)|(^| )(i hate|dislike|disapointed)/,
];
const BAD = '(খারাপ|বাজে|ফালতু|জঘন্য|karap|baje|faltu|bad|worst|terible|poor|awful)';
const OURS = '(কাজ|সার্ভিস|সেবা|ব্যবহার|ডিজাইন|কোম্পানি|অভিজ্ঞতা|kaj|service|servis|design|company|bebohar|experience|work)';
const COMPLAINT = new RegExp(`(^| )${OURS}\\S* (\\S+ )?${BAD}( |$)|(^| )${BAD} ${OURS}`);
const NO_REPLY = /(^| )(কেউ|কেও) .*(রিপ্লাই|উত্তর|ফোন|কল|মেসেজ|সাডা).*(না|নাই|নি)$|(^| )(keu|nobody|no one) .*(repl|answer|respon|fon|pick|call)/;
const WRONG = /কিছুই? (\S+ )?(জান|পার|বুঝ|বোঝ)\S* না( |$)|(উত্তর|তথ্য)\S* (\S+ )?(ভুল|ঠিক না|ঠিক হযনি)|ভুল (উত্তর|তথ্য|বল)|(এটা|সেটা|এইটা) (\S+ )?(চাইনি|চাই নাই|বলিনি|বলি নাই)|(^| )ki[cs]ui? (\S+ )?(jan|par|buj)\S* na( |$)|(vul|wrong) (utor|answer|bol)|not what i (ask|mean|want)/;
const NAMES = /(^| )(তুমি|তুই|আপনি|tumi|tui|apni|you) .*(গাধা|বোকা|পাগল|ছাগল|বেকুব|মুর্খ|স্টুপিড|boka|gada|pagol|cagol|stupid|idiot|dumb|useles)/;
const ANNOYED = /বিরক্ত|(^| )রাগ (হ|লাগ|উঠ)|মেজাজ খারাপ|(^| )birokt|(^| )anoy|frustrat|(^| )angry( |$)|fed up/;
const PHONE = /(^|\D)(88)?01[3-9]\d{8}(\D|$)/;

/** The id of the answer that fits the mood, or null when it is an ordinary message. */
export function moodOf(text: string): string | null {
    if (PHONE.test(text.replace(/ /g, ''))) return 'talk-number';
    if (NO_REPLY.test(text)) return 'talk-no-reply';
    if (NAMES.test(text)) return 'talk-useless';
    if (QUESTION.test(text) || HEALTH.test(text)) return null;
    if (WRONG.test(text) && (!ME.test(text) || /চাইনি|চাই নাই|বলিনি|বলি নাই|not what i/.test(text))) return 'talk-useless';
    if (COMPLAINT.test(text)) return 'talk-complaint';
    if (ANNOYED.test(text)) return 'talk-annoyed';
    return text.split(' ').length <= 12 && DISLIKE.some((pattern) => pattern.test(text)) ? 'talk-dislike' : null;
}
