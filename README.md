# VASU.GOLI — Portfolio

A compact, monochrome personal portfolio designed as a left-aligned editorial document in a `640px` column, with light/dark theming, dotted-leader rows, self-hosted monospace italics, and subtle Anime.js motion.

Live site: https://vasugoli.github.io/portfolio/

## Features

- **Intro sequence**: Session-gated Anime.js clip-path sweep and `000%`–`100%` counter that FLIP-transitions into the header wordmark, with keyboard-accessible `Skip intro`, `Escape` support, `Replay intro ↻`, and full `prefers-reduced-motion` support.
- **System-synced theming**: Follows system preference on first visit, persists manual light/dark toggles in `localStorage`, and applies the saved theme before first paint.
- **Live IST clock**: Displays `Asia/Kolkata` local time updated every second without spamming screen readers.
- **Selected projects**: Counted dotted-leader rows with a single-open accordion, desktop outer-margin hover/focus previews, and inline previews on narrow screens and touch devices.
- **Tech stack cross-highlighting**: Hovering or focusing a technology highlights matching projects and dims non-matching ones.
- **Education & Currently**: Expandable education entry and concise current status rows.
- **Contact & Footer**: Direct `mailto:` link with one-click clipboard copy feedback, social links, direct resume PDF download, `Back to top ↑`, and `Replay intro ↻`.
- **Responsive & accessible**: Safe-area inset support, mobile dotted-leader grid rows, `touch-action: manipulation`, keyboard navigation, visible focus outlines, and semantic landmarks.

## Tech Stack

- React 19 + TypeScript 7
- Vite 8
- Anime.js 5
- Self-hosted `@fontsource/space-mono` and `@fontsource/ibm-plex-mono` (Latin subsets, genuine italics)
- Plain CSS with custom properties
- Vitest + Testing Library (`jsdom`)
- Bun

## Development

```bash
bun install
bun run dev
```

The dev server runs at `http://localhost:5173/portfolio/`.

## Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start Vite development server |
| `bun run typecheck` | Run TypeScript checks (`tsc --noEmit`) |
| `bun run test` | Run unit and component tests with Vitest |
| `bun run test:watch` | Run Vitest in watch mode |
| `bun run build` | Build production bundle into `dist/` |
| `bun run preview` | Preview the production build locally |

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   ├── previews/               # Project preview assets (SVG placeholders)
│   └── vasu_full_stack_resume___.pdf
├── src/
│   ├── components/             # Reusable UI and section components
│   ├── data/portfolio.ts       # Centralized portfolio content
│   ├── test/setup.ts           # Vitest setup
│   ├── types/portfolio.ts      # Shared TypeScript interfaces
│   ├── utils/                  # Theme, IST clock, clipboard, tech matching, motion helpers
│   ├── App.tsx
│   ├── index.css               # Design tokens, layout, and responsive styles
│   └── main.tsx                # Font imports and app entry point
└── .github/workflows/deploy.yml # Bun CI: typecheck, test, build, and GitHub Pages deploy
```

## Updating Dependencies

```bash
bun outdated          # Check available updates
bun update            # Update within package.json ranges
bun update --latest   # Update to latest versions (including majors)
```

Verify after updating with `bun run typecheck`, `bun run test`, and `bun run build`.
