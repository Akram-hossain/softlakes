import { site } from "@/lib/site";
import type { Lang } from "./types";

/**
 * Privacy, terms and refunds. Keep these true: if the site starts using analytics, a form that
 * sends to a server, or a paid AI chat, the privacy page has to change with it.
 */
export type PolicyKey = "privacy" | "terms" | "refunds";
export const policyKeys: PolicyKey[] = ["privacy", "terms", "refunds"];
export const policyPaths: Record<PolicyKey, string> = { privacy: "/privacy/", terms: "/terms/", refunds: "/refunds/" };

type Policy = { name: string; title: string; description: string; short: string; sections: [string, string[]][] };
type Policies = { label: string; updated: string; inShort: string; questions: string; ask: string; formNote: string; pages: Record<PolicyKey, Policy> };

export const policies: Record<Lang, Policies> = {
  en: {
    label: "Policies", updated: "Last updated 26 December 2026", inShort: "In short", questions: "Questions about this page?", ask: "Contact us", formNote: "We only use this to reply to you and plan your work.",
    pages: {
      privacy: {
        name: "Privacy policy", title: "Privacy policy", description: "What Softlakes does with your information: no tracking, no ads, and nothing sold to anyone.",
        short: "This website doesn’t track you or show ads. We only get your details when you send them to us, and we never sell them.",
        sections: [
          ["What this website collects", ["You don’t need an account, and we don’t use advertising or tracking cookies.", "The site runs on Vercel. Like any hosting company, it handles basic technical details, such as your IP address and browser type, to deliver the pages and keep them secure."]],
          ["When you fill in the contact form", ["The form doesn’t send anything to a server of ours. It writes your message and opens WhatsApp or your email app, and nothing reaches us until you press send there.", "What you send may include your name, phone number, company and details of the work. WhatsApp and your email provider also handle the message under their own privacy policies."]],
          ["When you chat with Nila", ["Nila is a virtual assistant that runs inside your browser. Your chat isn’t sent to us or to anyone else. It is cleared when you close the tab."]],
          ["How we use your details", ["We use them to reply to you, prepare a price, do the work and look after it later. We don’t sell them, and we don’t pass them to anyone except where it is needed for your work, such as registering your domain, or where the law requires it."]],
          ["If we work on your system", ["We may need logins or see your customers’ data while we work. We use that access only for your project. You can change the passwords or remove our access whenever you want."]],
          ["How long we keep things", ["We keep messages and project records for as long as we need them for your work, support and accounts."]],
          ["Your choices", [`You can ask what we hold about you, correct it, or ask us to delete it. Write to ${site.email}. If the law requires us to keep something, we will tell you.`]],
          ["Links to other websites", ["We link to our clients’ websites and to services such as WhatsApp. They have their own privacy policies."]],
          ["Changes", ["If this policy changes, we update this page and the date at the top."]],
        ],
      },
      terms: {
        name: "Terms and conditions", title: "Terms and conditions", description: "How working with Softlakes goes: written price first, clear changes, payment, ownership and care after launch.",
        short: "You get the scope, timeline and price in writing, and we start after you agree. What we build for you is yours once it is paid for.",
        sections: [
          ["About these terms", ["These terms apply when you use this website or hire Softlakes. If your written agreement with us says something different, the written agreement comes first."]],
          ["Price and starting work", ["Before any work begins, we write down what we will build, how long it will take and what it will cost. Work starts after you agree to it.", "Prices, timelines and advice given in a chat or call are only a guide until they are in writing."]],
          ["What we need from you", ["Please send the text, photos, logins and feedback we ask for on time. If they come late, the finish date may move.", "Make sure you have the right to use any text, photos or logos you give us."]],
          ["Changes along the way", ["You can see the work as it is built and tell us what to adjust. If you want something that wasn’t in the agreed scope, we tell you the extra cost and time first, and do it only if you agree."]],
          ["Payment", ["How much you pay, and when, is set out in your written agreement. If a payment is late, we may pause the work until it is settled."]],
          ["Who owns the work", ["Once the work is fully paid for, what we built for you belongs to you. Your domain is in your name and you hold the logins.", "Open-source code, fonts and other ready-made parts stay under their own licences."]],
          ["After launch", ["We test the work before handing it over, and look after it afterwards. Your written agreement says what that care includes, for how long, and what it costs."]],
          ["Other companies’ services", ["Domains, hosting, payment gateways, WhatsApp, Google and similar services belong to other companies. They set their own prices and rules, and we can’t control when they go down or change. For SEO, we can’t promise a particular position on Google."]],
          ["Work we don’t take", ["We don’t build anything illegal, fraudulent or harmful, or anything that copies someone else’s work without permission."]],
          ["Showing your project", ["We may show finished work on our website. If you would rather we didn’t, tell us and we will leave it out."]],
          ["Our responsibility", ["If something we built doesn’t work as agreed, tell us and we will fix it. As far as the law allows, our responsibility for a project is limited to the amount you paid us for it."]],
          ["If we disagree", ["We would like to settle it by talking first. These terms follow the laws of Bangladesh."]],
          ["Changes", ["We may update these terms. A project already agreed stays under the terms it started with."]],
        ],
      },
      refunds: {
        name: "Refund policy", title: "Refund and cancellation policy", description: "When you can cancel a project with Softlakes, what is refunded and how to ask.",
        short: "Cancel before we start and you get your money back, minus anything already bought for you. After that, you pay for the work that is done.",
        sections: [
          ["If you cancel before work starts", ["We return what you paid. If we have already bought something for you, such as a domain or hosting, its cost is taken off."]],
          ["If you cancel after work starts", ["We work out how much of the agreed work is done. You pay for that part, and we return anything you paid above it. You get the finished part."]],
          ["If we can’t deliver", ["If something isn’t as agreed, we fix it first. If we can’t deliver a part we agreed to, we return the money for that part."]],
          ["What can’t be refunded", ["Domains, hosting, licences, SMS packages and other things bought from other companies for you.", "Work you have already approved, and support for time that has passed."]],
          ["How to ask", [`Write to us on WhatsApp at ${site.phone} or email ${site.email} with your project name and the reason. We reply in writing with the amount and when you will get it.`, "We send the money back the way you paid it, whenever that is possible."]],
          ["Your written agreement", ["If your agreement has its own refund terms, those apply instead of this page."]],
        ],
      },
    },
  },
  bn: {
    label: "নিয়ম ও নীতি", updated: "সর্বশেষ আপডেট: ২৬ ডিসেম্বর ২০২৬", inShort: "এক কথায়", questions: "এই পাতা নিয়ে কোনো প্রশ্ন আছে?", ask: "আমাদের জানান", formNote: "আপনাকে উত্তর দেওয়া আর কাজের পরিকল্পনা করা ছাড়া এই তথ্য অন্য কিছুতে ব্যবহার করি না।",
    pages: {
      privacy: {
        name: "গোপনীয়তা নীতি", title: "গোপনীয়তা নীতি", description: "আপনার তথ্য নিয়ে Softlakes কী করে, কী করে না। আমরা আপনাকে ট্র্যাক করি না, আপনার তথ্য কারও কাছে বিক্রিও করি না।",
        short: "এই ওয়েবসাইট আপনাকে ট্র্যাক করে না, বিজ্ঞাপনও দেখায় না। আপনি নিজে পাঠালে তবেই আপনার তথ্য আমরা পাই, আর সেটা কখনো কারও কাছে বিক্রি করি না।",
        sections: [
          ["এই ওয়েবসাইট কী কী তথ্য নেয়", ["এখানে কোনো অ্যাকাউন্ট খুলতে হয় না। বিজ্ঞাপন বা ট্র্যাকিংয়ের কোনো কুকিও আমরা ব্যবহার করি না।", "ওয়েবসাইটটা চলে Vercel-এর সার্ভারে। পাতাগুলো আপনাকে দেখাতে আর নিরাপদ রাখতে তারা কিছু সাধারণ টেকনিক্যাল তথ্য ব্যবহার করে, যেমন আপনার আইপি অ্যাড্রেস আর ব্রাউজারের ধরন। সব হোস্টিং কোম্পানিই এটা করে।"]],
          ["যোগাযোগের ফর্ম পূরণ করলে", ["ফর্মটা আমাদের কোনো সার্ভারে কিছু পাঠায় না। এটা শুধু আপনার মেসেজটা লিখে WhatsApp বা ইমেইল অ্যাপ খুলে দেয়। ওখানে গিয়ে আপনি পাঠালে তবেই আমরা পাই।", "মেসেজে আপনার নাম, ফোন নম্বর, প্রতিষ্ঠানের নাম আর কাজের কথা থাকতে পারে। WhatsApp আর আপনার ইমেইল কোম্পানিও তাদের নিজেদের নিয়মে মেসেজটা রাখে।"]],
          ["নীলার সঙ্গে চ্যাট করলে", ["নীলা একটা ভার্চুয়াল সহকারী, চলে আপনার ব্রাউজারের ভেতরেই। চ্যাটের কথা আমাদের কাছে বা অন্য কারও কাছে যায় না। ট্যাবটা বন্ধ করলেই মুছে যায়।"]],
          ["আপনার তথ্য দিয়ে আমরা কী করি", ["আপনাকে উত্তর দিই, দাম জানাই, কাজটা করি আর পরে দেখাশোনা করি। আপনার তথ্য আমরা বিক্রি করি না। কাজের জন্য দরকার না হলে, যেমন আপনার নামে ডোমেইন কেনা, বা আইনে বাধ্য না হলে কাউকে দিইও না।"]],
          ["আপনার সিস্টেমে কাজ করার সময়", ["কাজ করতে গিয়ে আপনার লগইন লাগতে পারে, আপনার কাস্টমারদের তথ্যও চোখে পড়তে পারে। এগুলো আমরা শুধু আপনার কাজেই ব্যবহার করি। আপনি যখন খুশি পাসওয়ার্ড বদলে দিতে পারেন বা আমাদের অ্যাক্সেস বন্ধ করে দিতে পারেন।"]],
          ["কত দিন রাখি", ["আপনার কাজ, সাপোর্ট আর হিসাবের জন্য যত দিন দরকার, মেসেজ আর কাজের কাগজপত্র তত দিন রাখি।"]],
          ["আপনি যা চাইতে পারেন", [`আপনার কী তথ্য আমাদের কাছে আছে জানতে চাইতে পারেন, ভুল থাকলে ঠিক করাতে পারেন, মুছে দিতেও বলতে পারেন। শুধু ${site.email} ঠিকানায় একটা ইমেইল করুন। আইনের কারণে কিছু রেখে দিতে হলে সেটাও আপনাকে জানাব।`]],
          ["অন্য ওয়েবসাইটের লিংক", ["এখানে আমাদের ক্লায়েন্টদের ওয়েবসাইট আর WhatsApp-এর মতো সেবার লিংক আছে। ওগুলো চলে তাদের নিজেদের নিয়মে।"]],
          ["নিয়ম বদলালে", ["এই নীতিতে কিছু বদলালে এই পাতাতেই লিখে দেব, ওপরের তারিখটাও বদলে দেব।"]],
        ],
      },
      terms: {
        name: "শর্তাবলি", title: "কাজের শর্তাবলি", description: "Softlakes-এর সঙ্গে কাজ করলে কী কী নিয়ম থাকে: লিখিত দাম, কাজের মাঝে বদল, টাকা দেওয়া, মালিকানা আর পরের দেখাশোনা।",
        short: "কী কী হবে, কত দিন লাগবে আর কত খরচ, আগে সব লিখে দিই। আপনি রাজি হলে তবেই কাজ শুরু হয়। পুরো টাকা দেওয়া হয়ে গেলে যা বানালাম, সেটা আপনার।",
        sections: [
          ["এই শর্ত কার জন্য", ["এই ওয়েবসাইট ব্যবহার করলে বা আমাদের দিয়ে কাজ করালে এই শর্তগুলো চলবে। আপনার সঙ্গে আমাদের লিখিত চুক্তিতে অন্য কিছু লেখা থাকলে চুক্তির কথাটাই ধরা হবে।"]],
          ["দাম আর কাজ শুরু", ["কাজ শুরুর আগেই কী কী বানাব, কত দিন লাগবে আর কত খরচ পড়বে, লিখে দিই। আপনি রাজি হলে কাজ শুরু করি।", "চ্যাটে বা ফোনে যে দাম বা সময়ের কথা হয়, সেটা শুধু একটা ধারণা। লিখিত দেওয়ার পরই সেটা পাকা হয়।"]],
          ["আপনার কাছ থেকে যা লাগবে", ["লেখা, ছবি, লগইন বা মতামত চাইলে একটু সময়মতো দেবেন। দেরি হলে কাজ শেষ হতেও দেরি হতে পারে।", "যে লেখা, ছবি বা লোগো আমাদের দেবেন, সেগুলো ব্যবহারের অধিকার যেন আপনার থাকে।"]],
          ["মাঝপথে কিছু বদলাতে চাইলে", ["কাজ চলার সময়ই দেখতে পাবেন, কী ঠিক করতে হবে বলতেও পারবেন। তবে আগে যা ঠিক হয়েছিল তার বাইরে নতুন কিছু চাইলে বাড়তি খরচ আর সময় আগে জানাব। আপনি রাজি হলে তবেই করব।"]],
          ["টাকা দেওয়া", ["কখন কত টাকা দেবেন, সেটা লিখিত চুক্তিতে থাকে। টাকা দিতে দেরি হলে সেটা না পাওয়া পর্যন্ত কাজ থামিয়ে রাখতে পারি।"]],
          ["কাজের মালিক কে", ["পুরো টাকা দেওয়া হয়ে গেলে আপনার জন্য যা বানালাম, সেটার মালিক আপনি। ডোমেইন থাকবে আপনার নামে, লগইনও থাকবে আপনার কাছে।", "ওপেন সোর্স কোড, ফন্ট বা এমন রেডিমেড জিনিসগুলো চলবে সেগুলোর নিজেদের লাইসেন্সের নিয়মে।"]],
          ["চালু হওয়ার পর", ["বুঝিয়ে দেওয়ার আগে ভালো করে পরীক্ষা করি, পরে দেখাশোনাও করি। এই দেখাশোনায় কী কী থাকবে, কত দিন চলবে আর খরচ কত, লিখিত চুক্তিতে লেখা থাকে।"]],
          ["অন্য কোম্পানির সেবা", ["ডোমেইন, হোস্টিং, পেমেন্ট গেটওয়ে, WhatsApp, গুগল, এগুলো অন্য কোম্পানির সেবা। দাম আর নিয়ম তারাই ঠিক করে। তাদের সেবা বন্ধ থাকলে বা বদলে গেলে সেটা আমাদের হাতে থাকে না। SEO-র বেলায় গুগলে কত নম্বরে আসবেন, সেই কথাও আমরা দিতে পারি না।"]],
          ["যে কাজ আমরা করি না", ["বেআইনি, প্রতারণার বা কারও ক্ষতি হয় এমন কিছু বানাই না। অনুমতি ছাড়া অন্যের কাজও নকল করি না।"]],
          ["আপনার কাজ আমাদের ওয়েবসাইটে দেখানো", ["কাজ শেষ হলে সেটা আমাদের ওয়েবসাইটে দেখাতে পারি। আপনি না চাইলে শুধু বলে দেবেন, আমরা দেখাব না।"]],
          ["আমাদের দায়িত্ব", ["আমরা যা বানিয়েছি তা কথামতো কাজ না করলে জানাবেন, ঠিক করে দেব। আইনে যতটুকু অনুমতি আছে, কোনো কাজের জন্য আমাদের দায় সেই কাজের জন্য আপনি যত টাকা দিয়েছেন, তার মধ্যেই থাকবে।"]],
          ["কোনো বিষয়ে একমত না হলে", ["আগে কথা বলেই মিটিয়ে ফেলতে চাই। এই শর্তগুলো বাংলাদেশের আইন মেনে চলে।"]],
          ["শর্ত বদলালে", ["এই শর্ত মাঝেমধ্যে বদলাতে পারে। তবে যে কাজ আগেই ঠিক হয়ে গেছে, সেটা শুরুর সময়ের শর্তেই চলবে।"]],
        ],
      },
      refunds: {
        name: "টাকা ফেরতের নিয়ম", title: "কাজ বাতিল আর টাকা ফেরত", description: "Softlakes-এর কাজ কখন বাতিল করা যায়, কত টাকা ফেরত পাবেন আর কীভাবে জানাবেন।",
        short: "কাজ শুরুর আগে বাতিল করলে টাকা ফেরত পাবেন, শুধু আপনার জন্য কিছু কেনা হয়ে থাকলে তার দামটা বাদ যাবে। শুরুর পর বাতিল করলে যতটুকু কাজ হয়েছে, ততটুকুর টাকা দিতে হবে।",
        sections: [
          ["কাজ শুরুর আগে বাতিল করলে", ["যা দিয়েছেন, ফেরত দিয়ে দেব। তবে এর মধ্যে আপনার জন্য ডোমেইন বা হোস্টিংয়ের মতো কিছু কেনা হয়ে গেলে তার দামটা বাদ যাবে।"]],
          ["কাজ শুরুর পর বাতিল করলে", ["কতটুকু কাজ হয়েছে, সেটা হিসাব করি। ততটুকুর টাকা দিতে হবে, এর বেশি দিয়ে থাকলে বাকিটা ফেরত পাবেন। যতটুকু কাজ হয়েছে, সেটা আপনাকে বুঝিয়ে দেব।"]],
          ["আমরা কাজ দিতে না পারলে", ["কিছু কথামতো না হলে আগে ঠিক করে দিই। যেটা দেওয়ার কথা ছিল সেটা দিতে না পারলে ওই অংশের টাকা ফেরত দেব।"]],
          ["যেগুলোর টাকা ফেরত হয় না", ["ডোমেইন, হোস্টিং, লাইসেন্স, SMS প্যাকেজ বা আপনার জন্য অন্য কোম্পানি থেকে কেনা যেকোনো কিছু।", "যে কাজ আপনি দেখে ঠিক আছে বলেছেন, আর সাপোর্টের যে সময়টা পার হয়ে গেছে।"]],
          ["কীভাবে জানাবেন", [`WhatsApp-এ ${site.phone} নম্বরে বা ${site.email} ঠিকানায় কাজের নাম আর কারণটা লিখে পাঠান। কত টাকা ফেরত পাবেন আর কবে পাবেন, আমরা লিখে জানাব।`, "যেভাবে টাকা দিয়েছিলেন, সম্ভব হলে সেভাবেই ফেরত দেব।"]],
          ["লিখিত চুক্তি থাকলে", ["চুক্তিতে টাকা ফেরতের আলাদা নিয়ম লেখা থাকলে এই পাতার বদলে সেটাই চলবে।"]],
        ],
      },
    },
  },
};
