# Softlakes website

Next.js static site. English is the default (`/`), Bangla lives at `/bn/`.

- `npm run dev` starts it locally.
- `npm run build` writes the finished site to `out/`. Upload that folder to any host.

## Where to change things

| What | File |
| --- | --- |
| Phone, WhatsApp, email, domain | `src/lib/site.ts` |
| All Bangla text | `src/content/bn.ts` |
| All English text | `src/content/en.ts` |
| Projects (real ones have a link and Bangla and English screenshots in `public/projects/`; samples are drawn) | `src/content/projects.ts` |
| Colours and layout | `src/app/globals.css` |
| Furniture drawings used inside the screens | `src/components/items.tsx` |
| Drawn store, POS, dashboard, inventory, search and chat screens | `src/components/screens.tsx` |
| Homepage opening with the waterline | `src/components/Hero.tsx` |
| Fonts | `src/fonts/` |
| Logo files | `public/brand/` |
| Share images | `public/og/` |
