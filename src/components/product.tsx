import { useId, type CSSProperties, type ReactNode } from "react";
import type { ProductKind } from "@/content/types";

/** Brand colour at a given lightness. --h and --s are set on any parent (see `tone`). */
const c = (l: number, s = 1) => `hsl(var(--h) calc(var(--s) * ${s} * 1%) ${l}%)`;
export const tone = (hue: number, sat: number) => ({ "--h": hue, "--s": sat }) as CSSProperties;

type Stop = [at: number, color: string, opacity?: number];
const Grad = ({ id, stops, down }: { id: string; stops: Stop[]; down?: boolean }) => (
  <linearGradient id={id} {...(down ? { x2: 0, y2: 1 } : {})}>
    {stops.map(([o, color, a]) => <stop key={o} offset={o} style={{ stopColor: color, stopOpacity: a }} />)}
  </linearGradient>
);
const metal: Stop[] = [[0, "#8b90a0"], [0.14, "#fff"], [0.3, "#d3d7e1"], [0.62, "#8b90a0"], [0.82, "#fff"], [1, "#8b90a0"]];
const glass: Stop[] = [[0, c(41)], [0.05, c(88)], [0.13, c(63)], [0.5, c(88)], [0.84, c(63)], [0.94, "#fff"], [1, c(41)]];
const cap: Stop[] = [[0, c(8, 0.4)], [0.12, c(58, 0.25)], [0.24, c(22, 0.3)], [0.75, c(8, 0.4)], [0.93, c(58, 0.25)], [1, c(8, 0.4)]];
const cloth: Stop[] = [[0, c(38)], [0.2, c(52)], [0.5, c(60)], [0.8, c(50)], [1, c(34)]];

const box: Record<ProductKind, [number, number]> = { perfume: [200, 330], tshirt: [300, 300], headphone: [280, 290], honey: [190, 250], cream: [170, 118] };
/** Keeps long brand names inside the label. */
const fit = (name: string, max: number, width: number) => Math.min(max, width / Math.max(1, [...name.replace(/[\u0981-\u0983\u09bc-\u09cd\u09d7]/g, "")].length) / 0.62);

export function Product({ kind, name, className }: { kind: ProductKind; name: string; className?: string }) {
  const id = useId();
  const u = (k: string) => `url(#${id}${k})`;
  const [w, h] = box[kind];
  const art: Record<ProductKind, () => ReactNode> = {
    perfume: () => (
      <>
        <defs>
          <Grad id={`${id}q`} stops={[[0, c(39)], [0.18, c(56)], [0.5, c(75)], [0.8, c(56)], [1, c(39)]]} />
          <Grad id={`${id}v`} down stops={[[0, "#fff", 0.3], [0.5, "#fff", 0], [1, c(14), 0.45]]} />
          <Grad id={`${id}s`} down stops={[[0, "#fff", 0.85], [1, "#fff", 0.05]]} />
        </defs>
        <rect x="62" width="76" height="84" rx="7" fill={u("c")} /><path d="M62 7a7 7 0 0 1 7-7h62a7 7 0 0 1 7 7v3H62Z" fill="#fff" opacity=".28" />
        <rect x="70" y="82" width="60" height="19" fill={u("m")} /><path d="M70 88h60M70 95h60" stroke="#8b90a0" opacity=".5" />
        <rect x="4" y="100" width="192" height="230" rx="22" fill={u("g")} stroke="#fff" strokeOpacity=".35" />
        <path d="M22 152H178V292a14 14 0 0 1-14 14H36a14 14 0 0 1-14-14Z" fill={u("q")} />
        <path d="M22 118a10 10 0 0 1 10-8H168a10 10 0 0 1 10 8V292a14 14 0 0 1-14 14H36a14 14 0 0 1-14-14Z" fill={u("v")} />
        <ellipse cx="100" cy="152" rx="78" ry="4" fill="#fff" opacity=".4" /><rect x="97.5" y="100" width="5" height="190" rx="2" fill="#fff" opacity=".16" />
        <path d="M30 122q0-6 7-6h9v182h-9q-7 0-7-8Z" fill={u("s")} opacity=".7" />
        <path d="M168 126v160M26 318H174" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".55" />
        <text x="100" y="232" textAnchor="middle" fontSize={fit(name, 40, 118)} fontWeight="600" fill="#fff">{name}</text>
      </>
    ),
    tshirt: () => (
      <>
        <path d="M100 26L58 42Q46 48 40 58L6 124Q4 129 9 132L48 151Q53 153 56 148L67 128Q71 210 64 282Q64 288 70 289Q150 299 230 289Q236 288 236 282Q229 210 233 128L244 148Q247 153 252 151L291 132Q296 129 294 124L260 58Q254 48 242 42L200 26Q150 62 100 26Z" fill={u("t")} />
        <g filter={u("b")} fill="none" strokeLinecap="round">
          <path d="M68 128Q74 86 62 62M232 128Q226 86 238 62M80 284Q100 210 84 150M214 284Q198 220 216 160M150 288Q140 240 156 200" style={{ stroke: c(20) }} strokeWidth="7" opacity=".5" />
          <path d="M104 280Q122 220 108 160M190 278Q178 230 192 176M30 128Q50 90 54 74M268 128Q252 96 246 76" style={{ stroke: c(82) }} strokeWidth="6" opacity=".5" />
        </g>
        <path d="M100 26Q150 62 200 26L192 22Q150 44 108 22Z" style={{ fill: c(26) }} /><path d="M97 27Q150 72 203 27" fill="none" style={{ stroke: c(34) }} strokeWidth="2" />
        <path d="M66 278Q150 288 234 278M12 126L52 145M288 126L248 145" fill="none" style={{ stroke: c(30) }} strokeWidth="1.500" strokeDasharray="4 3" opacity=".7" />
        <text x="150" y="158" textAnchor="middle" fontSize={fit(name, 46, 130)} fontWeight="700" fill="#fff">{name}</text>
      </>
    ),
    headphone: () => (
      <>
        <defs><Grad id={`${id}p`} stops={[[0, "#14161f"], [0.5, "#3a3e4d"], [1, "#0d0f16"]]} /></defs>
        <path d="M48 176C36 10 244 10 232 176" fill="none" stroke={u("t")} strokeWidth="26" strokeLinecap="round" />
        <path d="M67 128C76 40 204 40 213 128" fill="none" stroke="#1b1e29" strokeWidth="11" strokeLinecap="round" />
        <path d="M62 70Q140-2 218 70" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".4" />
        {[0, 1].map((i) => (
          <g key={i} transform={i ? "matrix(-1 0 0 1 280 0)" : undefined}>
            <rect x="40" y="120" width="13" height="70" rx="6" fill={u("m")} />
            <rect x="66" y="150" width="38" height="124" rx="19" fill={u("p")} />
            <path d="M78 146V278Q14 284 14 212T78 146Z" fill={u("g")} />
            <path d="M70 158V266Q28 268 28 212T70 158Z" fill={u("t")} /><path d="M38 188Q42 172 54 166" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7" />
          </g>
        ))}
      </>
    ),
    honey: () => (
      <>
        <defs>
          <Grad id={`${id}h`} stops={[[0, "#8f4a06"], [0.08, "#f6b63c"], [0.2, "#d9820f"], [0.5, "#ffc653"], [0.82, "#d57c0c"], [0.93, "#ffe3a1"], [1, "#8f4a06"]]} />
          <Grad id={`${id}v`} down stops={[[0, "#fff", 0.4], [0.35, "#fff", 0], [1, "#5a2a00", 0.4]]} />
        </defs>
        <path d="M22 56H168Q186 72 186 98V222Q186 250 158 250H32Q4 250 4 222V98Q4 72 22 56Z" fill={u("h")} />
        <path d="M22 56H168Q186 72 186 98V222Q186 250 158 250H32Q4 250 4 222V98Q4 72 22 56Z" fill={u("v")} />
        <rect x="14" y="2" width="162" height="50" rx="9" fill={u("t")} /><path d="M14 44H176" style={{ stroke: c(24) }} strokeWidth="3" opacity=".6" /><rect x="20" y="8" width="150" height="4" rx="2" fill="#fff" opacity=".35" />
        <path d="M4 112H186V212H4Z" fill="#fff" /><path d="M4 112H22V212H4ZM168 112H186V212H168Z" fill="#1c2030" opacity=".09" />
        <path d="M95 120l13 7.500v15L95 150l-13-7.500v-15Z" style={{ fill: c(46) }} />
        <text x="95" y="188" textAnchor="middle" fontSize={fit(name, 36, 120)} fontWeight="700" style={{ fill: c(30) }}>{name}</text>
        <path d="M16 86V104M174 86V104M16 222v8" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7" />
      </>
    ),
    cream: () => (
      <>
        <defs><Grad id={`${id}l`} stops={[[0, "#fff"], [1, "#e6e9f1"]]} /></defs>
        <path d="M10 46V98Q10 116 85 116T160 98V46Z" fill={u("g")} />
        <path d="M6 16V46Q6 62 85 62T164 46V16Z" fill={u("m")} /><ellipse cx="85" cy="16" rx="79" ry="14" fill={u("l")} />
        <path d="M22 70v26" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".6" />
        <text x="85" y="97" textAnchor="middle" fontSize={fit(name, 24, 90)} fontWeight="600" style={{ fill: c(24) }}>{name}</text>
      </>
    ),
  };
  return (
    <svg className={`product ${className ?? ""}`} data-kind={kind} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <defs>
        <Grad id={`${id}g`} stops={glass} /><Grad id={`${id}m`} stops={metal} /><Grad id={`${id}c`} stops={cap} /><Grad id={`${id}t`} stops={cloth} />
        <filter id={`${id}b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
      </defs>
      {kind !== "tshirt" && <ellipse cx={w * 0.54} cy={h - 1} rx={w * 0.5} ry="8" style={{ fill: c(18, 0.5) }} opacity=".45" filter={u("b")} />}
      {art[kind]()}
    </svg>
  );
}

/** A product standing on a white studio plinth. */
export function OnPlinth({ kind, name, tall = 160, className }: { kind: ProductKind; name: string; tall?: number; className?: string }) {
  const id = useId();
  return (
    <div className={`on-plinth ${className ?? ""}`} data-kind={kind} aria-hidden="true">
      <Product kind={kind} name={name} />
      <svg viewBox={`0 0 280 ${tall}`}>
        <defs><Grad id={`${id}a`} stops={[[0, "#e4e7ee"], [0.3, "#fbfcfe"], [0.75, "#c9cedb"], [1, "#bfc5d3"]]} /><Grad id={`${id}b`} stops={[[0, "#fff"], [1, "#eef0f6"]]} /></defs>
        <path d={`M0 22V${tall}H280V22Z`} fill={`url(#${id}a)`} /><ellipse cx="140" cy="22" rx="140" ry="22" fill={`url(#${id}b)`} />
      </svg>
    </div>
  );
}
