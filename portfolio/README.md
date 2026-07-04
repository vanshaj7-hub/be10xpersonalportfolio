# Personal Portfolio Website

A multi-page portfolio built with Next.js, React, TypeScript, and Tailwind CSS — aligned to the design mockup in `docs/design-reference.png`.

## Pages

- `/` — Home (hero, stats, availability badge)
- `/about` — Bio, design philosophy, skills
- `/projects` — Featured project grid
- `/projects/[slug]` — Individual case studies
- `/skills` — Technical arsenal
- `/contact` — About card, skills, contact form
- `/resume` — Resume summary page

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customization

Edit personal details in [`data/site.ts`](data/site.ts) and project content in [`data/projects.ts`](data/projects.ts). Replace placeholder SVG images in `public/images/` with real photos and project screenshots.

## Contact Form

Sign up at [Formspree](https://formspree.io), create a form, and set `NEXT_PUBLIC_FORMSPREE_ID` in `.env.local`.

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Set environment variables:
   - `NEXT_PUBLIC_SITE_URL` — your production URL
   - `NEXT_PUBLIC_FORMSPREE_ID` — your Formspree form ID
4. Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/portfolio)

## Design Reference

See [`docs/design-reference.png`](docs/design-reference.png) for the authoritative visual mockup.

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
