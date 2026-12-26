"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";

/** Point at a service and its screen comes up beside the list. On phones every screen sits under its own text. */
export function ServiceExplorer({ items }: { items: { id: string; name: string; short: string; href: string; screen: ReactNode }[] }) {
  const [on, setOn] = useState(items[0].id);
  return (
    <ul className="explorer">
      {items.map((s) => (
        <li key={s.id} data-on={on === s.id} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(s.id)} onFocus={() => setOn(s.id)}>
          <Link href={s.href}><h3>{s.name}</h3><p>{s.short}</p></Link>
          <div className="pic">{s.screen}</div>
        </li>
      ))}
    </ul>
  );
}
