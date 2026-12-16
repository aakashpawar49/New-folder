# Aakash Pawar — Portfolio

Personal portfolio of Aakash Pawar, full-stack software engineer. The page is laid out as a component data sheet: a title band, ruled tables, a plotted before/after figure and a block diagram for each featured project.

**Live:** https://portfolio-three-alpha-64bztk8gkp.vercel.app/

Built with React 19, Vite and Tailwind CSS v4. Type is [Archivo](https://fonts.google.com/specimen/Archivo), self-hosted through `@fontsource-variable/archivo` with its width axis. There is no animation library: the few movements on the page are CSS.

## Getting started

Requires Node.js 20.19+ or 22.12+ (Vite 7).

```bash
npm install
npm run dev       # dev server at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint      # ESLint
```

## Project structure

```
.
├── index.html              # HTML shell: meta tags, favicon
├── public/                 # Copied as-is to the site root
│   ├── favicon.svg
│   └── assets/AakashPawar_Resume.pdf   # served at /assets/AakashPawar_Resume.pdf
└── src/
    ├── main.jsx            # Entry point; imports the font and the stylesheet
    ├── App.jsx             # Page composition: header, sections in order, footer
    ├── styles/
    │   └── index.css       # Tailwind import, theme tokens (@theme), component styles
    ├── data/               # All site content: edit these to update text
    │   ├── profile.js      #   name, description, features, figure data, experience, education, links
    │   ├── projects.js     #   projects (isMajor: true = full sheet with a block diagram)
    │   ├── skills.js       #   skill groups
    │   └── achievements.js #   hackathons and certifications
    ├── sections/           # One folder per page section, with its private components
    │   ├── front/          #   FrontPage.jsx (title band, features, description), PerformanceFigure.jsx
    │   ├── experience/     #   Experience.jsx
    │   ├── projects/       #   Projects.jsx, ProjectSheet.jsx
    │   ├── skills/         #   Skills.jsx
    │   ├── education/      #   Education.jsx
    │   ├── recognition/    #   Recognition.jsx
    │   └── contact/        #   Contact.jsx
    ├── components/         # Shared components, used by more than one section
    │   ├── layout/         #   Header, Footer
    │   └── ui/             #   SectionBar, RecordHead, BlockDiagram, FitText, RichText, XRef
    ├── hooks/              # useActiveSection
    └── lib/                # Small shared helpers (reference-code ranges, repository links)
```

### Conventions

- **Content lives in `src/data/`.** Sections read from these files, so most text changes never touch a component. Keep it in step with the résumé PDF.
- **Every record has a reference code** (`A1`, `E1`, `P2`, `S3` ...) in its data. The code is the element's `id`, so `<XRef code="P2" />` links to it and the record is highlighted on arrival.
- **Measured results are highlighted.** In data strings, `**double asterisks**` mark emphasis; a phrase holding a percentage or a count in the thousands is drawn with the highlighter, anything else in bold.
- **Block diagrams are data.** A featured project's `diagram` lists its tiers and nodes; list only what the project actually used.
- **Imports use the `@/` alias** for `src/`, e.g. `import SectionBar from '@/components/ui/SectionBar'` (configured in `vite.config.js` and `jsconfig.json`).
- **A component used by one section lives in that section's folder.** Move it to `components/` once a second section needs it.
- **Components are PascalCase `.jsx`; hooks are `useX.js`; folders are lowercase.**
- **Theme colours and the font are CSS tokens** in `src/styles/index.css` (`@theme`), used as Tailwind classes such as `bg-paper`, `text-ink`, `bg-mark`, `text-dim`. Tailwind v4 does not read a `tailwind.config.js`.
- **The revision shown on the page** ("Rev. December 2026") is the month of the build, set in `vite.config.js`.
- **Motion respects `prefers-reduced-motion`**, and the page has a print stylesheet.

## Branches and deployment

| Branch        | Purpose                                                    |
| ------------- | ---------------------------------------------------------- |
| `main`        | Production. Every push deploys to Vercel.                  |
| `development` | Day-to-day work. Merge into `main` when ready to release.  |

Vercel builds with `npm run build` and serves `dist/`. The project's **Root Directory** setting must be the repository root (`./`).
