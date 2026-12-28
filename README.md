# bageltech

Source code for **[www.bageltech.net](https://www.bageltech.net)**, the public website of BagelTech (the parent company) and its two divisions, BDB Labs and Bagelle Parris Vargas. The site presents them as three workstreams:

| Workstream | Role on the site | Main route |
| --- | --- | --- |
| **BagelTech** | Products, pilots and platform work | `/products` |
| **BDB Labs** | Research, publications, frameworks and prototypes | `/bdb-labs/research` |
| **Bagelle Parris Vargas (BPV)** | Executive advisory, modernization, ERP/PMO oversight and speaking | `/bpv/advisory` |

The site also carries the contractor platform's setup path (`/contractors`, `/get-started`), a writing archive (`/insights`) and an authenticated admin dashboard (`/dashboard`) for the TruePresence service.

Owner: BagelTech. See [License](#license).

---

## Contents

- [Technology](#technology)
- [Running locally](#running-locally)
- [Configuration](#configuration)
- [Where things live](#where-things-live)
- [Routes](#routes)
- [Server endpoints](#server-endpoints)
- [Tests and quality gates](#tests-and-quality-gates)
- [Deployment](#deployment)
- [Governance, attribution and merging](#governance-attribution-and-merging)
- [Documentation map](#documentation-map)
- [Known gaps](#known-gaps)
- [License](#license)

## Technology

Versions are the ones resolved in `package-lock.json`.

| Area | Choice |
| --- | --- |
| Framework | Next.js 16.4.6 (App Router, React Compiler enabled in `next.config.ts`) |
| UI | React 19.2.3, CSS Modules, Tailwind CSS 4.1 via PostCSS |
| Language | TypeScript 5.9 |
| Authentication (dashboard only) | Auth.js / `next-auth` 5.0.0-beta.32, credentials provider |
| AI generation (optional) | AI SDK 7.0.58 through Vercel AI Gateway, off by default |
| Tests | Node's built-in test runner (`node --test`) |
| Hosting | Vercel |

`AGENTS.md` notes that this Next.js version differs from older releases. Read the version-matched guides in `node_modules/next/dist/docs/` before changing framework code.

## Running locally

CI uses Node.js 22.

```bash
npm ci
npm run dev       # http://localhost:3000
```

Other scripts in `package.json`:

```bash
npm test          # node --test tests/*.test.mjs
npm run lint      # eslint
npx tsc --noEmit  # typecheck
npm run build     # production build
npm start         # serve the production build
```

The public pages need no environment variables. The dashboard, the contractor intake handoff and AI blueprint generation each need the settings below.

## Configuration

Copy `.env.example` to `.env.local` and fill in only what you need. Never commit real values.

| Variable | Used by | Notes |
| --- | --- | --- |
| `NEXTAUTH_SECRET` | Dashboard sign-in | Required for Auth.js sessions. |
| `NEXTAUTH_URL` | Dashboard sign-in | Public site URL. |
| `NEXT_PUBLIC_API_URL` | Dashboard sign-in and data | Base URL of the external TruePresence API. Defaults to `https://verify.bageltech.net` when unset. |
| `CONTRACTOR_PLATFORM_INTAKE_URL` | `/api/onboarding` | Downstream intake endpoint. Must be HTTPS in production. |
| `CONTRACTOR_PLATFORM_INTAKE_KEY_ID` | `/api/onboarding` | Signing key id (letters, digits, `.`, `_`, `-`; up to 80 characters). |
| `CONTRACTOR_PLATFORM_INTAKE_SECRET` | `/api/onboarding` | Signing secret, at least 32 characters. If any intake setting is missing or invalid, forwarding is treated as not configured. |
| `CUSTOM_SITE_AI_ENABLED` | `/api/custom-site-blueprints` | `false` by default. |
| `CUSTOM_SITE_AI_MODEL` | `/api/custom-site-blueprints` | AI Gateway model id in `provider/model` form. |
| `CUSTOM_SITE_AI_RATE_LIMIT_SECRET` | `/api/custom-site-blueprints` | At least 32 characters; used to derive the privacy-safe rate-limit key. |
| `AI_GATEWAY_API_KEY` | `/api/custom-site-blueprints` | Optional on Vercel when project OIDC authentication is enabled. |

AI blueprint generation runs only when `CUSTOM_SITE_AI_ENABLED` is `true`, `CUSTOM_SITE_AI_MODEL` is a valid model id, `CUSTOM_SITE_AI_RATE_LIMIT_SECRET` is at least 32 characters, and AI Gateway authentication is available (`AI_GATEWAY_API_KEY`, or `VERCEL_OIDC_TOKEN` on Vercel). Otherwise the endpoint returns a deterministic guided blueprint (`generator: "guided-fallback"`).

## Where things live

```text
content/
  articles/        Markdown essays; frontmatter is the source of truth for /insights
  bagel-notes/     Markdown notes for Bagel's Corner
src/
  app/             Routes (App Router), sitemap.ts, robots.ts, layout.tsx
  components/      Shared layout, header, footer, brand marks, onboarding and dashboard UI
  content/         Typed content registries: site.ts (divisions, products, links),
                   publications.ts, research.ts, case-studies.ts, contractor-templates.ts,
                   document-repository.ts, brand-tokens.ts
  lib/             Article loading, auth, API client, onboarding schema,
                   custom-site contract and generator, browser document storage
  proxy.ts         Legacy redirects and dashboard sign-in guard
public/brand/      Logo family for BagelTech, BDB Labs and BPV
tests/             Node test suites
docs/              ADRs, design notes and dated site-improvement records
```

Content rules that the tests enforce:

- `src/content/site.ts` → `PRODUCTS` is the only place where a product's public name, maturity and limitations are defined. Maturity uses a fixed vocabulary (`research`, `prototype`, `active-development`, `pilot`, `limited-availability`, `commercially-available`).
- Each published article's canonical slug is the `slug` field in its frontmatter in `content/articles/`, or is derived from the filename when that field is absent. Older filename-based URLs redirect to the canonical one. Articles with `status: draft` are not published.
- Publications (`src/content/publications.ts`) are kept separate from the writing archive.

## Routes

| Route | What it is |
| --- | --- |
| `/` | Home page; introduces the three divisions |
| `/products` | Product registry from `PRODUCTS` |
| `/bdb-labs/research`, `/bdb-labs/publications` | BDB Labs research and publications |
| `/bpv/advisory` | Bagelle Parris Vargas advisory |
| `/insights`, `/insights/[slug]` | Writing archive and articles |
| `/about`, `/contact` | Company pages |
| `/contractors` | Contractor platform overview and managed-setup request |
| `/contractors/privacy`, `/contractors/terms` | Setup-request notices |
| `/get-started` | Contractor website and setup studio (template gallery and custom-site path) |
| `/bagels-corner`, `/bagels-corner/notes/[slug]`, `/bmo` | Bagel's Corner and the "Beagle Mischief Office" page |
| `/privacy`, `/terms`, `/security`, `/accessibility` | Placeholder pages; their text is marked as a draft pending human review |
| `/dashboard/login`, `/dashboard/*` | TruePresence admin (monitor, review queue, users, configuration, document repository); requires sign-in |

Redirects:

- `src/proxy.ts` sends `/research`, `/publications`, `/repository`, `/advisory`, `/case-studies`, `/writing` and `/writing/*` to their current pages with HTTP 308, keeping the query string.
- Page-level redirects: `/bagel` → `/bmo`, `/bageltech` → `/products`, `/bdb-labs` → `/bdb-labs/research`, `/bpv` and `/bagelle-parris-vargas` → `/bpv/advisory`, `/bdb-labs/repository` → `/insights`, `/bpv/case-studies` → `/bpv/advisory`.
- In Next.js 16, only `src/proxy.ts` runs as middleware. Add new legacy redirects there.

## Server endpoints

| Endpoint | Behavior |
| --- | --- |
| `POST /api/onboarding` | Accepts a same-origin contractor setup request, validates it strictly, applies a honeypot and a size limit, and forwards a signed copy to the contractor platform intake when that is configured. The response confirms receipt only; it does not activate or deploy a site. |
| `POST /api/custom-site-blueprints` | Accepts a same-origin custom-site brief and returns a site blueprint, from AI Gateway when enabled or from the guided fallback otherwise. Generated output that fails validation or contains prohibited claims is replaced with the fallback. |
| `/api/auth/*` | Auth.js handlers. Sign-in posts the credentials to `${NEXT_PUBLIC_API_URL}/auth/login`. |

The dashboard pages call the external API (`/health`, `/telegram/reviews`, `/telegram/config`, `/auth/users`) from the browser with the signed-in user's bearer token. The document repository page stores uploads in the browser's IndexedDB only.

## Tests and quality gates

`tests/` holds four suites:

| File | Covers |
| --- | --- |
| `site-architecture.test.mjs` | Required routes, contractor paths, brand family, links between registries and routes |
| `site-integrity.test.mjs` | Article registry, redirects, sitemap and robots, canonical URLs, noindex on private surfaces, legal placeholders, product registry fields, home page design signatures |
| `onboarding.test.mjs` | Onboarding request contract, honeypot, signing, rate-limit key |
| `custom-site-blueprints.test.mjs` | Blueprint contract, AI gating, fallback, prohibited-claim checks, rate limiting, route guards |

GitHub Actions:

- **BagelTech Site Quality and Security** (`.github/workflows/site-quality.yml`), on every pull request and every push to `main`: `npm ci`, tests, lint, typecheck, build, and `npm audit --omit=dev --audit-level=high`.
- **AI Attribution Policy** (`.github/workflows/ai-attribution-policy.yml`), on pull requests: checks the AI Participation fields in the PR body (see [Governance, attribution and merging](#governance-attribution-and-merging)).

## Deployment

The site is hosted on Vercel, which is connected to this repository:

- Every push to `main`, including a merged pull request, creates a **production** deployment.
- Commits on pull request branches get preview deployments.

A successful deployment record does not by itself show that `www.bageltech.net` serves that commit. [ADR-001](docs/adr/ADR-001-deployment-traceability.md) records an incident in which the domain stayed on an older build, and requires release evidence of commit SHA, deployment id and domain alias. Domain alias, DNS and project-setting changes need explicit approval from the repository owner.

## Governance, attribution and merging

Read these before you commit or open a pull request:

- [`AI_ATTRIBUTION.md`](AI_ATTRIBUTION.md): exact model attribution in commit trailers (`AI-Model`, `AI-Provider`, `AI-Tool`, `AI-Role`), and review of an AI-drafted PR's final head commit by a different model.
- [`AGENTS.md`](AGENTS.md): ADR and review-role rules for consequential and substantial work.
- [`docs/adr/`](docs/adr/README.md): decision records. [ADR-002](docs/adr/ADR-002-engineering-governance-model-review.md) sets the governance model.
- [`.github/pull_request_template.md`](.github/pull_request_template.md): required AI Participation fields.

**Merge rule** ([ADR-003](docs/adr/ADR-003-ai-author-merge-after-independent-approval.md), owner directive of 2026-12-28): the AI system that authored a pull request may merge it once a reviewer running a different underlying model has reviewed the final head commit, reported no blocking findings and approved. The review must be recorded in the PR as `AI_ATTRIBUTION.md` describes. Because a merge to `main` deploys production, the PR must say so before the merge. Every other decision that ADR-002 reserves stays with the repository owner.

## Documentation map

See [`docs/README.md`](docs/README.md). Most files under `docs/site-improvement/` and `docs/design/` are dated records of past work, kept as evidence; they do not describe the current site.

## Known gaps

These are open items that the code or the records show. They are listed here, not fixed.

- The legal pages (`/privacy`, `/terms`, `/security`, `/accessibility`) are placeholders pending human review.
- ADR-001's purpose-built commit marker for post-deploy checks is not implemented.
- `files.zip` at the repository root holds an older `page.tsx` and `page.module.css`; the build does not use it.
- `.env.local.example` sets `NEXTAUTH_URL` to a different host than `.env.example` does.

## License

Proprietary. Copyright (c) 2026 BagelTech. All rights reserved. See [LICENSE](LICENSE). The source is visible on GitHub, but the license grants no permission to copy, modify or redistribute it.
