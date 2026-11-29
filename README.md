# Mohamed Medhat — AI Engineer Portfolio

<div align="center">

[![Live Demo](https://img.shields.io/badge/Live%20Demo-mo--medhat.vercel.app-2563EB?style=for-the-badge&logo=vercel&logoColor=white)](https://mo-medhat.vercel.app)
[![CI Status](https://img.shields.io/github/actions/workflow/status/Mo-Medhat-1/mohamed-medhat/ci.yml?branch=main&style=for-the-badge&label=CI&logo=githubactions&logoColor=white)](https://github.com/Mo-Medhat-1/mohamed-medhat/actions)
[![React](https://img.shields.io/badge/React%2018-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript%205-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite%205-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS%203-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

<p align="center">
  A high-performance, fully static personal portfolio website for <b>Mohamed Medhat</b> — AI Engineer and Machine Learning Specialist.
</p>

[**Explore Live Website »**](https://mo-medhat.vercel.app)

</div>

---

## 🌟 Highlights & Features

- **⚡ 100% Static & Blazing Fast:** Zero external database calls, zero backend servers, and zero runtime API latency. Loads instantly and runs seamlessly everywhere.
- **🎨 Modern Aesthetic:** Intentional blue-accented typography and dark/light mode toggle with local storage persistence and system preference detection.
- **✨ Accessible Micro-Interactions:** Micro-animations powered by **Framer Motion**, fully respectful of `prefers-reduced-motion` settings.
- **📱 Fully Responsive:** Adaptive layout tested on mobile, tablet, and desktop viewports.
- **💼 Showcases Real Work:**
  - **Flagship Project:** MotivAI (Full-Stack AI Application & Graduation Project) with demo links.
  - **AI Demos:** AI Roadmap Generator & E-commerce Generative AI Chatbot hosted on Hugging Face Spaces.
  - **Career & Community:** Timeline views for Professional Experience, Internships (DEPI, NTI), Academic Degree, Certifications, and IEEE Leadership journey.
- **📬 Contact Integration:** Client-validated contact form using **Zod** and interactive toasts via **Sonner**, opening prefilled `mailto:` drafts without requiring private mail server credentials.
- **🔍 SEO & Security Ready:** Full Open Graph & Twitter Cards metadata, `sitemap.xml`, clean `robots.txt`, and production HTTP security headers (`nosniff`, `DENY`, `strict-origin-when-cross-origin`).

---

## 🛠️ Tech Stack

| Domain | Technologies |
| :--- | :--- |
| **Core Framework** | [React 18](https://react.dev/) & [TypeScript 5](https://www.typescriptlang.org/) |
| **Bundler & Tooling** | [Vite 5](https://vitejs.dev/), [pnpm](https://pnpm.io/) |
| **Styling & Design** | [Tailwind CSS 3](https://tailwindcss.com/), `tailwind-merge`, `clsx` |
| **Motion & Animation** | [Framer Motion 12](https://motion.dev/) |
| **Icons & Notifications** | [Lucide React](https://lucide.dev/), [Sonner](https://sonner.emilkowal.ski/) |
| **Validation & Routing** | [Zod 3](https://zod.dev/), [React Router 6](https://reactrouter.com/) |
| **CI / CD Pipeline** | [GitHub Actions](https://github.com/features/actions) |
| **Static Hosting** | [Vercel](https://vercel.com/) Edge Network |

---

## 📂 Project Architecture

```text
mohamed-medhat/
├── .github/
│   └── workflows/
│       └── ci.yml             # GitHub Actions CI (Typecheck, Lint, Build)
├── docs/
│   └── ARCHITECTURE.md        # Architectural documentation and design principles
├── public/
│   ├── cv/                    # Downloadable PDF Resume
│   ├── ieee-logo.svg          # IEEE BNS Branch Logo
│   ├── profile-illustration.png
│   ├── robots.txt             # Web crawler configuration
│   └── sitemap.xml            # Search engine sitemap
├── src/
│   ├── components/
│   │   ├── layout/            # Navbar, Footer, ScrollProgress
│   │   ├── portfolio/         # Hero, About, Projects, Skills, Experience, Education, etc.
│   │   └── ui/                # Reusable UI elements (SectionHeader)
│   ├── constants/
│   │   └── fallback-data.ts   # Core bio, contacts, and personal links
│   ├── data/
│   │   └── portfolio.ts       # Typed content (Projects, Skills, Certifications, Volunteer)
│   ├── hooks/                 # Theme and data access hooks
│   ├── pages/                 # Index (Home) and NotFound (404)
│   ├── types/                 # Central TypeScript interfaces
│   ├── utils/                 # Classname utility helpers
│   ├── App.tsx                # App root with ThemeProvider & Sonner Toaster
│   └── main.tsx               # DOM mount point
├── vercel.json                # Vercel deployment config, security headers & caching
└── package.json               # Dependencies and scripts
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have **Node.js** (v20+) and **pnpm** installed:

```sh
corepack enable
corepack prepare pnpm@latest --activate
```

### Installation

1. Clone the repository:
   ```sh
   git clone https://github.com/Mo-Medhat-1/mohamed-medhat.git
   cd mohamed-medhat
   ```

2. Install dependencies:
   ```sh
   pnpm install
   ```

3. Start the local development server:
   ```sh
   pnpm dev
   ```

4. Open [http://localhost:8080](http://localhost:8080) in your browser.

---

## 🧪 Quality Assurance & Build

The codebase is strictly typed and linted. Run the validation suite locally before committing:

```sh
# Typecheck TypeScript without emitting
pnpm exec tsc --noEmit

# Run ESLint checks
pnpm lint

# Compile production bundle into dist/
pnpm build

# Preview production build locally
pnpm preview
```

---

## ✏️ Customizing Portfolio Content

All content is structured and centralized in clean TypeScript modules:

- **Personal Info & Socials:** Edit [src/constants/fallback-data.ts](src/constants/fallback-data.ts) to update your name, title, bio, email, and social profiles.
- **Portfolio Details:** Edit [src/data/portfolio.ts](src/data/portfolio.ts) to update or add Skills, Projects, Experience, Education, Certifications, and Volunteer history.
- **Assets & Resume:** Replace files in [public/](public/) (e.g., `public/cv/Mohamed Medhat.pdf` or `public/profile-illustration.png`).

---

## 📄 License

This project is personal intellectual property of **Mohamed Medhat**. Feel free to use the code as inspiration for your own portfolio.
