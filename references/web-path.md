# Web path — site/app redesign to an Apple-grade bar

Follow this file when the target is the **web**: React, Next.js, Vue, Svelte, Astro, plain HTML/Tailwind, a dashboard or a landing page. The nine passes in `SKILL.md` are written primarily for the web, so they apply directly. This file adds the platform routing, the Apple-grade bar, the preferred packages and the performance passes.

The quality bar is **Apple**: quiet chrome, type and spacing do the structural work, one real moment of content holds the color, motion is short and physical. The Hard Guardrails in `SKILL.md` still hold.

---

## How to look at the screen

Follow Step 1 in `SKILL.md`:
- Live URL only → `node "<skill folder>/scripts/snapshot.mjs" <url> redesign/original.html` (`--dark`/`--light`), render the saved copy, compare to `original.live.png`.
- Screenshot only → rebuild as one static HTML file first, treat as original.
- Code in repo → find the files that render the screen, run it or open it in a browser, screenshot.

---

## Design intelligence for the web

```bash
# direction for a new page / system-wide
python "<skill folder>/scripts/search.py" "<product> <industry> <keywords>" --design-system

# focused concern
python "<skill folder>/scripts/search.py" "keyboard focus modal" --domain ux

# stack implementation (pick the detected one)
python "<skill folder>/scripts/search.py" "suspense streaming bundle" --stack nextjs
```

Stacks available for `--stack`: `react`, `nextjs`, `vue`, `svelte`, `astro`, `nuxtjs`, `nuxt-ui`, `angular`, `laravel`, `html-tailwind`, `shadcn`, `threejs`. Use `--domain react` for React/Next performance guidance (also in `data/react-performance.csv`).

---

## Stack detection

Read the repo, don't assume:
- `package.json` deps → `next` (Next.js), `react`, `vue`, `svelte`, `@angular/core`, `astro`, `nuxt`.
- `@import "tailwindcss"` in CSS → Tailwind v4, with its tokens in `@theme`. `tailwind.config.*` / `@tailwind` → v3; `components.json` → shadcn/ui.
- No framework → treat as plain HTML/CSS and use `--stack html-tailwind`.

If stack guidance matters and nothing is detectable, ask — never hardcode a default.

---

## The nine passes on the web

Apply the nine passes from Step 4 in `SKILL.md` as written. Web-specific reinforcements:

- **Spacing**: 4px grid via Tailwind's scale (`gap-4`, `p-6`) or CSS custom properties; strip arbitrary `mt-[13px]` values.
- **Color**: one neutral ramp + one accent as CSS variables / Tailwind theme tokens; no hue gradients, gradient text, colored shadows, glows, blobs. Dark mode via `color-scheme` + a real token set, depth from the four levels in `references/tokens.md` (`--depth-1` to `--depth-3`, `--field`).
- **Icons**: `lucide-react` or `@phosphor-icons/react` (SVG, one size/stroke); never emoji. Tree-shake — import single icons, not the whole set.
- **Type**: load with `next/font` (self-hosted, no layout shift) or `@fontsource`; use the family from the Direction, with Geist or Inter only when the project already has it; tabular figures (`font-variant-numeric: tabular-nums`), weights 400–600, sentence case.
- **Layout**: real app proportions (sidebar 240–280 + fluid content capped ~1440–1600), scene heroes for landing, asymmetric splits otherwise. Navigation follows the window, content follows its pane through container queries. The CSS is in `references/adaptive-code.md`.
- **Motion**: `transition-colors`/`transition-[transform,opacity]`, never `transition-all`; one easing + a few durations; one entrance on load.

---

## Performance passes (web) — Core Web Vitals as a gate

Query `--domain ux` (Performance category) and `--domain react` for specifics. Target CLS < 0.1, LCP < 2.5s, INP < 200ms.

- **Images**: `next/image` (or a responsive `<img srcset>`), AVIF/WebP, explicit width/height or aspect-ratio so nothing shifts (CLS), `loading="lazy"` below the fold, `priority`/`fetchpriority="high"` on the LCP image only. `sharp` for build-time optimization.
- **Fonts**: self-host via `next/font`/`@fontsource`, `font-display: swap`, preload the one display face, subset to the glyphs used.
- **Code splitting**: route-level by default in Next; `dynamic(() => import(...))` / `React.lazy` + `Suspense` for heavy, below-the-fold or interaction-gated components (charts, editors, modals). Don't ship a charting lib in the initial bundle.
- **Long lists / tables**: virtualize with `@tanstack/react-virtual` or `react-window`; never render thousands of DOM nodes.
- **React rebuilds**: `React.memo` leaf components, `useMemo`/`useCallback` for referentially-stable props and expensive derivations, stable `key`s, lift state no higher than needed. Prefer Server Components / RSC for static content in Next App Router. See `data/react-performance.csv`.
- **Layout thrash**: animate only `transform`/`opacity`; batch reads/writes; avoid forced reflow in scroll handlers (throttle/`requestAnimationFrame`); `content-visibility: auto` for long offscreen sections.
- **Network**: preconnect to critical origins, defer non-critical third-party JS, cache static assets, stream with Suspense where the framework supports it.

---

## Studio-Grade Web Layouts, Dashboards & Storefronts

For full **Web Shell Architectures, 8 Studio Web Archetypes (Storefronts + Fintech/HR/Ops/Catalog/Inventory Dashboards), Bento proportions, Data Table & Chart craft, and Responsive collapse rules**, read [`web-showcase.md`](web-showcase.md) before writing layout code.

---

## Preferred, optimized web packages

| Concern | Preferred | Why / notes |
|--------|-----------|-------------|
| Framework | Next.js (App Router) or Vite + React | RSC, routing, image/font primitives; Vite for SPA-only. |
| Styling | Tailwind CSS (v4) | Token-driven, grid-aligned utilities; keep a theme token layer, not raw hex in markup. |
| Components | `shadcn/ui` (Radix primitives) | Accessible, unstyled-then-themed, lives in your repo — no opaque design-system lock-in. |
| Icons | `lucide-react` or `@phosphor-icons/react` | One SVG line set; tree-shakeable per-icon imports. |
| Animation | `motion` (Framer Motion) | Spring/physical feel, `layout` animations, reduced-motion aware. |
| Scroll / complex timeline | `gsap` (+ ScrollTrigger) | For choreographed landing motion only; see `--domain gsap` presets. |
| Charts | `recharts` (simple), `visx`/`@nivo` (bespoke) | One crafted main chart; muted grid, one accent. |
| Fonts | `next/font` or `@fontsource` | Self-hosted, no CLS. |
| Images | `next/image` + `sharp` | AVIF/WebP, sizing, lazy. |
| Data fetching / cache | `@tanstack/react-query` | Caching, dedupe, loading/error states near the data. |
| Tables | `@tanstack/react-table` + `@tanstack/react-virtual` | Headless, virtualized for large sets. |
| Forms | `react-hook-form` + `zod` | Uncontrolled perf, schema validation, errors near the field. |
| State (client) | `zustand` or React context | Small, un-opinionated; reach for it only when props/RSC aren't enough. |

Avoid: multiple UI kits at once, heavy all-in-one component libraries pulled in for one widget, icon fonts, emoji-as-icons, and animation libraries left running ambient loops.

---

## Apple-grade checklist (web, in addition to `SKILL.md`)

- [ ] One neutral ramp + one accent as tokens; no gradients/glows/colored shadows
- [ ] Every surface has a visible edge from the depth tokens, in light and dark
- [ ] Self-hosted font from the Direction; tabular figures; weights 400–600; sentence case
- [ ] `scripts/screens.mjs` run, its list fixed and its pictures looked at
- [ ] 4px-grid spacing; real app/landing proportions; one scene or product moment holds the color
- [ ] One SVG line icon set, per-icon imports; no emoji
- [ ] Core Web Vitals: CLS < 0.1 (sized media/fonts), LCP image prioritized, heavy code split out, long lists virtualized
- [ ] Motion named (`transform`/`opacity`), one easing, one entrance, reduced-motion respected
- [ ] Accessibility: contrast ≥ 4.5:1, visible focus rings, keyboard nav, labelled icon buttons
