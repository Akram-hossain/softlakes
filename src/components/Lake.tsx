/** Drawn lake scenery. Purely decorative, so screen readers skip it. Files are in public/lake. */
type Name = "shore" | "reeds-a" | "reeds-b" | "kingfisher" | "lily-side" | "pads-a" | "pads-b" | "fish" | "bed" | "stone-1" | "stone-2" | "stone-3" | "stone-4";
const size: Record<Name, [number, number]> = {
  shore: [1680, 230], "reeds-a": [300, 460], "reeds-b": [300, 460], kingfisher: [120, 150], "lily-side": [300, 70], "pads-a": [560, 420], "pads-b": [420, 320],
  fish: [620, 260], bed: [1680, 260], "stone-1": [300, 140], "stone-2": [300, 140], "stone-3": [300, 140], "stone-4": [300, 140],
};

export function Art({ name, className = "", now = false }: { name: Name; className?: string; /** In view on arrival. */ now?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element -- small SVG files, nothing to optimise
  return <img className={`art ${name.replace(/-\d$/, "")} ${className}`} src={`/lake/${name}.svg`} width={size[name][0]} height={size[name][1]} alt="" loading={now ? "eager" : "lazy"} decoding="async" />;
}

/** Sits behind a section's content and keeps the scenery from widening the page. */
export const Decor = ({ children, className = "" }: { children?: React.ReactNode; className?: string }) => <div className={`decor ${className}`} aria-hidden="true">{children}</div>;
