"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/content";
import { words } from "@/chat/words";

const load = () => import("./ChatWindow");
const ChatWindow = dynamic(load, { ssr: false });
const remember = (key: string, value: string) => { try { sessionStorage.setItem(key, value); } catch { /* Private mode: the chat still works. */ } };
const recall = (key: string) => { try { return sessionStorage.getItem(key); } catch { return null; } };

/** Nila's button in the corner. Her answers are only downloaded when someone goes to open the chat. */
export function Chat({ lang }: { lang: Lang }) {
  const w = words[lang];
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Someone chatting on a computer keeps the chat as they move between pages.
    if (recall("nila-open") === "1" && matchMedia("(min-width: 561px)").matches) { setOpen(true); return; }
    if (recall("nila-met")) return;
    const t = setTimeout(() => setTeaser(true), 7000);
    return () => clearTimeout(t);
  }, []);

  const met = () => { setTeaser(false); remember("nila-met", "1"); };
  const show = () => { met(); setOpen(true); remember("nila-open", "1"); };
  const hide = () => { setOpen(false); remember("nila-open", "0"); requestAnimationFrame(() => button.current?.focus()); };

  return (
    <div className="nila">
      {open ? <ChatWindow lang={lang} onClose={hide} /> : (
        <>
          {teaser && (
            <div className="chat-teaser">
              <button type="button" onClick={show}>{w.teaser}</button>
              <button type="button" className="chat-x" onClick={met} aria-label={w.hide}>×</button>
            </div>
          )}
          <button ref={button} type="button" className="chat-open" onClick={show} onPointerEnter={load} onFocus={load} aria-label={w.open}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/chat/nila.svg" alt="" width={68} height={68} loading="lazy" />
          </button>
        </>
      )}
    </div>
  );
}
