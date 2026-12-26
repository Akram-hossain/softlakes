"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

type Props = {
  lang: "bn" | "en";
  home: string;
  links: { href: string; label: string }[];
  contact: { href: string; label: string };
  t: { menu: string; close: string; nav: string; home: string };
};

export function Header({ lang, home, links, contact, t }: Props) {
  const raw = usePathname();
  const path = raw.endsWith("/") ? raw : `${raw}/`;
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const look = () => setStuck(scrollY > 12);
    look();
    addEventListener("scroll", look, { passive: true });
    return () => removeEventListener("scroll", look);
  }, []);
  const shut = () => setOpen(false);
  const here = (href: string) => (path === href ? "page" : undefined);
  const other = lang === "en" ? `/bn${path}` : path.replace(/^\/bn/, "") || "/";
  return (
    <header className="header" data-open={open} data-stuck={stuck} onKeyDown={(e) => e.key === "Escape" && shut()}>
      <div className="wrap header-row">
        <Link href={home} aria-label={t.home} onClick={shut}><Logo /></Link>
        <nav id="nav" aria-label={t.nav}>
          {links.map((n) => <Link key={n.href} href={n.href} aria-current={here(n.href)} onClick={shut}>{n.label}</Link>)}
          <Link className="btn small" href={contact.href} aria-current={here(contact.href)} onClick={shut}>{contact.label}</Link>
        </nav>
        {/* Plain link: each language has its own root layout, so this is a full page load. */}
        <a className="lang" href={other} lang={lang === "bn" ? "en" : "bn"} hrefLang={lang === "bn" ? "en" : "bn"}>{lang === "bn" ? "English" : "বাংলা"}</a>
        <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? t.close : t.menu}</button>
      </div>
    </header>
  );
}
