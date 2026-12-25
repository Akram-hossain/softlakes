import type { ReactNode } from "react";
import type { Copy, ProductKind, ServiceId } from "@/content/types";
import { Product } from "./product";

/*
 * Drawn store screens. They are plain HTML sized in em, so they scale with their frame and stay sharp.
 * All of them are decoration (aria-hidden): the same facts are written in the page text.
 */
type UI = Copy["ui"];
type Item = { name: string; item: string; price: string; kind: ProductKind; sales?: string; due?: string };

export const Phone = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`phone ${className}`} aria-hidden="true"><div><i className="island" />{children}</div></div>
);

export const StoreScreen = ({ ui, name, item, price, kind }: Item & { ui: UI }) => (
  <div className="s-store">
    <div className="s-shot"><b>{name}</b><Product kind={kind} name={name} /></div>
    <div className="s-info">
      <strong>{item}</strong><span className="s-price">{price}</span>
      {kind !== "tshirt" && kind !== "headphone" && <span className="s-sizes"><i className="on">{(kind === "honey" ? ui.weight : ui.size)[0]}</i><i>{(kind === "honey" ? ui.weight : ui.size)[1]}</i></span>}
      {kind === "headphone" && <span className="s-sizes"><i className="dot on" /><i className="dot" /><i className="dot" /></span>}
      {kind === "tshirt" && <span className="s-sizes"><i>M</i><i className="on">L</i><i>XL</i></span>}
      <small>{ui.cod}</small><span className="s-buy">{ui.buy}</span>
    </div>
  </div>
);

const AppScreen = ({ ui, name, item, price, kind }: Item & { ui: UI }) => (
  <div className="s-app">
    <b>{ui.track}</b>
    <div className="s-item"><Product kind={kind} name={name} /><span><strong>{item}</strong>{price}</span></div>
    <ol>{ui.steps.map((s, i) => <li key={s} className={i === 2 ? "next" : undefined}>{s}</li>)}</ol>
    <div className="s-map"><svg viewBox="0 0 260 150"><path d="M-10 40H270M-10 108H270M60-10V160M150-10V160M216-10V160" stroke="#fff" strokeWidth="12" /><path d="M20 108H150V40H216" fill="none" className="route" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /><circle cx="216" cy="40" r="11" className="pin" /><circle cx="216" cy="40" r="4" fill="#fff" /><circle cx="20" cy="108" r="7" fill="#0b0d18" /></svg></div>
  </div>
);

export const Browser = ({ ui, name, item, price, kind, url = "yourbrand.com" }: Item & { ui: UI; url?: string }) => (
  <div className="browser" aria-hidden="true"><div>
    <div className="b-bar"><i /><i /><i /><span>{url}</span></div>
    <div className="b-nav"><b>{name}</b>{ui.menu.map((m) => <span key={m}>{m}</span>)}</div>
    <div className="b-hero"><div><strong>{ui.headline}</strong><span>{item}, {price}</span><i className="s-buy">{ui.buy}</i></div><Product kind={kind} name={name} /></div>
  </div></div>
);

const Chat = ({ ui, name, kind }: Item & { ui: UI }) => (
  <div className="chat" aria-hidden="true"><div>
    <div className="c-head"><i><Product kind={kind} name={name} /></i><b>{name}</b></div>
    {(kind === "headphone" ? ui.chatGadget : ui.chat).map((m, i) => <p key={m} className={i % 2 ? "us" : "them"}>{m}</p>)}
  </div></div>
);

const week = [42, 58, 50, 71, 64, 88, 100];
const Dashboard = ({ ui, name, item, kind, sales = ui.salesAmount, due = ui.dueAmount }: Item & { ui: UI }) => (
  <div className="dash" aria-hidden="true"><div>
    <b>{name}</b>
    <div className="d-chart"><span>{ui.sales}</span><strong>{sales}</strong><div className="d-bars">{week.map((h, i) => <span key={ui.days[i]}><i style={{ height: `${h * 0.82}%` }} />{ui.days[i]}</span>)}</div></div>
    <div className="d-side"><span>{ui.stock}</span><Product kind={kind} name={name} /><strong>{item}</strong></div>
    <div className="d-side due"><span>{ui.due}</span><strong>{due}</strong></div>
  </div></div>
);

const Search = ({ ui, name, kind }: Item & { ui: UI }) => (
  <div className="search" aria-hidden="true"><div>
    <div className="q"><svg viewBox="0 0 24 24"><circle cx="10.500" cy="10.500" r="6.500" /><path d="M15.500 15.500L21 21" /></svg>{ui.search}</div>
    <div className="r first"><div><small>yourbrand.com</small><b>{ui.result}</b><span>{ui.resultText}</span></div><Product kind={kind} name={name} /></div>
    <div className="r ghost"><i /><i /><i /></div><div className="r ghost"><i /><i /><i /></div>
  </div></div>
);

export const Toast = ({ ui, price = ui.price }: { ui: UI; price?: string }) => (
  <div className="toast" aria-hidden="true"><small>{ui.justNow}</small><b>{ui.newOrder}</b><span>{price}</span></div>
);

export type ScreenKind = "phone" | "browser" | "chat" | "dashboard" | "app" | "search";
export function Screen({ screen, ui, ...item }: Item & { screen: ScreenKind; ui: UI }) {
  switch (screen) {
    case "phone": return <Phone><StoreScreen ui={ui} {...item} /></Phone>;
    case "app": return <Phone><AppScreen ui={ui} {...item} /></Phone>;
    case "browser": return <Browser ui={ui} {...item} />;
    case "chat": return <Chat ui={ui} {...item} />;
    case "dashboard": return <Dashboard ui={ui} {...item} />;
    case "search": return <Search ui={ui} {...item} />;
  }
}

/** One drawing per service, used on the home and services pages. */
const shows: Record<ServiceId, [ScreenKind, ProductKind]> = { website: ["browser", "perfume"], store: ["phone", "tshirt"], ai: ["chat", "tshirt"], app: ["app", "headphone"], software: ["dashboard", "cream"], seo: ["search", "tshirt"] };
export function ServiceArt({ id, c }: { id: ServiceId; c: Copy }) {
  const [screen, kind] = shows[id];
  const k = c.builder.kinds.find((x) => x.id === kind);
  return (
    <div className={`art art-${screen}`} data-service={id}>
      <Screen screen={screen} ui={c.ui} name={c.ui.brand} item={k?.item ?? c.ui.cream} price={k?.price ?? c.ui.creamPrice} kind={kind} />
      {id === "store" && <Toast ui={c.ui} price={k?.price} />}
    </div>
  );
}
