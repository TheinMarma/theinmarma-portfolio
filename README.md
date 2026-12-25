# Thein Marma — Portfolio

Personal portfolio for a WordPress developer and SaaS builder based in Bangladesh. Built with Next.js App Router, React, TypeScript, Tailwind CSS, and npm.

## Development

Requires Node.js 20.9 or newer (Node.js 24 recommended).

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Production

```sh
npm run build
npm run typecheck
npm start
```

The production build exports to `out/`. `npm start` serves the static export locally.

For static hosting, use `npm ci` to install dependencies, `npm run build` as the build command, and `out` as the publish directory. Upload the contents of `out/`, not the source folder or `node_modules/`. No environment variables or backend server are required. The Node version is pinned in `.nvmrc`.

The existing Sites deployment uses `.openai/hosting.json`; preserve its project ID. Its audience remains private until explicitly changed in Sites. Pages are indexable for public hosting, but private access still prevents public discovery.

`node_modules/`, `.next/`, `out/`, and `*.tsbuildinfo` are generated and ignored by Git. Keep the lockfile for reproducible installs and the font license files for redistribution.

## Editing

- `data/portfolio.ts` — profile, about copy, products, selected work, experience, technologies, social links, and contact details.
- `app/(portfolio)/page.tsx` — portfolio sections and contact layout.
- `components/` — shared navigation, profile, cards, and social links.
- `components/product-demos/` — the short animations on the Whatisdue and aaine cards. A product is matched to its animation by title in `components/content-card.tsx`.
- `components/stageshow/` — the MIT-licensed animation kit those demos use.
- `app/layout.tsx` — metadata and footer.
- `app/globals.css` — Tailwind theme and global styles.
- `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png` — circular profile-photo favicon and its fallbacks.
- `app/portrait.webp`, `public/thein-marma.jpg` — the profile photo at display size and for search engines, made from `app/TheinMarma Profile.png`.
- `public/assets/` — Whatisdue and aaine SVG icons.
- `components/dynamic-year.tsx` — browser-updated copyright year and experience counts. The experience start year is configured in `data/portfolio.ts` (currently 2022).
- `app/fonts/` — self-hosted IBM Plex Sans and IBM Plex Mono, loaded through `next/font/local`, with their licenses.

Get in Touch opens an email to hello@theinmarma.com. The Contact section also includes the alternate email and Upwork profile.
# Thein-Marma

## SEO

- `siteUrl` in `data/portfolio.ts` sets the public address used by canonical links, `robots.txt`, the sitemap and social previews.
- `app/sitemap.ts` lists the public pages; add new ones there. Give each new page its own `title`, `description`, `alternates.canonical` and `openGraph` (spread `openGraphDefaults`, then set `url`).
- `components/structured-data.tsx` describes you to search engines from the same data the page shows.
- `public/social-card.png` is the image shown when a link is shared (1200 × 630), set in `data/seo.ts`.

## Online CV

`/cv/` is a standalone CV without the portfolio navigation or footer. The content and styling live in `app/cv/page.tsx` and `app/cv/cv.module.css`; shared experience, projects, skills, and contact details come from `data/portfolio.ts`. The portfolio shell lives in `app/(portfolio)/layout.tsx`. The CV is one continuous white page with no header, footer, or separate paper sheets. It includes responsive and A4 print styles. Use the browser’s Print command to save a PDF, disabling browser-added headers and footers.
