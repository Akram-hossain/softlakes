"use client";
import { useEffect } from "react";

/** Touch the page and the water answers: a ring on every tap, and a trail behind the mouse over open water. */
export function Ripples() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0, y = 0, at = 0;
    const ring = (e: PointerEvent, small: boolean) => {
      const r = document.createElement("i");
      r.className = small ? "ripple small" : "ripple";
      r.style.left = `${e.clientX}px`;
      r.style.top = `${e.clientY}px`;
      r.addEventListener("animationend", () => r.remove());
      document.body.append(r);
    };
    const down = (e: PointerEvent) => ring(e, false);
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.timeStamp - at < 130 || Math.hypot(e.clientX - x, e.clientY - y) < 46) return;
      if (!(e.target as Element).closest?.("[data-water]")) return;
      x = e.clientX; y = e.clientY; at = e.timeStamp;
      ring(e, true);
    };
    addEventListener("pointerdown", down, { passive: true });
    addEventListener("pointermove", move, { passive: true });
    return () => { removeEventListener("pointerdown", down); removeEventListener("pointermove", move); };
  }, []);
  return null;
}
