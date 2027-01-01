# Deployment

## Known state (1 January 2027)

- The production domain is https://girirajpatel.dev, set once in `src/lib/site.ts`. The original
  `girirajp-portfolio.vercel.app` address also works; canonical links point search engines to the new domain.
- Vercel's production branch is `main`. Merging into it publishes the site.
- Until this release is merged, production serves commit `5a97fe5`, deployed from the CLI on 27 January 2026.
- GitHub's default branch is still `master`. It differs from `main` only by an unneeded archive.
  Neither is protected.

## First release

1. Push only the release branch.
2. Open a pull request from it into `main`, not the default `master`. CI runs on pull requests,
   not on the branch push alone.
3. Check CI and the Vercel preview: every page, the phone menu, the contact links and Lighthouse.
   Merge only once the owner approves the preview.
4. Check https://girirajpatel.dev against the released commit.

## Proposed settings

| Where | Setting |
|---|---|
| GitHub | `main` as the only long-lived branch and the default; retire `master` afterwards |
| GitHub | Protect `main`: pull request required, `static` and `browser` checks required, no force pushes |
| GitHub | Enable Dependabot alerts, secret scanning and push protection |
| Vercel | Keep `main` as the production branch, with previews for other branches |
| Vercel | Redirect `girirajp-portfolio.vercel.app` to `girirajpatel.dev` |
| Vercel | Default Next.js build settings. Node.js 24 comes from `engines` in `package.json`, which overrides the project setting |

## Security headers

Set in `next.config.ts`; Vercel adds HSTS.

| Header | Effect |
|---|---|
| `Content-Security-Policy` | Blocks framing, plugins, foreign base URLs and foreign form targets |
| `X-Content-Type-Options` | Stops browsers guessing file types |
| `X-Frame-Options` | Framing protection for older browsers |
| `Referrer-Policy` | Sends only the site's origin to other sites |
| `Permissions-Policy` | Disables camera, microphone and location |

The policy deliberately has no `script-src`, so it does **not** limit injected scripts:

- Next.js adds inline scripts to each page. Allowing them safely needs a fresh nonce per request, which would make every page render dynamically and lose static caching.
- `script-src 'self' 'unsafe-inline'` keeps static pages and blocks scripts from other sites, but still allows injected inline scripts. It also needs exceptions for development and Vercel's preview toolbar.

The remaining risk is low while the site has no user input, accounts or third-party scripts.
Reconsider this before adding a form, analytics, embeds or externally sourced HTML.

## Release and rollback

To undo a release, use Instant Rollback in Vercel and revert the change in Git.
Avoid CLI production deployments, which can drift from Git as the January one did.
