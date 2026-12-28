# Arshia Mosayebi — Academic & Engineering Portfolio

Personal academic and software engineering portfolio built to support MSc applications and showcase projects on GitHub.

Live site target: **[https://arshimo0.github.io/](https://arshimo0.github.io/)**

## Tech Stack

- **Framework:** React 19 + Vite 8 + TypeScript 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` with CSS-first `@theme` tokens)
- **Icons:** Lucide React + minimal inline SVG social icons
- **Typography:** Inter (body/headings) & JetBrains Mono (technical tags & metrics)
- **Quality:** ESLint (flat config), Prettier (`prettier-plugin-tailwindcss`), strict `tsc` checks
- **Deployment:** GitHub Pages via GitHub Actions

## Features

- Minimalist light/dark theme toggle (defaults to OS preference, persists choice in `localStorage`, flash-free initialization)
- Single source of truth data layer in `src/data/portfolio.ts`
- Responsive sticky navigation with keyboard-accessible mobile drawer (`Escape` to close)
- Academic honors highlight (GPA, Top 20% rank, degree credit progress bar)
- Category-filterable research & engineering project cards with safe GitHub/demo link handling
- Ready-to-uncomment B.Sc. thesis entry template
- SEO meta tags, Open Graph, Twitter Card, canonical URL, and JSON-LD `Person` schema
- Accessible skip-link, semantic landmarks, `tabular-nums`, `focus-visible` outlines, and `prefers-reduced-motion` support

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD workflow
├── public/
│   ├── favicon.svg                # Minimal AM monogram favicon
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── layout/                # Container, Navbar, Footer, Layout
│   │   ├── sections/              # Hero, About, Education, Experience, Projects, Skills
│   │   └── ui/                    # Badge, SectionHeader, SocialIcons
│   ├── data/portfolio.ts          # All portfolio content (edit here)
│   ├── hooks/useTheme.ts          # Light/dark mode state & OS sync
│   ├── types/portfolio.ts         # TypeScript interfaces
│   ├── App.tsx
│   ├── index.css                  # Tailwind v4 @theme tokens & base rules
│   └── main.tsx
├── index.html                     # SEO metadata, fonts, theme init script
└── vite.config.ts
```

## Updating Content

All personal, academic, experience, project, and skill data lives in **`src/data/portfolio.ts`**. You should not need to edit UI components for routine updates:

1. **Add your CV PDF:** Place your compiled PDF at `public/Arshia_Mosayebi_CV.pdf` (matches `cvUrl` in `src/data/portfolio.ts`).
2. **Add GitHub repository URLs:** Replace `repoUrl: undefined` on each project in `src/data/portfolio.ts` with its published GitHub URL (and optionally `demoUrl` for papers, slides, or demos).
3. **Add your B.Sc. thesis:** Uncomment the thesis template block at the bottom of the `projects` array in `src/data/portfolio.ts` and fill in your title, advisor, and links.
4. **Refine research interests:** Update the `research` object in `src/data/portfolio.ts` as you target specific MSc labs and supervisors.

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
npm run build        # Typecheck and build production bundle to dist/
npm run preview      # Preview production build locally
```

## Deploying to GitHub Pages

1. Create or push this repository as **`Arshimo0/Arshimo0.github.io`** on the `main` branch.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push to `main` (or manually trigger **Actions → Deploy to GitHub Pages → Run workflow**).

The workflow runs formatting, linting, typechecking, and the production build before publishing `dist/` to GitHub Pages.
