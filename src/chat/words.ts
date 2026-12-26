import type { Lang } from "@/content";

/** The chat's own labels. Small, because every page loads them. */
export const words = {
  en: {
    name: "Nila", role: "Softlakes virtual assistant", open: "Chat with Nila", close: "Close chat", clear: "Start again", teaser: "Hi, I’m Nila! Need a website or a POS? Ask me anything.", hide: "Hide this message",
    hello: "Hi! I’m Nila, the virtual assistant at Softlakes. Ask me anything about websites, apps, POS or prices.", placeholder: "Write a message…", send: "Send", typing: "Nila is typing", you: "You", foot: "For a person, message us on",
  },
  bn: {
    name: "নীলা", role: "ভার্চুয়াল সহকারী", open: "নীলার সঙ্গে চ্যাট করুন", close: "চ্যাট বন্ধ করুন", clear: "নতুন করে শুরু করুন", teaser: "হ্যালো, আমি নীলা! ওয়েবসাইট বা POS নিয়ে কিছু জানতে চান?", hide: "মেসেজটা সরান",
    hello: "আসসালামু আলাইকুম! আমি নীলা, Softlakes-এর ভার্চুয়াল সহকারী। ওয়েবসাইট, অ্যাপ, POS বা খরচ নিয়ে যা জানতে চান, আমাকে জিজ্ঞেস করুন।", placeholder: "এখানে লিখুন…", send: "পাঠান", typing: "নীলা লিখছে", you: "আপনি", foot: "টিমের কারও সঙ্গে কথা বলতে চাইলে লিখুন",
  },
} satisfies Record<Lang, Record<string, string>>;
