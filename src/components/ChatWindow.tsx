"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Lang } from "@/content";
import { createAssistant } from "@/chat/engine";
import { starters } from "@/chat/talk";
import type { Reply } from "@/chat/types";
import { words } from "@/chat/words";
import { site } from "@/lib/site";

type Message = { at: number; mine?: string; reply?: Reply };

const nila = createAssistant();
const KEY = "nila-talk";
const LONGEST = 200;
const langOf = (text?: string) => (/[\u0980-\u09ff]/.test(text ?? "") ? "bn" : "en");

function saved(): Message[] {
  try { const list = JSON.parse(sessionStorage.getItem(KEY) ?? "[]"); return Array.isArray(list) ? list : []; } catch { return []; }
}

/** The chat itself. It runs in the visitor's browser: nothing they write is sent anywhere. */
export default function ChatWindow({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  const w = words[lang];
  const [messages, setMessages] = useState<Message[]>(saved);
  const [draft, setDraft] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const waiting = Boolean(messages.at(-1)?.mine);

  useEffect(() => { if (matchMedia("(pointer: fine)").matches) field.current?.focus(); }, []);

  useEffect(() => {
    try { sessionStorage.setItem(KEY, JSON.stringify(messages.slice(-60))); } catch { /* Private mode. */ }
    const box = log.current;
    // A long answer is shown from its first line.
    const last = [...(box?.querySelectorAll<HTMLElement>(".chat-row") ?? [])].at(-1);
    if (box && last) box.scrollTo({ top: box.scrollHeight - last.offsetTop > box.clientHeight ? last.offsetTop - 14 : box.scrollHeight });
    if (!messages.at(-1)?.mine) return;

    const from = messages.findLastIndex((m) => m.reply) + 1;
    let before = messages[from - 1]?.reply;
    const answers = messages.slice(from).map((m) => ({ at: Date.now(), reply: (before = nila.reply(m.mine!, lang, before)) }));
    const length = answers.reduce((n, a) => n + (a.reply.text?.length ?? 0), 0);
    const t = setTimeout(() => setMessages((now) => [...now, ...answers.map((a) => ({ ...a, at: Date.now() }))]), 650 + Math.min(length * 7, 1300));
    return () => clearTimeout(t);
  }, [messages, lang]);

  const say = (text: string) => {
    const mine = text.trim().slice(0, LONGEST);
    if (mine) setMessages((now) => [...now, { at: Date.now(), mine }]);
  };
  const submit = (e: FormEvent) => { e.preventDefault(); say(draft); setDraft(""); };
  const time = (at: number) => new Date(at).toLocaleTimeString(lang === "bn" ? "bn-BD" : "en-US", { hour: "numeric", minute: "2-digit" });
  const other = (text?: string) => (langOf(text) === lang ? undefined : langOf(text));
  const follow = (href: string) => { if (href.startsWith("/") && !matchMedia("(min-width: 561px)").matches) onClose(); };
  const ask = messages.length ? messages.at(-1)?.reply?.ask : starters((bangla, english) => (lang === "bn" ? bangla : english));

  return (
    <section className="chat-win" role="dialog" aria-label={w.open} onKeyDown={(e) => { if (e.key === "Escape") onClose(); }}>
      <header className="chat-head">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <span className="chat-face"><img src="/chat/nila.svg" alt="" width={62} height={62} /></span>
        <p><strong>{w.name}</strong><span>{w.role}</span></p>
        {messages.length > 0 && <button type="button" onClick={() => { setMessages([]); field.current?.focus(); }} aria-label={w.clear} title={w.clear}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.300-5.200M5 4v4h4" /></svg></button>}
        <button type="button" onClick={onClose} aria-label={w.close} title={w.close}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg></button>
        <svg className="chat-wave" viewBox="0 0 800 24" preserveAspectRatio="none" aria-hidden="true"><path d="M0 14Q50 2 100 14T200 14 300 14 400 14 500 14 600 14 700 14 800 14V24H0Z" /></svg>
      </header>

      <div className="chat-log" ref={log} role="log" aria-live="polite" tabIndex={0} aria-label={w.open}>
        <div className="chat-row"><div className="chat-bubble"><p>{w.hello}</p></div></div>
        {messages.map((m, i) => m.mine ? (
          <div className="chat-row mine" key={i}><div className="chat-bubble" lang={other(m.mine)}><span className="sr">{w.you}: </span>{m.mine}</div><time>{time(m.at)}</time></div>
        ) : m.reply && (
          <div className="chat-row" key={i}>
            <div className="chat-bubble" lang={other(m.reply.text ?? m.reply.items?.[0])}>
              {m.reply.title && <strong>{m.reply.title}</strong>}
              {m.reply.text && <p>{m.reply.text}</p>}
              {m.reply.items && <ul>{m.reply.items.map((item) => <li key={item}>{item}</li>)}</ul>}
              {m.reply.note && <p>{m.reply.note}</p>}
              {m.reply.links.length > 0 && <div className="chat-links">{m.reply.links.map((l) => <a key={l.href} href={l.href} onClick={() => follow(l.href)} className={l.href.includes("wa.me") ? "wa" : undefined} {...(l.href.startsWith("https") ? { target: "_blank", rel: "noopener" } : {})}>{l.label}</a>)}</div>}
            </div>
            <time>{time(m.at)}</time>
          </div>
        ))}
        {waiting && <div className="chat-row"><div className="chat-bubble chat-dots"><span className="sr">{w.typing}</span><i /><i /><i /></div></div>}
        {!waiting && ask && ask.length > 0 && <div className="chat-ask">{ask.map((q) => <button type="button" key={q} lang={other(q)} onClick={() => say(q)}>{q}</button>)}</div>}
      </div>

      <form className="chat-form" onSubmit={submit}>
        <input ref={field} value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={LONGEST} placeholder={w.placeholder} aria-label={w.placeholder} autoComplete="off" enterKeyHint="send" />
        <button type="submit" disabled={!draft.trim()} aria-label={w.send}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12 20 4l-5 16-3.500-6.500Z" /></svg></button>
      </form>
      <p className="chat-foot">{w.foot} <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">WhatsApp</a></p>
    </section>
  );
}
