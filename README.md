# Softlakes website

Next.js static site. Bangla is the default (`/`), English lives at `/en/`.

- `npm run dev` starts it locally.
- `npm run build` writes the finished site to `out/`. Upload that folder to any host.

## Where to change things

| What | File |
| --- | --- |
| Phone, WhatsApp, email, domain | `src/lib/site.ts` |
| All Bangla text | `src/content/bn.ts` |
| All English text | `src/content/en.ts` |
| Projects (real ones have a link and screenshots in `public/projects/`; samples are drawn) | `src/content/projects.ts` |
| Colours and layout | `src/app/globals.css` |
| Product drawings (perfume, T-shirt, headphones, honey, cream) | `src/components/product.tsx` |
| Drawn phone, website, chat and dashboard screens | `src/components/screens.tsx` |
| "See your store" builder | `src/components/BrandBuilder.tsx` |
| Fonts | `src/fonts/` |
| Logo files | `public/brand/` |
| Share images | `public/og/` |
