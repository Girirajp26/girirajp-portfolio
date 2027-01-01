# Repository instructions

These are the only repository instructions; other assistant files point here.
See [README.md](README.md) for setup, commands and structure.

## Content

- Professional facts live in `src/content/`. Do not hard-code them in pages.
- Never invent or infer accomplishments, metrics, dates or contact details. Check
  [docs/content-status.md](docs/content-status.md) before adding or restoring a claim.
- Unverified or private material goes in the Git-ignored `private/` folder. This repository is public.
- Mark a role `current` or `ended` only when the owner has confirmed it.
- Publish an employer's title and dates only, unless the owner has approved more.
- Do not present planned projects as completed. Never publish a phone number.

## Code

- Use Node.js 24, set in `.nvmrc` for local use and CI, and in `package.json` for Vercel.
- This Next.js version may differ from what you know. Read the bundled docs in
  `node_modules/next/dist/docs/` before using an API.
- Use Server Components by default. Add `"use client"` only for state or browser APIs.
- Use `next/link` for internal links and `next/image` for images.
- Write Tailwind class names in full; names assembled at runtime are not generated.
- Put global element styles in `@layer base`, or they will override Tailwind utilities.
- Carbon & Silver is the approved design. Do not redesign it without the owner's request.
- Meet WCAG 2.2 AA: keyboard access, visible focus, sufficient contrast, reduced motion.
- Keep TypeScript below 6.1 until `typescript-eslint` supports newer versions.

## Safety

- Read [docs/deployment.md](docs/deployment.md) before changing security headers.
- Run `npm run check` before proposing a change.
- Do not push, merge, deploy or change Vercel settings without the owner's approval.
- Do not run `vercel` without first linking to the existing `girirajp-portfolio` project.
- Do not commit secrets, add the portrait without web-use permission, delete assets without approval, or rewrite Git history.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
