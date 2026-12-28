# Arshia Mosayebi — Academic & Engineering Portfolio

Personal academic and software engineering portfolio built to support MSc applications and showcase projects on GitHub.

Live site target: **[https://arshimo0.github.io/](https://arshimo0.github.io/)**

## Tech Stack

- **Framework:** React 19 + Vite 8 + TypeScript 6
- **Routing:** React Router DOM (`BrowserRouter` with `dist/404.html` SPA fallback for GitHub Pages)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` with CSS-first `@theme` tokens)
- **Icons:** Lucide React + minimal inline SVG social icons
- **Typography:** Inter (body/headings) & JetBrains Mono (technical tags & metrics)
- **Quality:** ESLint (flat config), Prettier (`prettier-plugin-tailwindcss`), strict `tsc` checks
- **Deployment:** GitHub Pages via GitHub Actions

## Pages & Features

- **Persistent Academic Sidebar:** Sticky left profile card on desktop (compact header on mobile) with profile photo (`/profile.jpg`, `AM` monogram fallback), location, affiliation, Email, GitHub, LinkedIn, and Telegram.
- **About (`/`):** Concise overview, academic highlight (GPA & Top 20% rank), research interests, and quick links to CV, Projects, and Experience.
- **Web CV (`/cv`):** Clean web-based CV ordered as Education, Research Interests, Research Experience, Projects, Experience, Technical Skills, and Languages.
- **Projects (`/projects`):** Filterable project index with category counts, tech tags, GitHub links, and navigation to detail pages.
- **Project Details (`/projects/:slug`):** Full breakdown (overview, architecture & approach, key highlights, tech stack, repository link) plus Previous / Next project navigation.
- **Experience (`/experience`):** Dedicated timeline page for industry internship and teaching assistant roles.
- **Theme & Accessibility:** Flash-free Light/Dark mode toggle (OS default + `localStorage`), semantic landmarks, keyboard skip-link, `tabular-nums`, and `prefers-reduced-motion` support.

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD workflow
├── public/
│   ├── favicon.svg                # Minimal AM monogram favicon
│   ├── profile.jpg                # Profile portrait
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── layout/                # Container, Navbar, ProfileSidebar, Footer, Layout, ScrollToTop
│   │   └── ui/                    # Badge, PageHeader, SocialIcons
│   ├── data/portfolio.ts          # Single source of truth for all content
│   ├── hooks/useTheme.ts          # Light/dark mode state & OS sync
│   ├── pages/                     # About, CV, Projects, ProjectDetail, Experience, NotFound
│   ├── types/portfolio.ts         # TypeScript interfaces
│   ├── App.tsx                    # Client-side route definitions
│   ├── index.css                  # Tailwind v4 @theme tokens & base rules
│   └── main.tsx
├── index.html                     # SEO metadata, fonts, theme init script
└── vite.config.ts                 # Vite config + GitHub Pages 404.html SPA fallback plugin
```

## Updating Content

All personal, academic, research, experience, project, skill, and language data lives in **`src/data/portfolio.ts`**:

1. **Telegram handle:** Replace the placeholder URL in `personal.links.telegram`.
2. **Profile photo:** Located at `public/profile.jpg` (automatically falls back to the `AM` monogram if unavailable).
3. **GitHub repository URLs:** Replace `repo: undefined` inside each project's `links` object (and optionally add `demo`).
4. **B.Sc. thesis:** Uncomment the thesis template block inside `projects` when ready.
5. **Research & Languages:** Update `research`, `researchExperience`, and `languages` (e.g., adding advisor details or official English test scores).

## Local Development

```bash
npm install
npm run dev          # Start local dev server
```

### Quality Checks & Build

```bash
npm run format       # Format with Prettier (+ Tailwind class sorting)
npm run format:check # Verify formatting
npm run lint         # Run ESLint
npm run typecheck    # Run TypeScript checks without emitting
npm run build        # Typecheck, build to dist/, and generate dist/404.html
npm run preview      # Preview production build locally
```

## Deploying to GitHub Pages

1. Push to the `main` branch of **`Arshimo0/Arshimo0.github.io`**.
2. Ensure **Settings → Pages → Source** is set to **GitHub Actions**.
3. The workflow validates formatting, lint, types, builds `dist/` (including `dist/404.html` for direct deep-link SPA routing), and deploys to GitHub Pages.
