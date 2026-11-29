# Mohamed Medhat Portfolio

A static portfolio website for Mohamed Medhat, showcasing work in data analysis, machine learning, and AI engineering.

Live site: https://mo-medhat.vercel.app

## Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- React Router
- Vercel static hosting

## Features

- Responsive portfolio homepage with dark/light theme
- Fully static local portfolio data with zero backend or database dependencies
- Validated contact form that opens a prefilled email (`mailto:`)
- Static assets, SEO metadata, `robots.txt`, and `sitemap.xml`

## Development

```sh
pnpm install
pnpm dev
```

The development server runs at `http://localhost:8080`.

## Verification & Production Build

```sh
pnpm exec tsc --noEmit
pnpm lint
pnpm build
pnpm preview
```

The project does not require `.env` values, Supabase, authentication, AI keys, or a backend server.
Edit personal details in `src/constants/fallback-data.ts`, section content in `src/data/portfolio.ts`, and static files in `public/`.
