/**
 * Spots vulgar words. The lists are strict on purpose: telling a polite customer off is worse than missing an insult,
 * so words with an everyday meaning, or close to one, are left out ("চোদ্দ", "হারাম", "good", "ball", "as").
 */
const ENGLISH = /\b((mother ?)?f+(u+c*k+|c+k+|[*@#]+c?k+)(ed|er|ers|ing|in|s|u|off)?|f[ ._-]u[ ._-]c[ ._-]k|(bull ?)?sh[i*]+t+(ty|s)?|b[i*]+t+ch(es|y)?|ass|a+s+h+o+l+e+s?|bastards?|cunts?|sluts?|whores?|dick(head)?s?|pussy|boobs?|piss off|wtf|stfu|porn|sex)\b/i;

const BANGLISH = /\b((boka|ma+dar|mother|ma|ba+n|bai?n|bhen|ben|bahan) ?ch?[ou]d(a|e|er|ar)?|ch[ou]d(a|i|e|na|on|an|ani|ir|ar|te|bo|mu|is|en|achudi)|kh?anki(r|ra)?|magi(r|ra)?|h?arami(r|ra)?|haram(jada|jadi|khor)(r|ra)?|kutt?ar? ?ba?ch?cha(ra)?|kutta(r|ra)?|shuo?r(er)? ?ba?ch?cha|shuorer|shala(r|ra)?|sala(r|ra)?|ch?utiya(r)?|bh?oda(r)?|voda(r)?|putki(r)?|besh?ya|rendi|randi|jaura|luchch?a|lucca|ki bal|baler|bal ?(sal|chal|amar))\b|^\W*bal\W*$/i;

const BANGLA_WORDS = 'বাল শালা হারামি হারামজাদা হারামজাদি হারামখোর কুত্তা শুয়োর শুয়ার শুওর মাগি খানকি খাংকি বেশ্যা রেন্ডি ভোদা গুদ ধোন পুটকি হোগা শাউয়া লেওড়া চুতিয়া জাউরা জারজ লুচ্চা লুইচ্চা বালছাল ফাক ফাকিং বিচ সেক্স';

/** Letters that are often swapped count as the same. */
const plain = (text: string) => text.normalize('NFC').replace(/[\u09bc\u200c\u200d]/g, '').replace(/[\u09dc\u09dd\u09df]/g, (letter) => ({ '\u09dc': 'ড', '\u09dd': 'ঢ', '\u09df': 'য' })[letter]!)
    .replace(/[শষ]/g, 'স').replace(/ী/g, 'ি').replace(/ূ/g, 'ু').replace(/ণ/g, 'ন');

const BANGLA = new Set(plain(BANGLA_WORDS).split(' '));

/** "bn" or "en" for the language of the insult, or null when the message is fine. */
export function vulgar(text: string): "bn" | "en" | null {
    const inBangla = (plain(text).match(/[\p{L}\p{M}]+/gu) ?? [])
        .some((word) => /চ[োু]দ(?!্)/.test(word) || [word, word.replace(/(ের|র|রা|গুলা|গুলো)$/, '')].some((form) => BANGLA.has(form)));

    return inBangla || BANGLISH.test(text) ? 'bn' : ENGLISH.test(text) ? 'en' : null;
}
