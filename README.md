# Romain Stride Portfolio

Romain Stride’s bilingual Next.js portfolio showcases software engineering and cybersecurity projects, technical articles and a contact page.

## Features

- Bilingual routing: French at `/` and English under `/en`
- A personal introduction, featured project case studies and a selection from the blog
- Localized redirects from the former services pages to the project index
- Contact, privacy, guides, research, and offensive security write-ups
- Bilingual project index and Markdown case studies at `/projects` and `/en/projects` with localized metadata
- Markdown blog content with frontmatter, GitHub-flavored Markdown, heading slugs, and syntax highlighting
- SEO helpers for canonical URLs, hreflang alternates, Open Graph, Twitter cards, robots, sitemap, and RSS feed
- Contact API with locale-aware validation, honeypot spam handling, and SMTP delivery through Nodemailer
- Hiring links with `topic=recruitment` and a general contact form that needs only a name, an email address and a message
- Privacy-preserving CTA source attribution included only in contact emails
- Report-only Content Security Policy, security headers, and RFC 9116 security.txt
- Responsive navigation with mobile focus handling and language switching
- Standalone Next.js output and Docker production image
- Node test coverage for contact validation, homepage links, posts, and SEO behavior

## Tech Stack

- Next.js 16, React 19, TypeScript
- Tailwind CSS 4 and custom global styles
- CSS and SVG animation, with IntersectionObserver for section entrances and offscreen pausing
- Nodemailer for contact email delivery
- Unified, Remark, Rehype, Shiki, and Gray Matter for markdown rendering
- Node's built-in test runner via `tsx`

## Project Structure

```text
app/                    Next.js App Router routes, API route, sitemap, robots, RSS
components/             Shared UI components
features/home/          Homepage and bilingual Open Graph cards rendered at build time
features/projects/      Project index, cards and case studies
features/contact/       Contact form, validation, and mail delivery
lib/                    Markdown, SEO, and utility helpers
content/blog/fr/        French guides, research, and write-ups
content/blog/en/        English guides, research, and write-ups
content/projects/       Published localized project case studies
public/                 Portrait, project illustrations and static assets
tests/                  Node test suite
```

## Getting Started

Prerequisites:

- Node.js 26.12.1 (shared by `.nvmrc`, `.node-version`, CI, and Docker)
- npm 12.2.0 (recorded in `package.json` and installed by CI and Docker)

If you use nvm, run `nvm install` and `nvm use` in this directory. Then align npm:

```bash
npm install -g npm@12.2.0
```

Install dependencies:

```bash
npm ci
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Build and run the production app locally:

```bash
npm run build
npm run start
```

## Environment Variables

The site can run without email credentials, but submitting the contact form requires SMTP configuration.

Create `.env.local` with:

```bash
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_RSTRIDE=contact@rstride.fr
EMAIL_RSTRIDE_PASS=your-smtp-password
```

`EMAIL_PORT=465` enables a secure SMTP transport. Other ports use the standard non-secure transport expected by Nodemailer.

The production deployment's `EMAIL_USER` and `EMAIL_PASS` aliases are also supported, with optional `EMAIL_FROM` and `EMAIL_TO`. Dedicated `EMAIL_RSTRIDE` and `EMAIL_RSTRIDE_PASS` settings take precedence when present.

The contact route also attempts to load environment values from the parent directory, which is useful when running this portfolio inside a larger deployment workspace.

## Available Scripts

```bash
npm run dev      # Start Next.js in development mode using .next-dev
npm run build    # Build the standalone production app
npm run start    # Start the production server from .next
npm run lint     # Run ESLint on app, components, features, lib, and tests
npm run typecheck # Generate Next.js route types and check with TypeScript 7
npm run test     # Run the Node test suite
npm run clean    # Remove local Next.js build output
```

## Blog Content

Posts live in `content/blog/<locale>/<slug>.md`. Each localized post should use the same slug in `fr` and `en` so generated alternates, sitemap entries, and language switching remain consistent.

Use `content/blog/WRITEUP_TEMPLATE.md` as the starting point for new posts. Frontmatter is read by `lib/markdown.ts` and supports metadata such as:

- `title`, `excerpt`, `date`, `updated`
- `tags`, `category`, `severity`, `difficulty`
- `platform`, `target_os`, `icon`, `author`
- optional SEO overrides: `seoTitle`, `seoDescription`, `ogImage`, `ogImageAlt`

## Testing and Quality

Run the full local checks before shipping changes:

```bash
npm run lint
npm run test
npm run build
```

The build runs the TypeScript 7 check before compiling. Next.js and ESLint still use the TypeScript 6 API through Microsoft's `@typescript/typescript6` compatibility alias; `@typescript/native` supplies the TypeScript 7 executable. Both checks remain enabled.

ESLint stays on 9.39.5 because the current Next.js React, accessibility, and import plugins do not support ESLint 10. The remaining development audit findings come from the unpatched `braces` dependency in the lint tooling. The production dependency graph also reports the unpatched `sprintf-js` advisory through the YAML CLI. The application does not use that CLI, and its dependencies are excluded from the standalone image.

The `sharp` and `postcss` overrides keep Next.js on their patched releases. npm 12 install-script approvals are recorded in `package.json` for the native tooling used by the build and tests.

The current tests cover contact validation and source normalization, hiring links, blog and project content loading, security headers, security.txt, the web manifest, and SEO output for sitemap, robots, project routes and metadata, privacy metadata, and fallback metadata.

## Docker

Build the production image:

```bash
docker build -t rstride-portfolio .
```

Run it locally:

```bash
docker run --rm -p 3000:3000 --env-file .env.local rstride-portfolio
```

The Dockerfile builds a standalone Next.js output and runs `server.js` as the non-root `node` user.

## Deployment Notes

- Merges to main deploy automatically after verification on the VPS. For manual recovery use `k8s/scripts/release-image.sh production portfolio`. See [CI/CD setup](docs/ci-cd.md).
- Canonical production URLs are defined in `lib/seo.ts` and currently point to `https://rstride.fr`.
- The CSP intentionally ships in report-only mode first. Promote it to an enforced `Content-Security-Policy` header only after validating the deployed site and contact flow without violations.
- The sitemap excludes privacy pages and blocks `/api/` through `robots.ts`.
- Next.js `output: 'standalone'` is enabled for container deployments.
- The production server listens on `PORT=3000` and `HOSTNAME=0.0.0.0` in Docker.

## License

See [LICENSE](./LICENSE).

## Dependency maintenance (2026-10-21)

Use npm 12.2.0 with the Node version in `.nvmrc` (Node 26.12.1 when no file
is present). Next.js is 16.4.2 and React is 19.3.1. ESLint stays on 9.39.5
until all Next.js plugins support ESLint 10.
TypeScript 7.0.2 checks the application before each build. The TypeScript 6 API
remains available for Next.js and typescript-eslint through the compatibility alias.

Run `npm ci`, `npm run lint`, `npm test` and `npm run build` before publishing.
Container bases and CI actions use verified immutable digests/commit SHAs.

The npm audit findings in gray-matter's legacy YAML parser remain unresolved
upstream. Treat repository Markdown/front matter as trusted author content.


## CI efficiency

Workflow policy verification runs in the change-planning job; **CI result** still
requires planning and every selected application check to succeed. Planning retains
full Git history for ancestral verification; application checks and image builders
use shallow checkouts. Production builds run one full TypeScript CLI check through
Next.js, including tests, scripts, and generated route types. The standalone typecheck
command remains available for development.

Verification caches only `.next/cache`, keyed by OS, architecture, resolved Node version,
lockfile and package/framework/TypeScript configuration, with the source SHA as the final
key segment. Fallback restores use that same compatible prefix. Missing caches run the
normal checks. Production images continue to build in their own container environment.

## Portfolio icons

Edit the outlined R in `public/icon-source.svg` and run `node scripts/generate-icons.mjs` to refresh the multi-size favicon, Apple touch icon and app icons.

## Portfolio browser checks

Run a production build and serve it locally on port 3000. The browser check uses Google Chrome with Playwright, available separately from the runtime dependencies.

```bash
npm run build
npm run start
```

In a second terminal, install the browser driver in an isolated folder and run the checks.

```bash
driver_dir="$(mktemp -d)"
npm install --prefix "$driver_dir" playwright@1.59.1
NODE_PATH="$driver_dir/node_modules" node scripts/check-portfolio.cjs
```

Use the same PORT environment variable for both commands if changing ports. Set `CHROMIUM_PATH` to a local Chromium executable to use it in place of Chrome. The check visits the sitemap and privacy pages at five widths, verifies localized links and tests project and blog navigation, recruitment, language switches and archive history. Contact requests are intercepted in the browser.

The motion checks cover the project illustrations, pointer tracking, section entrances, offscreen pausing and the keyboard-accessible pause button. Pausing saves a preference across reloads and language switches when local storage is available. The operating system’s reduced motion setting takes precedence.

The archive uses `category`, `tag` and `q` for shareable filters. The contact page carries only a recognized hiring topic and source code through the language switch. Visitors can cancel the switch to keep typed text. See the [audit checklist](docs/portfolio-audit-checklist.md) for the original baseline and follow-up checks.
