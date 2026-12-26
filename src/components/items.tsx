import type { ItemKind } from "@/content";

/** The imaginary shop's furniture. Colour follows --p, wood follows --w. */
const art: Record<ItemKind, React.ReactNode> = {
  chair: (
    <>
      <path d="M46 70 34 104M88 70l12 34" stroke="var(--w)" strokeWidth="5" strokeLinecap="round" />
      <path d="M28 20c4 28 8 40 24 44h44" stroke="var(--p)" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M31 19c4 25 8 34 23 38h42" stroke="#fff" strokeOpacity=".28" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M46 42h40c5 0 7 3 7 8v14" stroke="var(--w)" strokeWidth="5" strokeLinecap="round" fill="none" />
    </>
  ),
  lamp: (
    <>
      <path d="m30 56-16 46h92L90 56Z" fill="#ffd98a" opacity=".32" />
      <path d="M60 54v46" stroke="var(--w)" strokeWidth="5" /><rect x="40" y="98" width="40" height="7" rx="3.500" fill="var(--w)" />
      <path d="M26 56a34 34 0 0 1 68 0Z" fill="var(--p)" /><path d="M36 50a25 25 0 0 1 17-19" stroke="#fff" strokeOpacity=".45" strokeWidth="4" strokeLinecap="round" fill="none" />
    </>
  ),
  stool: (
    <>
      <path d="M40 46 30 104M80 46l10 58M36 80h48" stroke="var(--w)" strokeWidth="5.500" strokeLinecap="round" />
      <rect x="24" y="34" width="72" height="14" rx="7" fill="var(--p)" /><path d="M32 39h40" stroke="#fff" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  vase: (
    <>
      <path d="M60 40C58 26 50 16 38 10M60 40c2-16 12-26 24-29M60 42V8" stroke="var(--w)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="36" cy="10" r="6" fill="#ffd98a" /><circle cx="86" cy="11" r="6" fill="#ffd98a" /><circle cx="60" cy="8" r="6" fill="#ffd98a" />
      <path d="M49 38h22c0 12 17 18 17 38 0 18-11 28-28 28S32 94 32 76c0-20 17-26 17-38Z" fill="var(--p)" /><path d="M42 70c1-8 6-12 10-17" stroke="#fff" strokeOpacity=".4" strokeWidth="4" strokeLinecap="round" fill="none" />
    </>
  ),
};

export const Item = ({ kind }: { kind: ItemKind }) => <svg className={`item item-${kind}`} viewBox="0 0 120 112" fill="none">{art[kind]}</svg>;
