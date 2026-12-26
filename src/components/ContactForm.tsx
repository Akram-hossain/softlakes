"use client";
import { useState, type FormEvent, type ReactNode } from "react";
import type { Copy } from "@/content/types";
import { site } from "@/lib/site";

/** Static-site friendly: the form writes the message, then opens WhatsApp (or email) with it filled in. */
export function ContactForm({ t, services, children }: { t: Copy["form"]; services: { id: string; name: string }[]; children?: ReactNode }) {
  const opened = (app: string, to: string) => t.opened.replace("{app}", app).replace("{to}", to);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const needs = f.getAll("needs").join(", ");
    const m = t.message;
    const text = [
      m.hello,
      `${m.name}: ${get("name")}`,
      get("business") && `${m.business}: ${get("business")}`,
      `${m.phone}: ${get("phone")}`,
      needs && `${m.needs}: ${needs}`,
      get("details") && `${m.details}: ${get("details")}`,
    ].filter(Boolean).join("\n");
    setMessage(text);
    setCopied(false);
    if (site.whatsapp) window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    else window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${t.subject}: ${get("business") || get("name")}`)}&body=${encodeURIComponent(text)}`;
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="two">
        <label>{t.name}<input name="name" required autoComplete="name" /></label>
        <label>{t.phone}<input name="phone" type="tel" required autoComplete="tel" inputMode="tel" /></label>
      </div>
      <label>{t.business}<input name="business" autoComplete="organization" /></label>
      <fieldset>
        <legend>{t.needs}</legend>
        <div className="chips">
          {services.map((s) => <label key={s.id}><input type="checkbox" name="needs" value={s.name} /><span>{s.name}</span></label>)}
        </div>
      </fieldset>
      <label>{t.details}<textarea name="details" rows={5} placeholder={t.detailsHint} /></label>
      <button className="btn" type="submit">{site.whatsapp ? t.sendWhatsapp : t.sendEmail}</button>
      {children}
      <div aria-live="polite">
        {message && (
          <div className="sent">
            <p><strong>{t.ready}</strong> {site.whatsapp ? opened(t.whatsapp, site.phone) : opened(t.emailApp, site.email)}</p>
            <pre>{message}</pre>
            <button type="button" className="btn ghost small" onClick={() => navigator.clipboard.writeText(message).then(() => setCopied(true))}>{copied ? t.copied : t.copy}</button>
          </div>
        )}
      </div>
    </form>
  );
}
