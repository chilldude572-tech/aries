# ARIES® website
Next.js 14 (App Router) + React + TypeScript. Plain CSS with design tokens. No UI library, no CMS, no builder lock-in.

## Structure
```
src/app/          routes (home, work, work/[slug], services, about, contact, api/contact, sitemap, robots, icon.svg)
src/components/   Header, Footer, Button, ProjectCard, ProjectVisual, HeroStage, Reveal, ContactForm, Logo
src/data/         site.ts (copy, nav, contact, socials), services.ts, projects.ts
src/lib/contact/  validate.ts (shared) and send.ts (email provider)
src/styles/       globals.css (tokens at the top)
public/           images, projects, branding, mockups, fonts
```
## Install and run
`npm install` then `npm run dev` (http://localhost:3000). Checks: `npm run typecheck`, `npm run build`.

## Edit content
- Text, nav, email, socials, About copy, form options: `src/data/site.ts`. Socials with an empty `url` are hidden.
- Services: `src/data/services.ts`.
- Portrait: put a file in `public/images/` and set `about.portrait` in `site.ts`.

## Projects
Edit the array in `src/data/projects.ts`. **Add** = copy an object and change `slug` (the URL) and fields. **Remove** = delete it. **Reorder** = move it; order is the display order. `featured: true` shows it on the home page (first four). Case studies are generated from `sections`; add `outcomes` only for genuine results. Keep `concept: true` for self-initiated work.

## Images
Put files in `public/projects/<slug>/` (e.g. `cover.jpg`) and set `visual.image: '/projects/<slug>/cover.jpg'`. Without `image`, built-in abstract artwork is shown (see `ProjectVisual.tsx`). Next.js serves optimised AVIF/WebP automatically. Use descriptive `alt` text.

## Colours, type, spacing
- Colours, sizes, spacing, widths, easing: tokens in `:root` at the top of `src/styles/globals.css`.
- Fonts: `src/app/layout.tsx` (Archivo + Instrument Serif via `next/font`, self-hosted at build).
- Breakpoints: `48rem` (tablet) and `64rem` (desktop) in `globals.css`.

## Contact form
`POST /api/contact` validates (same rules as the client), blocks bots with a honeypot, then calls `src/lib/contact/send.ts` (Resend). Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`. Keys stay server-side. With no key, the form shows an error and an email fallback. To change provider, edit only `send.ts`. Verify your sender domain with Resend before production.

## Build and deploy
`npm run build && npm start`. Push to GitHub, import into Vercel (or any Node host), set the environment variables, set `NEXT_PUBLIC_SITE_URL` to your domain, then connect the domain.

## Status
Not yet installed, built or browser-tested by the author of this scaffold. Run `npm install && npm run typecheck && npm run build` first and fix anything reported.
