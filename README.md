# xrora-website

Official website of XRORA Digital Solutions.

## Tech Stack

- [Astro](https://astro.build/) (Static Site Generation)
- [TypeScript](https://www.typescriptlang.org/) (`strict`)
- [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- [Astro Content Collections](https://docs.astro.build/en/guides/content-collections/) with Zod
- [@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
- [Prettier](https://prettier.io/) with `prettier-plugin-astro`
- [Playwright](https://playwright.dev/) with `@axe-core/playwright`

## Prerequisites

- Node.js 22+ (tested with Node 24)
- npm 10+

## Installation

```bash
npm install
```

## Development Commands

| Command                | Description                                    |
| :--------------------- | :--------------------------------------------- |
| `npm run dev`          | Start local development server                 |
| `npm run build`        | Build production static site into `dist/`      |
| `npm run preview`      | Preview the production build locally           |
| `npm run check`        | Run Astro and TypeScript diagnostics           |
| `npm run format`       | Format files with Prettier                     |
| `npm run format:check` | Verify formatting with Prettier                |
| `npm run test:e2e`     | Run Playwright browser and accessibility tests |

## Project Structure

```text
public/              Static root assets (robots.txt, etc.)
src/
  assets/            Optimized media assets
  components/        Reusable Astro components (layout, sections, ui)
  content/           Content Collections (products, legal)
  data/              Typed configuration and structural data
  layouts/           Page layout shells
  pages/             File-based static routes
  styles/            Global CSS and design tokens
tests/               Playwright and axe-core tests
```
