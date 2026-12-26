/**
 * Writes a Bangla answer in English letters, for visitors who type Bangla that way ("Banglish").
 * Words borrowed from English get their English spelling, the rest is written the way people type it.
 */

// Borrowed words. Endings are written apart, as people do: "প্রজেক্টের" is "project er".
const BORROWED = pairs(`
অফিস=office প্রজেক্ট=project প্রোজেক্ট=project ডিজাইন=design ডিজাইনার=designer ইন্টেরিয়র=interior সেবাদাতা=service provider টিম=team কল=call বাজেট=budget ম্যাটেরিয়াল=material লেআউট=layout
হোয়াটসঅ্যাপ=WhatsApp কনসালটেশন=consultation থ্রিডি=3D টুডি=2D অ্যাপার্টমেন্ট=apartment মাস=mash কিচেন=kitchen পেমেন্ট=payment ফোন=phone ফ্রি=free টাইলস=tiles ওয়েবসাইট=website ফিনিশ=finish বেডরুম=bedroom
নম্বর=number নাম্বার=number টেবিল=table ইমেইল=email বোর্ড=board ওয়াটারপ্রুফিং=waterproofing বাথরুম=bathroom ইঞ্চি=inch কুকি=cookie চ্যাট=chat চেয়ার=chair ব্র্যান্ড=brand টাওয়ার=tower প্ল্যান=plan ড্যাম্প=damp সিলিং=ceiling
সোফা=sofa মুড=mood ভিজ্যুয়ালাইজেশন=visualization ফি=fee আউটডোর=outdoor ডাইনিং=dining ওয়ার্ডরোব=wardrobe রেস্টুরেন্ট=restaurant ক্যাফে=cafe শোরুম=showroom ড্রয়িং=drawing ড্রয়িংরুম=drawing room ক্যাবিনেট=cabinet ফ্ল্যাট=flat ওপেন=open
ফিটনেস=fitness সেন্টার=center ম্যানেজিং=managing ডিরেক্টর=director ক্লায়েন্ট=client পেইন্ট=paint ওয়ার্ম=warm কাউন্টার=counter প্লাগ=plug পয়েন্ট=point লাইন=line প্রোগ্রাম=program আইডিয়া=idea মেসেজ=message
রোড=road হাউজিং=housing কমপ্লেক্স=complex রেন্ডার=render রেন্ডারিং=rendering ওয়ারেন্টি=warranty গ্যারান্টি=guarantee ইনস্টলেশন=installation রেনোভেশন=renovation রিমডেলিং=remodeling ল্যান্ডস্কেপ=landscape রুম=room স্টাইলিশ=stylish স্টাইল=style স্টোরেজ=storage মিটিং=meeting
স্পেস=space প্ল্যানিং=planning লাইটিং=lighting লাইট=light মার্কেট=market ডেপুটি=deputy ম্যানেজার=manager আর্কিটেক্ট=architect ইঞ্জিনিয়ার=engineer ইনচার্জ=in-charge সাইট=site লাক্সারি=luxury বেইজ=beige এসি=AC পাইপ=pipe এগজস্ট=exhaust ফ্যান=fan প্লাইউড=plywood
টিভি=TV টব=tob প্ল্যান্ট=plant ফর্ম=form গুগল=Google ম্যাপ=map ফেসবুক=Facebook ইনস্টাগ্রাম=Instagram ইউটিউব=YouTube এক্স=X লিংকডইন=LinkedIn বিকাশ=bKash ব্যাংক=bank কার্ড=card ইএমআই=EMI অফার=offer হোম=home রেট=rate কর্নার=corner
লিভিং=living ফ্যামিলি=family করপোরেট=corporate কেবিন=cabin ক্লিনিক=clinic হাসপাতাল=hospital মেডিকেল=medical ফ্লোর=floor বিলিয়ার্ড=billiard জিম=gym বিল=bill ব্রাউজার=browser কোর্স=course হোয়াইট=white অফ=off টেক্সচার=texture সেজ=sage ম্যাট=matte
ইমালশন=emulsion প্লাস্টিক=plastic নিউট্রাল=neutral সুইচ=switch ফলস=false বিম=beam পিভিসি=PVC জিপসাম=gypsum মার্বেল=marble সিংক=sink ফ্রিজ=fridge হুড=hood গ্রানাইট=granite কোয়ার্টজ=quartz স্ক্রু=screw এমডিএফ=MDF মেলামাইন=melamine
হ্যাঙ্গার=hanger স্লাইডিং=sliding ড্রয়ার=drawer বেঞ্চ=bench টুল=tool টেপ=tape শেপ=shape কভার=cover কুইন=queen কিং=king থিম=theme প্লাস্টার=plaster রেলিং=railing স্নেক=snake মানিপ্ল্যান্ট=money plant জেডজেড=ZZ ডেস্ক=desk ইন্টারনেট=internet
স্পটলাইট=spotlight ক্যাশ=cash মডার্ন=modern মিনিমাল=minimal ক্লাসিক=classic ওভেন=oven ইলেকট্রিশিয়ান=electrician ল্যাম্প=lamp অ্যাসিড=acid ওয়ালপেপার=wallpaper ওয়াল=wall প্রিমিয়াম=premium ব্রিফ=brief প্যাটিও=patio পারগোলা=pergola ওয়াটার=water
ভিডিও=video শেয়ার=share ট্র্যাকিং=tracking ব্রাউজিং=browsing ট্রাফিক=traffic সেটিংস=settings পোর্টফোলিও=portfolio বুকিং=booking বুক=book প্রাইভেট=private গার্ডেন=garden রুফটপ=rooftop অটোমেটিক=automatic কম্পিউটার=computer মিউজিক=music ডিভাইস=device স্কোর=score
ডাক্তার=doctor টেকনিক্যাল=technical লিমিটেড=Limited গ্রুপ=group মডুলার=modular লিফট=lift সার্ভিস=service ফাইল=file ছাদবাগান=chad bagan বর্গফুট=sq ft ফুট=foot মিটার=meter মিনিট=minute ওভারকাস্ট=Overcast বাংলাদেশ=Bangladesh বগুড়া=Bogura ঢাকা=Dhaka
জানুয়ারি=January ফেব্রুয়ারি=February মার্চ=March এপ্রিল=April জুন=June জুলাই=July আগস্ট=August সেপ্টেম্বর=September অক্টোবর=October নভেম্বর=November ডিসেম্বর=December আকরাম=Akram প্রেসিডেন্ট=president
সফটওয়্যার=software ওয়েব=web অ্যাপ=app অ্যাপ্লিকেশন=application বিজনেস=business স্টক=stock ইনভয়েস=invoice রিপোর্ট=report ডোমেইন=domain হোস্টিং=hosting লগইন=login আপডেট=update ব্যাকআপ=backup ক্লিক=click লাইভ=live লিংক=link ডেটা=data স্টাফ=staff সাপ্লায়ার=supplier কিওয়ার্ড=keyword রিসার্চ=research সার্চ=search লোকাল=local
অ্যাডমিন=admin পোর্টাল=portal ড্যাশবোর্ড=dashboard কোম্পানি=company স্টোর=store ডেলিভারি=delivery ডেলিভারিসহ=delivery soho অনলাইন=online বারকোড=barcode রিসিট=receipt প্রিন্টার=printer অ্যান্ড্রয়েড=Android আইফোন=iPhone মেসেঞ্জার=Messenger বাংলিশ=Banglish ফলোআপ=follow-up রিমাইন্ডার=reminder এজেন্ট=agent অটোমেশন=automation
শিফট=shift ক্যাশিয়ার=cashier টেমপ্লেট=template এক্সেল=Excel শিট=sheet সেটআপ=setup নগদ=Nagad ভার্চুয়াল=virtual সহকারী=assistant কোটেশন=quotation নীলা=Nila প্রোফাইল=profile অর্ডার=order ফ্যাক্টরি=factory স্টুডিও=studio মোবাইল=mobile বাটন=button ডার্ক=dark মোড=mode স্ক্রিন=screen ভাইরাস=virus স্কুল=school ব্লগ=blog লোগো=logo ডিসকাউন্ট=discount পাসওয়ার্ড=password কাস্টমার=customer রেডিমেড=readymade শপ=shop বিজনেস=business স্লো=slow ব্রাউজার=browser গ্রুপ=group ম্যাপ=map
`);

// Bangla words whose usual spelling does not follow from the letters.
const USUAL = pairs(`
কত=koto যত=joto তত=toto এত=eto মত=moto মতো=moto কোনো=kono ছোট=choto বড়=boro ছিল=chilo আনল=anlo হলো=holo হল=holo লাগল=laglo বলল=bollo রইল=roilo ঢাকা=dhaka
করব=korbo রাখব=rakhbo দেব=debo বলব=bolbo আসব=asbo যাব=jabo জানাব=janabo দেখব=dekhbo পারব=parbo থাকব=thakbo নেব=nebo হব=hobo লাগব=lagbo লিখব=likhbo 
সপ্তাহ=soptaho সামনে=samne একসঙ্গে=eksonge সময়মতো=somoymoto সময়সীমা=somoysima সবাই=sobai সবাইকে=sobaike সবচেয়ে=sobcheye সন্ধ্যা=sondha সমস্যা=somossa সম্ভব=sombhob সাধারণত=sadharonoto স্বাগত=sagotom স্বাভাবিক=sabhabik স্বচ্ছতা=socchota স্বাস্থ্যসেবা=sastho seba
শুভকামনা=shubhokamona ধন্যবাদ=dhonnobad দুঃখিত=dukkhito হ্যাঁ=ha হ্যালো=hello ঈদ=Eid প্রায়=prai দ্রুত=druto উন্নত=unnoto অথবা=othoba বদলে=bodole এল=L যতটুকু=jototuku কতবার=kotobar তিনটাই=tintai চারপাশে=charpashe একটিই=ektii সবার=sobar
প্রয়োজন=proyojon প্রয়োজনে=proyojone পরিবর্তন=poriborton অভিজ্ঞতা=obhiggota অভিজ্ঞতার=obhiggotar অনুযায়ী=onujayi ব্যবহার=bebohar ব্যবহারের=beboharer ব্যবস্থা=bebostha ব্যবস্থাপনা=bebosthapona ব্যবসার=bebsar ব্যক্তিগত=bektigoto ব্যাপারে=bepare
ওয়ালাইকুম=walaikum জিজ্ঞেস=jiggesh জিজ্ঞাসা=jiggasa নিশ্চয়তা=nischoyota অবশ্যই=obosshoi দায়িত্ব=dayitto বিশ্বাস=bisshas
আমাদের=amader হবে=hobe হয়=hoy নয়=noy বা=ba এ=e ও=o না=na নেই=nei নাই=nai কি=ki কী=ki কীভাবে=kivabe কিভাবে=kivabe ভালো=bhalo ভালোবাসার=bhalobashar একটু=ektu একটা=ekta একটি=ekti এক=ek এখন=ekhon এখনই=ekhoni এখানে=ekhane একই=eki একদম=ekdom একবার=ekbar
কেমন=kemon কেমনটা=kemonta কেন=keno যেন=jeno যেমন=jemon এমন=emon যেকোনো=jekono কারও=karo আরও=aro কেউ=keu টাকা=taka জায়গা=jayga বৃহস্পতিবার=brihospotibar বৃষ্টি=brishti মো=Md নং=no শনিবার=shonibar শুক্রবার=shukrobar
`);

const ENDINGS = tidyKeys({ 'গুলোর': 'gulor', 'গুলোতে': 'gulote', 'গুলোও': 'gulo o', 'গুলো': 'gulo', 'গুলি': 'guli', 'টাকে': 'take', 'টিকে': 'tike', 'টার': 'tar', 'টির': 'tir', 'টাও': 'tao', 'টা': 'ta', 'টি': 'ti', 'দের': 'der', 'সহ': 'shoho', 'েরটা': 'er ta', 'েরও': 'ero', 'ের': 'er', 'েই': 'ei', 'েও': 'eo', 'ে': 'e', 'কে': 'ke', 'রা': 'ra', 'তে': 'te', 'র': 'r', 'য়ের': 'er', 'য়ে': 'e', 'য়': 'y', 'ও': 'o', 'ই': 'i' });
const LONGEST_FIRST = Object.keys(ENDINGS).sort((a, b) => b.length - a.length);

const CONSONANTS = tidyKeys({ ক: 'k', খ: 'kh', গ: 'g', ঘ: 'gh', ঙ: 'ng', চ: 'ch', ছ: 'ch', জ: 'j', ঝ: 'jh', ঞ: 'n', ট: 't', ঠ: 'th', ড: 'd', ঢ: 'dh', ণ: 'n', ত: 't', থ: 'th', দ: 'd', ধ: 'dh', ন: 'n', প: 'p', ফ: 'f', ব: 'b', ভ: 'bh', ম: 'm', য: 'j', র: 'r', ল: 'l', শ: 'sh', ষ: 'sh', স: 's', হ: 'h', 'ড়': 'r', 'ঢ়': 'r', 'য়': 'y', ৎ: 't' });
const VOWELS: Record<string, string> = { অ: 'o', আ: 'a', ই: 'i', ঈ: 'i', উ: 'u', ঊ: 'u', ঋ: 'ri', এ: 'e', ঐ: 'oi', ও: 'o', ঔ: 'ou' };
const SIGNS: Record<string, string> = { 'া': 'a', 'ি': 'i', 'ী': 'i', 'ু': 'u', 'ূ': 'u', 'ৃ': 'ri', 'ে': 'e', 'ৈ': 'oi', 'ো': 'o', 'ৌ': 'ou' };

function pairs(text: string) {
    const map = new Map<string, string>();
    let last = "";
    for (const part of text.trim().split(/\s+/)) {
        // An English spelling of two words, such as "sq ft".
        if (!part.includes('=')) map.set(last, `${map.get(last)} ${part}`);
        else map.set(last = tidy(part.slice(0, part.indexOf('='))), part.slice(part.indexOf('=') + 1));
    }
    return map;
}

function tidyKeys(list: Record<string, string>) {
    return Object.fromEntries(Object.entries(list).map(([key, value]) => [tidy(key), value]));
}

/** One way of storing the letters that have two. */
export function tidy(text: string) {
    return text.normalize('NFC').replace(/\u09a1\u09bc/g, '\u09dc').replace(/\u09a2\u09bc/g, '\u09dd').replace(/\u09af\u09bc/g, '\u09df').replace(/[\u200c\u200d]/g, '');
}

function spell(word: string) {
    word = word.replace(/ও\u09df/g, 'W').replace(/ক্ষ/g, 'ক্খ').replace(/জ্ঞ/g, 'গ্গ').replace(/^অ্যা/, 'আ').replace(/[ঁঃ]/g, '');
    // Each sound: its letters, whether they are joined, and the vowel after them (null when none is written).
    const sounds: { text: string; last: string; vowel: string | null; joined: boolean; cluster: boolean | string | null }[] = [];
    for (let i = 0; i < word.length; i++) {
        const letter = word[i];
        const consonant = letter === 'W' ? 'w' : CONSONANTS[letter];
        if (consonant) {
            const before = sounds.at(-1);
            if (before?.joined) {
                // "জন্য" sounds like "jonno", "বিশ্ব" like "bissho".
                const soft = (letter === 'য' || letter === 'ব') && before.last !== 'r';
                const start = sounds.length === 1;
                before.text += soft ? (before.cluster ? '' : start ? (letter === 'য' ? 'y' : '') : before.last) : consonant;
                before.joined = false;
                before.cluster = true;
            } else sounds.push({ text: consonant, last: consonant, vowel: letter === 'ৎ' ? '' : null, joined: false, cluster: word[i - 1] === 'ৎ' });
        } else if (letter === '্' && sounds.length) sounds.at(-1)!.joined = true;
        else if (SIGNS[letter] && sounds.length) sounds.at(-1)!.vowel = SIGNS[letter];
        else if (VOWELS[letter]) sounds.push({ text: '', last: '', vowel: VOWELS[letter], joined: false, cluster: false });
        else if (letter === 'ং') sounds.push({ text: 'ng', last: 'ng', vowel: '', joined: false, cluster: false });
        else sounds.push({ text: letter, last: letter, vowel: '', joined: false, cluster: false });
    }
    let quiet = false;
    return sounds.map((sound, i) => {
        if (sound.vowel !== null) {
            quiet = false;
            return sound.text + sound.vowel;
        }
        // The unwritten "o" is silent at the end of a word, and between two sounded parts: "করবেন" is "korben".
        const next = sounds[i + 1];
        const last = !next;
        const silent = i > 0 && !quiet && !sound.cluster && (last ? (sound.text !== 'y' || sounds[i - 1].vowel !== 'i') && sound.text !== 'h' || sounds[i - 1].vowel === 'a' : next.vowel && next.text && !next.cluster);
        quiet = Boolean(silent);
        return sound.text + (silent ? '' : 'o');
    }).join('').replace(/(k|g|c|t|d|b|j)h\1h/g, '$1$1h');
}

// The unwritten "o" before these endings is heard: "ধরনের" is "dhoroner", but "করবে" is "korbe".
const KEPT: [RegExp, string][] = [[/ের$/, 'er'], [/কে$/, 'ke'], [/(?<=[^বছলত])ে$/, 'e'], [/তা$/, 'ota'], [/তার$/, 'otar'], [/ভাবে$/, 'bhabe'], [/টা$/, 'ta']];

function write(word: string): string {
    if (USUAL.has(word)) return USUAL.get(word)!;
    if (BORROWED.has(word)) return BORROWED.get(word)!;
    for (const ending of LONGEST_FIRST) {
        const stem = word.endsWith(ending) && BORROWED.get(word.slice(0, -ending.length));
        if (stem) return `${stem} ${ending === 'য়' ? 'te' : ENDINGS[ending] === 'r' ? 'er' : ENDINGS[ending]}`;
    }
    for (const [ending, latin] of KEPT) {
        const stem = word.replace(ending, '');
        // Only where a word of at least two letters without a vowel sign at its end is left.
        if (stem !== word && /[^\u0985-\u0994].*[\u0995-\u09b9\u09dc-\u09df]$/.test(stem)) {
            const start = write(stem);
            return (/^[eo]/.test(latin) ? start.replace(/o$/, '') : start) + latin;
        }
    }
    return spell(word);
}

/** Names and places come with their English spelling from the website: [bangla, english] pairs, longest first. */
export function banglish(text: string, names: [string, string][] = []) {
    text = tidy(text);
    // "বগুড়ার" is "Bogura er": an ending after a name is written apart.
    for (const [bangla, english] of names) text = text.replace(new RegExp(`(?<![\\u0980-\\u09ff])${bangla.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([\\u0980-\\u09ff]*)`, 'g'), (all: string, ending: string) => (!ending ? english : ENDINGS[ending] ? `${english} ${ENDINGS[ending] === 'r' ? 'er' : ENDINGS[ending]}` : all));
    return text
        .replace(/[০-৯]/g, (digit) => String('০১২৩৪৫৬৭৮৯'.indexOf(digit)))
        .replace(/।/g, '.')
        .replace(/[\u0980-\u09ff]+/g, write)
        // Sentences start with a capital letter.
        .replace(/(^|[.!?]\s+|\n)([a-z])/g, (all, before, letter) => before + letter.toUpperCase());
}
