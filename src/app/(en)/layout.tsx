import type { Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Shell } from "@/components/Shell";
import { baseMeta } from "@/lib/seo";
import "../globals.css";

// All fonts are open licence (SIL OFL) and hosted here. Each language preloads only its own.
const display = localFont({ src: "../../fonts/funnel-display.woff2", weight: "300 800", variable: "--font-display", display: "swap", preload: true });
const text = localFont({ src: "../../fonts/funnel-sans.woff2", weight: "300 800", variable: "--font-text", display: "swap", preload: true });
// Just ৳ and the word বাংলা, so English pages skip the big Bangla file unless someone types Bangla.
const mini = localFont({ src: "../../fonts/anek-bangla-mini.woff2", weight: "400 700", variable: "--font-mini", display: "swap", preload: false, adjustFontFallback: false });
const bengali = localFont({
  src: "../../fonts/anek-bangla-bengali.woff2", weight: "400 700", variable: "--font-bengali", display: "swap", adjustFontFallback: false, preload: false,
  declarations: [{ prop: "unicode-range", value: "U+0964-0965, U+0980-0983, U+0985-098C, U+098F-0990, U+0993-09A8, U+09AA-09B0, U+09B2, U+09B6-09B9, U+09BC-09C4, U+09C7-09C8, U+09CB-09CE, U+09D7, U+09DC-09DD, U+09DF-09E3, U+09E6-09F3, U+09F7-09FA, U+09FC, U+200C-200D, U+20B9, U+25CC" }],
});

export const metadata = baseMeta;
export const viewport: Viewport = { themeColor: "#F5F9FF" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mini.variable} ${bengali.variable}`}>
      <Shell lang="en">{children}</Shell>
    </html>
  );
}
