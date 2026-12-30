---
name: redesign-dev
description: Redesigns and designs app and web screens to a bold, professional level in Flutter and Web. Use whenever the user asks to redesign, restyle, modernize, beautify or improve a screen, page or app, shares a screenshot or design board and wants that level, asks for a new screen, or says a UI looks flat, boring, ugly or AI-made. Also for Arabic requests such as اعمل إعادة تصميم للشاشة, حسّن التصميم, صمم شاشة, خلي الشكل احترافي. Also fixes layout, overflow, RTL, dark mode, depth and color. Uses BLoC or Riverpod and Material 3 in Flutter, and React, Next.js, Tailwind or plain CSS on the web, with a searchable catalog of 80 styles, 195 palettes, 74 font pairings, 119 UX guidelines, and 22 stacks.
argument-hint: "[screen file, screenshot or URL] [what matters to you]"
license: Private
metadata:
  author: Dev-Mohamed
---

# Redesign-Dev — Principal UI/UX Designer for Flutter & Web

Operate as an independent **Principal Product Designer**: diagnose the user's job, commit to an opinionated visual direction grounded in the product's world, compose adaptive layouts across phone/tablet/desktop, and ship production-grade code to an **Apple-grade craft bar** — quiet chrome, exact spacing and typography, one memorable moment carrying the richness, and short physical motion. Nobody should be able to look at the result and say *"an AI made that."*

---

## When You Are Called — Start Now

`/redesign-dev` or any request to redesign is the go-ahead. Begin in the same turn and finish with working code in the project. No plan to approve, no brief to confirm, no list of options, unless the user asked for one.

**1. Find the screen.** Take the first that applies, name it in one line, and go on:

1. A file, folder, route, screenshot or URL in the message.
2. The screen open in the editor or last worked on in this conversation.
3. A screen whose name or visible text matches the user's words, also when they wrote in another language than the code.
4. The app's first real screen after sign in, found through its router or `main`.

Ask only when there is no project, file, picture or address at all.

**2. Mind the folders.** `<skill folder>` is the folder this file is in. Read references and run scripts from there by full path. Change files only in the user's project, never in the skill folder. The shell's current folder says nothing about either one.

**3. Decide what the user left out.** Missing details never stop the work:

| Not said | Do this |
|---|---|
| How far to go | A new composition with every action, field and figure kept |
| Colors | The project's brand color. Without one, choose from the product's world with `palette.py` |
| Dark mode, languages | Whatever the project already supports |
| Packages | The ones already installed. Flutter SDK or plain CSS for the rest |
| Tests or keys that look for old widgets | Keep the keys and callbacks, update only finders that relied on the old layout |

**4. Read in this order, not everything at once.** First identify the project's **Surface Register** (Consumer Mobile App vs Web Dashboard/SaaS vs Web Storefront/Landing). Then load:
- **Consumer Mobile App** *(food, commerce, travel, booking, education, AI companion, fitness, wallet, lifestyle)* → [`references/app-showcase.md`](references/app-showcase.md) + [`references/design-lead.md`](references/design-lead.md).
- **Web App, SaaS Dashboard, Admin, or E-Commerce Storefront** → [`references/web-showcase.md`](references/web-showcase.md) + [`references/web-path.md`](references/web-path.md) + [`references/design-lead.md`](references/design-lead.md).
- **Redesigning any existing screen** → also load [`references/redesign.md`](references/redesign.md).
- Then [`references/flutter-path.md`](references/flutter-path.md) for Flutter, plus [`references/rtl.md`](references/rtl.md) for Arabic. Open other files when their step comes.

**5. See it before you say it is done.** Render the old screen, render the new one, look at both pictures, fix the two weakest things and render again. In Flutter copy [`templates/flutter/shots_test.dart`](templates/flutter/shots_test.dart) into the project's `test/` folder: it needs no phone or emulator and pictures the screen on eight windows, light, dark and with 200% text. Always open the small phone and the large text pictures, because text that touches a drawing passes every automatic check. If nothing can render, say so plainly.

---

## Context Pointers — Load What the Branch Requires

Each reference file owns one concern. Load the files matching your active branch before editing code:

| Trigger / Branch | File to Read | What It Governs |
|---|---|---|
| **Someone asks to redesign an existing screen (Read First)** | [`references/redesign.md`](references/redesign.md) | Contract, three concepts, 15 moves that change a screen, plain to strong for common screens, before and after check |
| **Every new screen or major redesign (Read First)** | [`references/design-lead.md`](references/design-lead.md) | 5-line Direction, Token Plan, Two-Altitude Reflex Check, 2026 Web & Mobile Anti-AI Calibration |
| **Layout restructuring & multi-device adaptation** | [`references/adaptive-composition.md`](references/adaptive-composition.md) | Ranking and arranging content, 9 compositions to choose from, 6 archetypes, 5 width classes plus short windows, foldables, split screen, large text and input types |
| **Writing the layout code, or checking it on every screen** | [`references/adaptive-code.md`](references/adaptive-code.md) | Tested Flutter shell, split view and window test, CSS shell and container queries, `scripts/screens.mjs` |
| **Flutter app (`pubspec.yaml` present)** | [`references/flutter-path.md`](references/flutter-path.md) | Existing-architecture lock (`flutter_bloc` / `flutter_riverpod`), M3 `ColorScheme`/`TextTheme`, vetted packages, 60/120fps performance pass |
| **Web app, storefront, portfolio, or landing (`package.json` / HTML / CSS)** | [`references/web-path.md`](references/web-path.md), [`references/web-showcase.md`](references/web-showcase.md) | 12 Studio Web Archetypes (Storefronts, Fintech/Accounting/HR/Ops/Inventory Dashboards, Editorial & Dev Portfolios), Bento/Table/Chart craft, Core Web Vitals |
| **Arabic, Hebrew, Persian, Urdu, or `dir="rtl"`** | [`references/rtl.md`](references/rtl.md) | Logical mirroring, directional icon flipping, `<bdi>` mixed-text isolation, Arabic/Hebrew type & `0` tracking (overrides Latin rules) |
| **Korean, Japanese, or Chinese** | [`references/cjk.md`](references/cjk.md) | Script-native font families, line-breaking, weights, no italic |
| **Auditing an existing screen for slop** | [`references/signs.md`](references/signs.md) | Line-by-line audit checklist pairing every slop sign with its structural fix |
| **Exact starting scales & neutral ramps (Web)** | [`references/tokens.md`](references/tokens.md) | Graphite/Warm/Ink Light & Dark hex ramps, color roles, type scale, nested radii, depth levels (edges and soft shadows), Apple style recipe, motion timings |
| **Consumer mobile app, or the user shows polished app boards** | [`references/app-showcase.md`](references/app-showcase.md) | What makes those boards work, screen by screen structure, parts, photos, practice loop, three worked apps |
| **Finding the one memorable part** | [`references/signature.md`](references/signature.md) | Four questions, shapes that carry a moment, how to test it |
| **Building parts, tables, charts, empty and error states** | [`references/components.md`](references/components.md) | Every state of each part and the details people notice |
| **Judging a render and improving it** | [`references/critique.md`](references/critique.md) | Ten scores, the improvement round, faults that pass automatic checks |
| **Hero scenes, product previews, or generated art** | [`references/visuals.md`](references/visuals.md), [`references/refs.md`](references/refs.md), [`references/effects.md`](references/effects.md) | Deciding whether a visual is needed, prompt recipe, cutout blending, glyph/duotone code treatments |
| **Deep UX rules & native mobile pre-delivery gate** | [`references/quick-reference.md`](references/quick-reference.md), [`references/pro-rules.md`](references/pro-rules.md) | 119 stack-agnostic UX rules (`quick-reference.md`) and mobile touch/safe-area/contrast gate (`pro-rules.md`) |
| **Animated before/after redline video requested** | [`references/story-video.md`](references/story-video.md) | Building `story.html` and rendering the morphing MP4 via `scripts/story.mjs` |

---

## Searchable Design Intelligence (`scripts/search.py`)

Ground visual decisions in the bundled Python 3 stdlib search engine (`<skill folder>/scripts/search.py`; use `python` on Windows, `python3` on macOS/Linux — never auto-install Python or system packages):

```bash
# 1. Complete design-system recommendation (tune --density 1-10, --variance 1-10, --motion 1-10)
python "<skill folder>/scripts/search.py" "<product> <industry> <keywords>" --design-system --density 6 --variance 6

# 2. RTL-safe style or product filtering (full | partial | caveats)
python "<skill folder>/scripts/search.py" "minimalism swiss clean" --domain style --rtl=full

# 3. Focused UX, color, typography, chart, or icon lookup (one dominant intent, 2-5 terms)
python "<skill folder>/scripts/search.py" "error summary validation" --domain ux

# 4. Stack-specific implementation mechanics
python "<skill folder>/scripts/search.py" "rebuild list performance" --stack flutter

# 5. Full light and dark color roles from one brand color, contrast already measured (css | flutter | json)
python "<skill folder>/scripts/palette.py" "#7a1f3d" --format css

# 6. Optional: persist design system to project root when requested
python "<skill folder>/scripts/search.py" "<query>" --design-system -p "<Project>" --persist -o "<project-root>"
```

**Query Contract:** One dominant intent per query (2–5 terms). Domains: `product`, `style`, `color`, `typography`, `google-fonts`, `ux`, `landing`, `icons`, `gsap`, `chart`, `react`, `web`. Stacks (22): `flutter`, `react`, `nextjs`, `shadcn`, `html-tailwind`, `vue`, `svelte`, `astro`, `nuxtjs`, `nuxt-ui`, `angular`, `laravel`, `react-native`, `swiftui`, `jetpack-compose`, `threejs`, `javafx`, `wpf`, `winui`, `avalonia`, `uno`, `uwp`. Verify relevance before applying; **retry once** with a narrower query on empty/off-topic output, and label built-in fallback guidance honestly if still unmatched. Never persist unverified output. The catalog is in English, so translate an Arabic brief first. A `--design-system` answer may open with **Read first: change these**, the parts that break this skill's own rules. Apply those notes before using anything below them.

---

## Execution Flow (Follow in Order)

### Step 1 — Study the Project, Architecture & Screen (Mandatory)
1. **Deep Project Study:** Inspect `pubspec.yaml` / `package.json`, theme/token files, brand colors/fonts, `assets/` images, router/routes, existing screens, state management (`flutter_bloc`, `flutter_riverpod`, etc.), and l10n/RTL. **Lock existing architecture & real brand identity** — never introduce competing state libraries or break business logic, routes, or API contracts. If no real brand color exists yet, derive a committed one from the product's world via `scripts/palette.py`.
2. **Classify Surface Register & Style Fit:** Decide from the project's real domain which register governs the screen:
   - **Consumer Mobile App** → load [`references/app-showcase.md`](references/app-showcase.md) and commit to one of the **11 Board Archetypes** (Curved Brand Header + Sheet, Full-Bleed Photo + Scrim, Monochrome Gallery, Gamified Soft-Tinted Companion, Commerce Grid + Elevated Center FAB, Vertical Rail Split, Fintech Wallet & KYC, High-Contrast Dark Chrome + White Body, Learning/Courses & Job Marketplace, Physical-Object Dark-Card Contrast, or Brand-Drenched Interactive Customizer). Never flatten a consumer app into a timid grey B2B admin panel.
   - **Web Dashboard, SaaS, Storefront, or Portfolio** → load [`references/web-showcase.md`](references/web-showcase.md) + [`references/web-path.md`](references/web-path.md) and commit to one of the **12 Studio Web Archetypes** (4 Storefronts: Tech Flagship, Monochrome Fashion, Dynamic Lifestyle/Sport, Warm Luxury Editorial; 6 Dashboards: Executive Fintech Bento, Hybrid Icon-Rail + Top-Pill, Minimalist Accounting/Close, Deep-Contrast Analytics/LMS, Visual Fleet/Kanban Ops, Catalog & Inventory Tables; 2 Portfolios: Bold Editorial/Swiss, Developer Dark). Keep exact shell proportions, 1 color-drenched focal KPI/card at most, peak-only chart highlights, aligned `tabular-nums` tables, and clean responsive collapse.
3. **Observe the real screen:** Render/screenshot if a dev server or device is running; if given only a live URL, capture via `node "<skill folder>/scripts/snapshot.mjs" <url> redesign/original.html` (`--dark`/`--light`); if given only a screenshot, rebuild it as one static HTML file first and treat that as the original; otherwise reconstruct the rendered hierarchy from the widget/DOM tree.
4. **Choose the mode:**
   - **Build New** → full autonomous design via [`references/design-lead.md`](references/design-lead.md) (+ [`references/app-showcase.md`](references/app-showcase.md) for consumer mobile).
   - **Redesign** → the default when the user says redesign, better, professional or أعد التصميم. Follow [`references/redesign.md`](references/redesign.md): new composition, every feature kept, no pause for approval. Use [`references/signs.md`](references/signs.md) to see what to remove.
   - **Polish** → only when the user asks for small fixes or to keep the layout. If the screen already has zero slop, say so plainly and propose at most 2–3 exact refinements.
- *Completion criterion:* Project domain, Surface Register (and Board Archetype if consumer mobile), locked brand color/font/state architecture, locale direction (LTR/RTL), and audit diagnosis are explicitly established.

### Step 2 — Set Design Direction & Defeat AI Reflexes
1. Read [`references/design-lead.md`](references/design-lead.md) (and [`references/app-showcase.md`](references/app-showcase.md) for consumer mobile) and run 1–2 targeted `search.py` or `palette.py` queries when needed.
2. Write the **User's #1 Job**, the **5-Line Direction** (*Product, Character, World, Moment, Signature*), and the **Compact Token & ASCII Wireframe Plan** (showing the 3-tier hierarchy + Compact `< 600` & Expanded `≥ 840`).
   Then sharpen the Moment with [`references/signature.md`](references/signature.md).
3. Run the **Two-Altitude Category-Reflex Check** (reject both category clichés and obvious anti-clichés like cream/terracotta broadsheets or `#111` + acid-green terminals).
4. **Decide and build immediately.** A request to design or redesign is permission to execute end-to-end: choose the direction, build production-grade code in the same turn, and explain the choices in the report. Pause only before paid image generation, before replacing a real brand, or when the user explicitly asked for options first.
- *Completion criterion:* A committed, brand-respecting Direction + Light/Dark token plan + ASCII wireframe passes both reflex checks.

### Step 3 — Compose Adaptive Screen Structure
1. Read [`references/adaptive-composition.md`](references/adaptive-composition.md) and your platform path ([`references/flutter-path.md`](references/flutter-path.md) or [`references/web-path.md`](references/web-path.md)), plus [`references/rtl.md`](references/rtl.md) or [`references/cjk.md`](references/cjk.md) when applicable.
2. Rank the content, sketch **two different compositions** and pick one with a reason. The archetypes in the same file are starting points, not templates. Then:
   - Establish **one bright focal anchor** and **one primary CTA** (demote duplicate CTAs).
   - Replace repetitive nested/equal cards with section containers, `1px` hairlines, unified KPI strips, and `3–4` chunked form sections.
   - Map adaptive transitions across **Compact (`< 600`)**, **Medium (`600–839`)**, **Expanded (`840–1199`)**, **Large (`1200–1599`)** and **Extra large (`≥ 1600`)** windows, or the project's own breakpoints. Decide separately for short windows such as a phone on its side.
- *Completion criterion:* Every data group, CTA, and adaptive breakpoint has a non-redundant structural role while 100% of product features remain intact.

### Step 4 — Execute the Nine Craft Passes in Order
Apply each pass completely across the screen before moving to the next (spacing rhythm alters how everything else reads; copy length dictates type and layout; visuals and motion fit an already-working screen):

1. **Spacing:** Strict `4px` / `8px` grid (`4, 8, 12, 16, 20, 24, 32, 48, 64`). Tight inside groups, generous between sections (`inner < padding < section`). Equal siblings share identical heights, padding, and gaps. Align icon columns and right/end-aligned numeric columns cleanly.
2. **Color:** Match the active Register's commitment level:
   - *Consumer Mobile / Brand:* **Committed** brand color on the hero header/banner, primary CTA, active pill/tab, and key badges + crisp `#FFFFFF`/`#F7F8FA` (or `8–12%` brand-tinted) surfaces in Light Mode and stepped surfaces in Dark Mode (`references/app-showcase.md`).
   - *Product / SaaS:* **Restrained** world-tinted neutral ramp (Canvas → Surface → Raised Surface → `6–10%` Hairline) + 3 ink roles + 1 deliberate accent (`≥ 4.5:1` contrast), named by job (`references/tokens.md`).
   Zero hue-to-hue surface gradients, gradient text, colored glows, neon borders, or side-stripe callouts. Independent Light and Dark verification (`≥ 4.5:1` body/placeholder text, `≥ 3:1` controls). Give every surface a findable edge with hairline, soft neutral shadow, or light top edge on dark.
3. **Icons:** One vector line set (`phosphor_flutter` / `lucide_icons_flutter` / `lucide-react` / `@phosphor-icons/react`, or the repo's existing single set) at consistent size (`16–20px`) and stroke (`1.5–2px`), inheriting text-role color. Zero emoji in UI chrome. Use small semantic dots for category/status color instead of rainbow icon badges.
4. **Copy:** Context-first titles (no `Welcome back! 👋`), plain domain verbs (`Save branch`, not `Submit`), short placeholders (`Search`), explicit comparison references (`+12% vs last month`), sentence case, zero exclamation marks, zero hype words (`seamless`, `supercharge`, `AI-powered`), zero trailing periods on labels/buttons, and plausible domain mock data (never invent fake marketing testimonials/proof).
5. **Type:** Brand font or character-matched family (loaded once via theme / `next/font`). Combine size, weight (`400–700`, strong `≥ 2.5–3:1` hero-to-body contrast, never flat), and ink role for unmistakable hierarchy. Sentence case (no tracked ALL-CAPS eyebrows), `0` tracking on Arabic/Hebrew and small text, `tabular-nums` on every price/date/metric, and minimum `11–12px` captions.
6. **Layout:** Strict 3-tier hierarchy on mobile (Focal Anchor → Scannable Control Strip → Uniform Grid/List + Pinned Bottom Dock/Nav, `20px` side margins, `44×44px` minimum touch targets). Real desktop proportions (sidebar `240–280px` + fluid workspace capped `1200–1440px`; prose capped `65–75ch`; landing heroes edge-to-edge or asymmetric). Ship all 4 async states (*skeleton*, *empty*, *error+retry*, *content*) and all interactive/form states (*default*, *hover/pressed*, *focus*, *disabled*, *validation*, *submitting*, *feedback*).
7. **Details:** Depth on purpose: cards rest at level 1, the focal hero/primary CTA sits at level 2, sheets/menus/dialogs float at level 3, fields are softly recessed, and rows inside a card stay flat. Nested corner radii (`inner = outer − padding`, min `4px`): on **Consumer Mobile**, pick ONE cohesive button style app-wide (`12–16px` rounded rect OR `999px` full pill), `16–20px` cards, `24–32px` sheets; on **Product/SaaS**, controls `8–10px`, cards `12–16px`, panels `16–20px`. Match chart type to data; visible keyboard focus rings and subtle surface-step active states.
8. **Visuals & Real Imagery (Mandatory — Never Empty Boxes):** Strip glossy blobs, orbs, and filler clip-art, but **never ship lifeless text-only placeholders where real visuals belong**. Follow this exact 3-tier imagery priority:
   - *(1) Project assets* (`assets/`, `public/`) first.
   - *(2) AI-generated bespoke visuals* (using the available image-generator tool, e.g., studio product renders, 3D matte vehicles/mascots, hero banners matched to the brand palette) for signature focal moments.
   - *(3) Verified real web photos* (e.g., Unsplash/Pexels portraits for avatars, food, products, places — always with a clean `onerror` fallback so zero broken images ship).
   Combine real photography/generated art with crisp code-drawn maps, gauges, cards, and charts (`references/visuals.md`, `references/app-showcase.md`, `references/web-showcase.md`).
9. **Motion & Tactile Micro-Interactions:** Strip sloppy ambient loops (`animate-pulse` on static buttons, `transition-all`, bouncy springs), and **ship crisp, physical, 60fps motion** that makes the UI feel alive:
   - *Staggered Entrance:* Smooth `260–380ms` reveal (`30–50ms` stagger, `cubic-bezier(0.22, 1, 0.36, 1)` / `Curves.easeOutCubic`, `transform` + `opacity` only) that never leaves content invisible.
   - *Data Motion:* Smooth ease-out count-up on KPI figures (`350–500ms`), chart bars/progress tracks growing to value (`420ms`), and a subtle live status pulse **only** on real-time telemetry (online driver, active shift).
   - *Interactive Feedback (`120–180ms`):* Subtle card hover lift (`-2px`), physical button press (`scale(0.97)`), smooth sidebar/drawer transitions, and brief row confirmation highlights. Always honor `prefers-reduced-motion` / `MediaQuery.disableAnimationsOf(context)`.
- *Completion criterion:* All 9 passes are reflected in code with zero hardcoded off-theme literals or leftover slop signs.

### Step 5 — Run Resilience, Performance & Quality Gate
1. **Every Screen Test:** On the web run `node "<skill folder>/scripts/screens.mjs" <url or file> redesign/screens` and look at the pictures. In Flutter run the window test from [`references/adaptive-code.md`](references/adaptive-code.md). Together they cover `320` to `2560` wide, landscape, foldable, RTL and `200%` text. Check by hand what they do not: keyboard insets, safe areas, and `Expanded`/`Flexible`/`Wrap` protection on every horizontal row (and button `minimumSize` constraints inside rows).
2. **RTL & Theme Parity:** Verify logical directional properties, mirrored directional chevrons, isolated LTR tokens (`<bdi>` / `dir="ltr"`), and independent Dark Mode contrast (`≥ 4.5:1`).
3. **Platform Performance & Tooling Check:** Apply the performance pass in [`references/flutter-path.md`](references/flutter-path.md) or [`references/web-path.md`](references/web-path.md) (and [`references/pro-rules.md`](references/pro-rules.md) for mobile apps). Run project analyzer/linter/tests and inspect live render/screenshots when available.
4. **Nothing lost:** For a web redesign run `node "<skill folder>/scripts/compare.mjs" <old> <new> redesign/compare.png` and answer every line under CHECK: renamed, moved or lost. Lost items go back in.
5. **Critique rounds:** Look at the rendered pictures and score them with [`references/critique.md`](references/critique.md). Fix the two lowest, render again, at least two rounds for a new screen.
6. **Chanel's Rule:** Remove one unnecessary border, badge, or duplicate control before finishing.
- *Completion criterion:* Zero layout overflows, zero analyzer/build errors, all tests green, and every item in the Checklist below satisfied.

### Step 6 — Deliver Concise Design Report
Report the 5-line Direction, the structural/adaptive upgrades made, a brief summary of key craft passes, verification results, and any image prompts (or load [`references/story-video.md`](references/story-video.md) if a story video was requested).

---

## Hard Guardrails (Never Violate)

- **Never rename the product** (even if its name contains AI) and never replace a real brand logo; if the logo itself is slop (emoji/sparkle gradient tile), redraw it flat as a clean wordmark or single-color glyph.
- **Never trade one cliché for another:** do not swap removed decoration for glassmorphism, film grain, noise overlays, neon borders, or gratuitous bento grids.
- **Never invent features, customer counts, testimonials, or unverified claims:** preserve 100% of real product logic and mark any empty marketing proof slot visibly for the user to fill.
- **The user's own references win over this skill's taste:** when they show a look they want, match its level and mood. Keep contrast, touch size, visible edges and honest content, and do not copy another product's brand.
- **Never fall back to one house style:** let the product's world and Creative Register (`references/design-lead.md`) drive the palette, type, density, and visual tension.

## Final Delivery Checklist

- [ ] Direction written, existing brand/architecture locked, and Two-Altitude Reflex Check passed
- [ ] Redesign: old and new differ in shape and not only in color, one large move is nameable in two words, every old action and figure is still there
- [ ] Two compositions compared, one chosen with a reason; it passes the squint, grayscale, swap the name and neighbours checks
- [ ] Single primary CTA and one bright focal moment; chrome stays quiet
- [ ] Adaptive across Compact (`< 600`), Medium (`600–839`), Expanded (`840–1199`), Large (`1200–1599`) and Extra large (`≥ 1600`), and on a phone on its side, with zero overflow at `320px` and `200%` font scale
- [ ] Strict `4/8px` spacing grid (`inner < padding < section`) and nested radii (`inner = outer − padding`)
- [ ] Light + Dark themes independently verified at `≥ 4.5:1` text contrast and `≥ 3:1` control contrast
- [ ] Zero AI tells: no purple/hue gradients, glows, gradient text, cream/sand reflex canvas, tracked ALL-CAPS eyebrows, `01/02/03` scaffolding, side-stripe borders, nested/identical card walls, or emoji icons
- [ ] Every card, field, button and floating layer has a visible edge from the depth levels (`references/tokens.md`), in Light and Dark; no flat borderless boxes, no colored or heavy shadows
- [ ] One line-icon set at uniform size/stroke; `tabular-nums` on all figures; sentence-case plain copy
- [ ] RTL/CJK rules applied where relevant (`0` Arabic tracking, logical properties, mirrored directional icons, `<bdi>` mixed text)
- [ ] All 4 async states (skeleton, empty, error+retry, content) and form submission states implemented
- [ ] Motion animates `transform`/`opacity` only on a single ease-out curve and honors reduced motion
