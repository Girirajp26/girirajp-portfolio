# Giriraj Patel: Portfolio

Personal portfolio built with Next.js (App Router), React, TypeScript and Tailwind CSS.
Production: https://girirajpatel.dev

## Setup

Requires Node.js 24. With nvm for Windows: `nvm install 24`, then `nvm use 24`.

```bash
npm ci
npx playwright install --only-shell chromium   # once, for browser tests
npm run dev                                    # http://localhost:3000
```

No environment variables are needed.

## Checks

| Command | Purpose |
|---|---|
| `npm run lint` | ESLint, with warnings treated as errors |
| `npm run typecheck` | Generate route types and run TypeScript |
| `npm run build` | Production build |
| `npm test` | Browser and accessibility tests against the production build |
| `npm run check` | All of the above, in order |

`npm test` needs an up-to-date `npm run build`. It uses Chromium. To cover Firefox and WebKit too, run
`npx playwright install firefox webkit` once, then set `ALL_BROWSERS=1` before `npm test`.

## Where things live

| Path | Contents |
|---|---|
| `src/content/` | All professional content, typed. Edit text here, not in pages. |
| `src/app/` | Routes, layout, metadata, `robots.txt` and sitemap |
| `scripts/make-backgrounds.mjs` | Generates the soft backgrounds in `src/app/backgrounds.css` |
| `src/components/` | Shared components |
| `src/assets/images/` | Optimized images used by the site |
| `tests/e2e/` | Playwright tests |
| `docs/` | [Content status](docs/content-status.md), [adding projects](docs/adding-projects.md) and [deployment](docs/deployment.md) |

Contributor and AI-assistant rules are in [AGENTS.md](AGENTS.md).
