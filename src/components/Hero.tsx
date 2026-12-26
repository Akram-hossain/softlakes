import Link from "next/link";
import { copy, to, type Lang } from "@/content";
import { paths } from "@/lib/site";
import { Art } from "./Lake";
import { ChatScreen, DashScreen, PosScreen, WebScreen } from "./screens";

/** One wave period is 240 wide, so the strip can slide by a whole period and loop. */
export const Wave = ({ className = "" }: { className?: string }) => (
  <svg className={`wave ${className}`} viewBox="0 0 1680 20" preserveAspectRatio="none" aria-hidden="true">
    <path d={`M0 10${"q60 -9 120 0t120 0".repeat(7)}V20H0Z`} fill="currentColor" />
  </svg>
);

export function Hero({ lang }: { lang: Lang }) {
  const { hero: t, start, ui, services, nav } = copy[lang];
  return (
    <section className="hero">
      <div className="wrap">
        <h1><span>{t.line1}</span> <span className="deep">{t.line2}</span></h1>
        <div className="hero-row">
          <div>
            <p>{t.text}</p>
            <nav className="needs" aria-label={nav.services}>{services.map((s) => <Link key={s.id} href={`${to(lang, paths.services)}#${s.id}`}>{s.name}</Link>)}</nav>
          </div>
          <div className="actions"><Link className="btn" href={to(lang, paths.contact)}>{start}</Link><Link className="btn ghost" href={to(lang, paths.work)}>{t.work}</Link></div>
        </div>
      </div>
      <div className="scene" data-water>
        <div className="disc" aria-hidden="true" />
        <div className="bank" aria-hidden="true"><Art name="shore" now /></div>
        <div className="water"><Wave className="back" /><div className="rays" /><Wave /></div>
        <div className="edge" aria-hidden="true"><Art name="reeds-b" className="left" now /><Art name="reeds-a" className="right" now /><Art name="kingfisher" now /><Art name="lily-side" now /></div>
        <p className="tide above wrap"><span>{t.above}</span></p>
        <p className="tide below wrap"><span>{t.below}</span></p>
        <div className="stage">
          <div className="at-web"><WebScreen ui={ui} /><div className="veil" aria-hidden="true"><div><Wave /></div></div></div>
          <svg className="pipes" viewBox="0 0 1320 1010" fill="none" aria-hidden="true">
            {["M430 500c0 44-210 22-210 60", "M690 500c0 56 46 50 46 108", "M900 500c0 30 275 6 275 42"].map((d) => <g key={d}><path d={d} /><path d={d} className="flow" pathLength={100} /></g>)}
          </svg>
          <div className="at-pos"><PosScreen ui={ui} /></div>
          <div className="at-dash"><DashScreen ui={ui} /></div>
          <div className="at-chat"><ChatScreen ui={ui} /></div>
        </div>
      </div>
    </section>
  );
}
