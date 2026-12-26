import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Shell } from "@/components/Shell";
import { copy } from "@/content";
import "./globals.css";

const display = localFont({ src: "../fonts/funnel-display.woff2", weight: "300 800", variable: "--font-display", display: "swap", preload: true });
const text = localFont({ src: "../fonts/funnel-sans.woff2", weight: "300 800", variable: "--font-text", display: "swap", preload: true });
const bengali = localFont({
  src: "../fonts/anek-bangla-bengali.woff2", weight: "400 700", variable: "--font-bengali", display: "swap", adjustFontFallback: false, preload: false,
  declarations: [{ prop: "unicode-range", value: "U+0964-0965, U+0980-0983, U+0985-098C, U+098F-0990, U+0993-09A8, U+09AA-09B0, U+09B2, U+09B6-09B9, U+09BC-09C4, U+09C7-09C8, U+09CB-09CE, U+09D7, U+09DC-09DD, U+09DF-09E3, U+09E6-09F3, U+09F7-09FA, U+09FC, U+200C-200D, U+20B9, U+25CC" }],
});

export const metadata = { title: "Page not found | Softlakes", robots: { index: false } };

export default function NotFound() {
  const { bn, en } = copy;
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${bengali.variable}`}>
      <Shell lang="en">
        <main id="main" className="wrap page-head missing">
          <h1>{en.notFound.title}</h1>
          <p>{en.notFound.text}</p>
          <p lang="bn">{bn.notFound.text}</p>
          <div className="actions"><a className="btn" href="/">{en.notFound.back}</a><a className="btn ghost" lang="bn" href="/bn/">{bn.notFound.back}</a></div>
        </main>
        <Footer lang="en" cta={false} />
      </Shell>
    </html>
  );
}
