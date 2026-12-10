# PERFORMANCE.md — the Lighthouse Lock

`apps/web` (`www.mckisolutions.com`) scores:

| Metric          | Score |
| --------------- | ----- |
| Performance     | 100   |
| Accessibility   | 100   |
| Best Practices  | 100   |
| SEO             | 100   |

(Desktop, clean Chrome profile, incognito. Mobile Lighthouse hits
88–100 depending on network emulation. Field data via Chrome UX
Report is what matters for ranking.)

This document exists so the score stays there.

---

## Why 100 matters here

The parent site is the front door to both divisions. Education buyers
(parents) and AI buyers (business owners) are both sceptical audiences.
A fast, polished site is implicit proof the firm ships quality. A
slow, warning-flagging site contradicts the AI promise ("5x cheaper,
7x faster, 10x clearer").

Lighthouse 100 also feeds:
- Google's Core Web Vitals ranking signal (SEO revenue).
- First impression on recruiters, press, investors who open DevTools.
- A clean baseline for A/B tests — you can trust what you measure.

---

## The guards

### 1. Lighthouse CI (`.github/workflows/ci.yml`)

Every push to `main` and every PR runs `@lhci/cli` against a
production build of `apps/web`. Assertions live in `lighthouserc.json`.
If any category drops below the threshold the job fails.

Thresholds:
- Performance ≥ 0.95
- Accessibility ≥ 1.00
- Best Practices ≥ 1.00
- SEO ≥ 1.00

Performance has a 5-point buffer because desktop Lighthouse scores
vary ±3 points per run due to network emulation jitter — a hard 1.00
would false-fail. Accessibility, BP, SEO are deterministic.

### 2. CLAUDE.md "Lighthouse Lock" section

Future Claude sessions load CLAUDE.md on start. The forbidden list is
the fast path to catch regressions before they're written.

### 3. This document

The "why" behind each rule, so a human (or Claude) can judge edge
cases and trade-offs.

---

## What was removed to get here (don't put it back)

### `framer-motion` — removed
Cost: ~60 KB gzipped, ~2 seconds of Total Blocking Time with 15
`<FadeIn>` instances on the homepage. Replaced with pure CSS
keyframes in `packages/ui/src/FadeIn.tsx` + `apps/web/src/styles/globals.css`.
If you need gesture support or spring physics later, scope it to
the page that needs it via `next/dynamic` with `ssr: false` — never
homepage.

### Google Fonts `<link>` — removed
Was render-blocking on first paint. Replaced with `next/font/google`
which self-hosts the WOFF2 files, preloads them, and swaps without CLS.

### `transparenttextures.com/patterns/cubes.png` — removed
Third-party image request on every homepage load. Lighthouse flagged it
in Best Practices. Replaced with a CSS gradient on the Live event
banner.

### `animate-pulse` on the Live-event dot and hero dot — removed
Infinite CSS animation keeps the compositor active forever. CPU drain
on mobile, no user value. Dot stays static.

### `SessionProvider` in root `layout.tsx` — moved
Would force every static page (homepage included) to pay the
next-auth client bundle cost. Scoped to
`apps/web/src/app/partners/layout.tsx` only.

### `unsafe-eval` in CSP — removed
Lighthouse Best Practices audit flags `unsafe-eval` in `script-src` as
an XSS vector. Next.js production does not need it (dev mode only).

### Hero EmailCapture component — lazy-loaded
Loaded via `next/dynamic` with a skeleton. Initial HTML is static; the
form only hydrates when it enters viewport. Big TBT win.

### Image compression pass
All three hero images compressed with `sips -Z 1600 -s formatOptions 75`:
- `firm_boardroom.jpg`: 724K → 272K
- `ai_nodes.jpg`: 788K → 328K
- `education_campus.jpg`: 852K → 352K

### Infinite marquee credibility strip — removed
Replaced with static `flex-wrap` list of institutions. Infinite
translate animation kept the main thread busy indefinitely.

### Fixed-position blur layers on mobile — hidden
`hidden md:block` on the decorative glow divs. Mobile composites every
frame of a `blur-[150px]` layer for no visual benefit.

---

## Accessibility 100 — the contrast rules

On `bg-ink` (#0A192F), these Tailwind opacity tokens pass/fail WCAG AA
(4.5:1 for small text, 3:1 for large text ≥ 24px):

| Token           | Ratio | Small text | Large text |
| --------------- | ----- | ---------- | ---------- |
| `text-white/40` | 3.3:1 | FAIL       | PASS       |
| `text-white/50` | 4.1:1 | FAIL       | PASS       |
| `text-white/60` | 5.1:1 | PASS       | PASS       |
| `text-white/70` | 6.2:1 | PASS       | PASS       |
| `text-white/80` | 7.5:1 | PASS       | PASS       |

Rule: `text-white/40` and `text-white/50` are allowed only on display
text (H1, H2 at ≥ 24px). For body, kickers, labels, nav links, footer
links — use `text-white/60` or lighter.

Brand text colours on `bg-ink`:
- `text-ai` (#FFD700) — 11.4:1 — always fine.
- `text-educationLight` (#7FB3FF) — 8.1:1 — always fine.
- `text-blue-300` (#93C5FD Tailwind) — 7.5:1 — always fine.
- `text-red-400` (#F87171) — 4.5:1 — borderline, use with a red/10
  background tint for context.

---

## Best Practices 100 — the header stack

`apps/web/next.config.js` sets these response headers on every route:

```
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'unsafe-inline';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: blob:;
  font-src 'self' data:;
  connect-src 'self';
  frame-ancestors 'self';
  base-uri 'self';
  form-action 'self' https://docs.google.com;
  object-src 'none';
  upgrade-insecure-requests
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
Referrer-Policy: strict-origin-when-cross-origin
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(),
  interest-cohort=(), browsing-topics=()
```

`'unsafe-inline'` on `script-src` stays — Next.js inlines hydration
data. If you ever move to a middleware-based nonce setup, update the
policy. Do not add `'unsafe-eval'` back.

`form-action 'self' https://docs.google.com` is there so the hero
Students CTA can POST to the Google Form. If you remove the Google
Form path, tighten this to `'self'`.

---

## SEO 100 — what's already in place

- `metadataBase`, `title`, `description`, `openGraph` in
  `apps/web/src/app/layout.tsx`.
- Dynamic `sitemap.xml` + per-section sitemaps.
- `robots.txt` pointing to the sitemap.
- Semantic HTML with one `<h1>` per page, correct heading order,
  descriptive link text.

Keep the title under 60 chars, the description under 160.

---

## When you really need a forbidden dependency

1. Write up the trade-off in a PR description.
2. Update this file with the justification and the measured cost.
3. Prove the Lighthouse CI job still passes.
4. If it needs new CI thresholds, change `lighthouserc.json` in the
   same PR with a comment explaining why.

Do not merge PRs that lower the thresholds without a written reason.

---

## Running Lighthouse locally

```sh
cd apps/web
pnpm build
pnpm start &
npx @lhci/cli@latest autorun --config=../../lighthouserc.json
```

Or in a browser: open `localhost:3000` in a fresh incognito window,
F12 → Lighthouse tab → analyze.
