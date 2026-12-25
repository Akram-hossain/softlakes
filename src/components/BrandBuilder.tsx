"use client";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import type { Copy } from "@/content/types";
import { Browser, Phone, StoreScreen } from "./screens";

/** Hue, saturation and the lightness of the section background for each colour name in the copy. */
const colors = [[232, 80, 48], [266, 62, 45], [334, 72, 41], [8, 72, 42], [160, 72, 24], [230, 9, 12]] as const;

export function BrandBuilder({ t, ui, contactHref }: { t: Copy["builder"]; ui: Copy["ui"]; contactHref: string }) {
  const [name, setName] = useState("");
  const [kind, setKind] = useState(0);
  const [color, setColor] = useState(0);
  const k = t.kinds[kind];
  const [h, s, l] = colors[color];
  const shown = name.trim() || t.nameDefault;
  const slug = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  const item = { name: shown, item: k.item, price: k.price, kind: k.id };
  return (
    <section className="builder" style={{ "--h": h, "--s": s, "--l": `${l}%` } as CSSProperties}>
      <div className="wrap builder-grid">
        <div className="intro"><h2>{t.title}</h2><p>{t.text}</p></div>
        <div className="controls">
          <label className="name">{t.name}<input value={name} maxLength={14} placeholder={t.nameDefault} autoComplete="off" onChange={(e) => setName(e.target.value)} /></label>
          <fieldset><legend>{t.product}</legend><div className="kinds">
            {t.kinds.map((x, i) => <label key={x.id}><input type="radio" name="kind" checked={i === kind} onChange={() => setKind(i)} /><span>{x.label}</span></label>)}
          </div></fieldset>
          <fieldset><legend>{t.color}</legend><div className="swatches">
            {colors.map(([ch, cs, cl], i) => <label key={ch + cs} title={t.colors[i]}><input type="radio" name="color" aria-label={t.colors[i]} checked={i === color} onChange={() => setColor(i)} /><span style={{ background: `hsl(${ch} ${cs}% ${cl}%)` }} /></label>)}
          </div></fieldset>
          <Link className="btn white" href={contactHref}>{t.cta}</Link>
        </div>
        <div className="preview" key={kind}>
          <Browser ui={ui} {...item} url={slug ? `${slug}.com` : undefined} />
          <Phone><StoreScreen ui={ui} {...item} /></Phone>
        </div>
      </div>
    </section>
  );
}
