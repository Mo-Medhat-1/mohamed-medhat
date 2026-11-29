# Static Portfolio Architecture

The application is a client-only static portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and React Router. It is deployed as static files on Vercel and does not require a database, authentication, API keys, or server runtime.

## Data Flow

The homepage is fully local. Personal information lives in `src/constants/fallback-data.ts`, while section content lives in `src/data/portfolio.ts` and is exposed through `src/hooks/use-portfolio-data.ts`. These modules are bundled with the React app, so initial render requires no network requests or environment variables.

## Project Structure

```text
public/               # Static CV PDF, icons, robots.txt, and sitemap.xml
src/
├── components/       # Layout, portfolio sections, and reusable UI
├── constants/        # Local personal information
├── data/             # Typed portfolio section content
├── hooks/            # Theme and static portfolio data hooks
├── pages/            # Homepage and 404 page
├── types/            # Shared TypeScript interfaces
└── utils/            # Styling utilities
```

## Contact Flow

The contact form validates fields locally with Zod, displays status feedback via Sonner toasts, and opens a prefilled `mailto:` message. No form submissions are stored on a server.

## Deployment & CI

- **CI (`.github/workflows/ci.yml`)**: Runs `pnpm install --frozen-lockfile`, `pnpm exec tsc --noEmit`, `pnpm lint`, and `pnpm build` on pushes and pull requests to `main`.
- **Production (`vercel.json`)**: Builds with `pnpm build` into `dist/`, configures security and static asset caching headers, and rewrites SPA routes to `/index.html`.
