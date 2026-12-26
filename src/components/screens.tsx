import type { ReactNode } from "react";
import type { ItemKind, ServiceId, Ui } from "@/content";
import { Item } from "./items";

/** Drawn product screens. Sizes are in em, and 1em follows the screen's own width, so they scale anywhere. */
const Frame = ({ kind, narrow, children }: { kind: string; narrow?: boolean; children: ReactNode }) => (
  <div className={`scr scr-${kind}${narrow ? " narrow" : ""}`} aria-hidden="true"><div className="in">{children}</div></div>
);
const kinds: ItemKind[] = ["chair", "lamp", "stool", "vase"];

export const WebScreen = ({ ui }: { ui: Ui }) => (
  <Frame kind="web">
    <div className="bar"><i /><i /><i /><span>{ui.url}</span></div>
    <div className="w-nav"><b>{ui.brand}</b>{ui.nav.map((n) => <span key={n}>{n}</span>)}</div>
    <div className="w-hero"><div><strong>{ui.headline}</strong><p>{ui.items.chair[0]}, {ui.items.chair[1]}</p><em>{ui.add}</em></div><Item kind="chair" /></div>
    <div className="w-row">{(["lamp", "stool", "vase"] as const).map((k) => <div key={k}><Item kind={k} /><span>{ui.items[k][0]}</span><b>{ui.items[k][1]}</b></div>)}</div>
  </Frame>
);

export const PosScreen = ({ ui }: { ui: Ui }) => (
  <Frame kind="pos">
    <div className="p-grid">
      <div className="p-cats"><b>{ui.pos.all}</b>{ui.pos.cats.map((c) => <span key={c}>{c}</span>)}</div>
      <div className="p-items">
        {[...kinds, "lamp" as const, "chair" as const].map((k, i) => <div key={i} className={i === 0 ? "hit" : i > 3 ? "alt" : ""}><Item kind={k} /><span>{ui.items[k][0]}</span><b>{ui.items[k][1]}</b></div>)}
      </div>
    </div>
    <div className="p-sale">
      <strong>{ui.pos.sale}</strong>
      {ui.pos.lines.map(([n, q, p], i) => <div key={n} className={`line${i === 0 ? " hit" : ""}`}><i>{q}</i><span>{n}</span><b>{p}</b></div>)}
      <div className="p-total"><span>{ui.pos.total}</span><b>{ui.pos.amount}</b></div>
      <div className="p-pay">{ui.pos.pay.map((p, i) => <span key={p} className={i === 0 ? "on" : ""}>{p}</span>)}</div>
      <em>{ui.pos.charge}</em>
    </div>
  </Frame>
);

const bars = [46, 58, 41, 66, 74, 92, 83];
export const DashScreen = ({ ui }: { ui: Ui }) => (
  <Frame kind="dash">
    <div className="d-side"><b>{ui.brand}</b>{ui.dash.menu.map((m, i) => <span key={m} className={i === 0 ? "on" : ""}>{m}</span>)}</div>
    <div className="d-main">
      <strong>{ui.dash.title}</strong>
      <div className="d-stats">{ui.dash.stats.map(([l, v]) => <div key={l}><span>{l}</span><b>{v}</b></div>)}</div>
      <div className="d-low">
        <div className="d-chart"><span>{ui.dash.chart}</span><div>{bars.map((h, i) => <i key={i} style={{ height: `${h}%` }} className={i === 5 ? "on" : ""}><small>{ui.dash.days[i]}</small></i>)}</div></div>
        <div className="d-orders"><span>{ui.dash.orders}</span>{ui.dash.rows.map(([no, name, from, sum], i) => <div key={no} className={i === 0 ? "hit" : ""}><p><b>{name}</b><small>{no}, {from}</small></p><b>{sum}</b></div>)}</div>
      </div>
    </div>
  </Frame>
);

export const StockScreen = ({ ui }: { ui: Ui }) => (
  <Frame kind="stock">
    <div className="s-main">
      <strong>{ui.stock.title}</strong>
      <div className="s-head">{ui.stock.cols.map((c) => <span key={c}>{c}</span>)}</div>
      {ui.stock.rows.map(([k, n, who, ok]) => <div className="s-row" key={k}><span><Item kind={k} />{ui.items[k][0]}</span><b>{n}</b><span>{who}</span><em className={ok ? "" : "low"}>{ok ? ui.stock.ok : ui.stock.low}</em></div>)}
    </div>
    <div className="s-inv"><span>{ui.stock.invoice}</span><b>{ui.stock.amount}</b><p>{ui.stock.to}</p><p>{ui.stock.due}</p></div>
  </Frame>
);

export const SeoScreen = ({ ui }: { ui: Ui }) => (
  <Frame kind="seo">
    <div className="q"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="8.500" cy="8.500" r="5.500" /><path d="m13 13 4 4" /></svg>{ui.seo.query}</div>
    <div className="r top"><small>{ui.url}</small><b>{ui.seo.title}</b><p>{ui.seo.text}</p></div>
    {ui.seo.others.map((o) => <div className="r" key={o}><i /><b>{o}</b><i className="long" /></div>)}
    <div className="g"><span>{ui.seo.chart}</span>
      <svg viewBox="0 0 200 80" preserveAspectRatio="none"><path className="area" d="M0 70C30 66 44 62 66 58s36-6 56-20 34-14 48-22 20-8 30-10v74H0Z" /><path className="ln" d="M0 70C30 66 44 62 66 58s36-6 56-20 34-14 48-22 20-8 30-10" vectorEffect="non-scaling-stroke" /></svg>
      <div>{ui.seo.months.map((m) => <small key={m}>{m}</small>)}</div></div>
  </Frame>
);

const Chat = ({ ui }: { ui: Ui }) => <div className="chat"><div className="c-head"><b>{ui.brand}</b><i /></div>{ui.ai.chat.map((c, i) => <p key={i} className={i % 2 ? "us" : ""}>{c}</p>)}</div>;
export const ChatScreen = ({ ui }: { ui: Ui }) => <Frame kind="chat" narrow><Chat ui={ui} /></Frame>;
export const AiScreen = ({ ui }: { ui: Ui }) => (
  <Frame kind="ai"><Chat ui={ui} /><ol>{ui.ai.flow.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}</ol></Frame>
);

const byService = { website: WebScreen, webapp: DashScreen, pos: PosScreen, software: StockScreen, seo: SeoScreen, ai: AiScreen };
export function ServiceScreen({ id, ui }: { id: ServiceId; ui: Ui }) {
  const S = byService[id];
  return <S ui={ui} />;
}
