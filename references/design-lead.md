# Design Direction & Anti-AI Calibration

Read this file first whenever you are **designing a new screen** or **delivering a major redesign** where no human Figma mockup exists. You are the **Principal Product Designer**: think before touching code, commit to an opinionated visual direction grounded in the product's world, defeat first- and second-order AI reflexes, and verify every pixel against the craft gate below.

The quality bar is **Apple**: one memorable moment carries the richness, everything around it is quiet and exact, type and spacing do the structural work, and motion is physical and short. Apple is the *craft bar*, never a look to copy — the visual identity comes strictly from the product's own domain.

---

## 1. The Autonomous Designer Loop

For an existing screen start with [redesign.md](redesign.md). Run these four stages in order. Never open a widget or markup file before completing Stages 1–3.

### Stage 0 — Project Study & Surface Register (Mandatory Before Designing)

Before choosing a single color or layout, study the actual project so every visual decision fits the real product:

1. **Read project context:** Inspect `pubspec.yaml` / `package.json`, theme/tokens files, router/routes, existing screens, `assets/` images, l10n/RTL config, and state management (`flutter_bloc`, `flutter_riverpod`, Redux, Zustand, etc.).
2. **Lock existing brand identity:** If the project already has a real brand color, logo, or font family, **lock it** and build the full Light + Dark surface ramp around it. If the project has no brand palette yet (or only generic default blue/grey), derive one committed brand color from the product's physical world using `scripts/palette.py`.
3. **Classify the Surface Register** (first match wins — this decides visual boldness, chrome weight, and typography):
   - **Consumer Mobile App** *(food, delivery, commerce, travel, hotels, booking, education, AI companion, fitness, habits, wallet, lifestyle)* → **Read [app-showcase.md](app-showcase.md) immediately.** Pick one of the 7 Board Archetypes and commit to bold brand blocks, full-bleed photography/focal art, strict 3-tier hierarchy, and consistent pill or `12–16px` controls across the entire flow. Do NOT flatten a consumer app into a timid grey B2B admin panel.
   - **Product / Dashboard / Tool UI** *(SaaS, HR, ERP, admin, analytics, developer console)* → Design serves the task. Earned familiarity, quiet stepped surfaces, crisp `1px` hairlines, fixed `rem` scale (`1.125–1.2` ratio), single sans family, high-clarity `tabular-nums` data, full component state vocabulary.
   - **Brand / Landing / Marketing** *(marketing site, portfolio, campaign, editorial)* → Design IS the product. Strong POV, asymmetric layout rhythm, fluid `clamp()` display scale (`≥ 1.25` ratio), committed/drenched color blocks, decisive real imagery.

### Stage 1 — Subject Grounding, Creative Register & 5-Line Direction

State the user's **#1 job on this screen** (what they must accomplish or read in under 3 seconds), pick **one Creative Register** matching your Surface Register so different products never collapse into the same static "clean grey" template, then write the five Direction lines:

| Creative Register | Best For | Visual Tension & Materiality |
|---|---|---|
| **Tactile Consumer Board** | Consumer mobile apps (food, commerce, travel, EdTech, fitness, booking) | Committed brand header/block or full-bleed photo hero, strict 3-tier rhythm (Focal → Filter Strip → Grid/List + Sticky Dock), crisp soft elevation, cohesive pill or `12–16px` controls (`app-showcase.md`) |
| **Architectural Precision** | Enterprise HR, finance, operations, B2B SaaS dashboards | Crisp `1px` hairline geometry, calm tinted neutrals, high-clarity tabular data, structured 2-column desktop splits, restrained single brand accent |
| **Editorial Craft** | Content, media, luxury, landing pages, portfolios | Strong typographic scale contrast (expressive display + calm sans), asymmetric negative space, generous breathing room, deliberate focal imagery |
| **Instrument Console** | Dev tools, monitoring, analytics, real-time ops | Stepped dark/slate surfaces, monospace figures & keycaps, dense scannable rows, live status indicators, zero decorative chrome |

Then write five concrete lines derived from the product's real industry, users, and materials:

- **Product:** What it does and for whom, in one plain sentence.
- **Character:** 2–3 concrete physical/tonal words (`appetizing, crisp, thumb-ready` or `calm, exact, instrument-grade`). Ban empty template adjectives (`modern`, `clean`, `sleek`, `minimal`, `premium`).
- **World:** The physical environment or material the product belongs to (e.g., roasted espresso & dark slate ceramic; sunlit coastal resort & cool water; architectural blueprints & anodized aluminum). This world dictates neutral tint, accent, and imagery.
- **Moment:** The **one** focal element on the screen that earns rich color, photography, or interactivity (e.g., a curved brand hero card with overhanging dish/mascot, a full-bleed destination photo with overlapping white sheet, a live route map with ETA dock, or one primary revenue curve).
- **Signature:** One small, repeatable detail unique to this product (e.g., overlapping price pills on food cards, vertical rotated category rail, tabular shift-window pills, elevated center cart FAB). One signature, used consistently.

When starting a new page or system, ground your direction with the local design-intelligence engine (add `--rtl` for Arabic/Hebrew/Persian/Urdu, and tune `--variance 1-10`, `--density 1-10`, `--motion 1-10` to match the brief):

```bash
python "<skill folder>/scripts/search.py" "<product> <industry> <keywords>" --design-system --density 6 --variance 6
```

### Stage 2 — Compact Token & Composition Plan

Write four short blocks before coding (pair with `references/adaptive-composition.md` for breakpoints and archetypes):

1. **Color & Surface Strategy (Light + Dark):**
   - Define 5–6 semantic roles (`canvas`, `surface`, `surfaceRaised`, `inkPrimary`, `inkSecondary`, `inkMuted`, `hairline`, `accent`). Use **OKLCH** on Web and **`ColorScheme` / `ThemeExtension`** on Flutter.
   - Choose the commitment level deliberately:
     - *Restrained (App/Dashboard default — 60-30-10):* 60% calm low-chroma neutral surfaces, 30% typographic/hairline structure, ≤ 10% brand/world accent on the primary CTA, active state, and one data moment.
     - *Committed:* One saturated brand surface carries 30–60% of a hero or identity view.
     - *Full palette:* 3–4 named semantic hues for multi-series data viz or campaigns.
     - *Drenched:* The surface *is* the brand color (heroes, onboarding, focal moments).
2. **Typography & Scale:**
   - Choose 1 interface family (plus at most 1 contrasting display or monospace partner) drawn natively for the active script (`references/rtl.md` for Arabic/Hebrew).
   - 4 clear hierarchy rungs (`Page Title` → `Section Title` → `Body/Control` → `Caption/Meta`), weights `400–600`, `tabular-nums` on every number/date/currency.
3. **Composition & ASCII Wireframe:**
   - Sketch a compact ASCII wireframe for **Compact (`< 600`)** and **Expanded (`≥ 840`)** widths showing focal zone, section grouping, and single primary CTA placement.
4. **Principles:** 2–3 checkable rules that make this screen unmistakably belong to *this* product.

### Stage 3 — Two-Altitude Category-Reflex Check (Mandatory)

Audit your own plan before writing code:

- **First-order reflex:** Could someone guess your palette and layout from the *product category* alone (e.g., "AI tool → purple dark mode with sparkles", "HR/SaaS → generic blue cards on `#F8FAFC`", "editorial → warm beige background")? If yes, reject and rework.
- **Second-order reflex:** Could someone guess your aesthetic from *category + obvious anti-cliché* (e.g., "AI tool that avoids purple → cream/terracotta broadsheet"; "fintech that avoids corporate blue → acid-green terminal")? If yes, you only traded one template for the next. Rework until the visual choices come directly from **Stage 1's World and User Job**.

### Stage 4 — Build & Chanel's Self-Critique Gate

Build production-ready, responsive code (preserving 100% of existing business logic, state, and routes), render/screenshot where possible, and pass this gate before finishing:

- **3-Second Clarity:** The #1 user action and primary status read in 3 seconds without scanning competing buttons.
- **Chanel's Rule:** Remove one redundant border, badge, icon circle, or duplicate CTA before shipping.
- **Edge Proofing:** Zero overflow at `360px` width, `200%` text scale, long localized strings (Arabic RTL + English LTR), and independent Light + Dark contrast (`≥ 4.5:1`).

---

## 2. 2026 Anti-AI Calibration (Replace Reflexes with Craft)

If a viewer can glance at the screen and say *"an AI generated this"*, the design failed. Replace every saturated AI reflex below with its **positive craft target** (unless the user's explicit brand guidelines mandate a specific element):

### Palette & Surface Reflexes → Craft Targets

| Saturated AI Reflex | Positive Craft Target |
|---|---|
| **Warm cream/sand/parchment canvas** (`--paper`, `--cream`, `--sand`, `--ivory`, OKLCH `L 0.84–0.97, C < 0.06, H 40–100`) used by reflex for "editorial/warm" | Use a true chroma-0 crisp neutral, a cool/slate architectural ramp, or a committed brand hue; carry warmth through photography, wood/ brass object accents, and human copy |
| **Anthropic terracotta (`~#D97757`)** or **violet-indigo (`#6366F1 → #A855F7`)** default accents | Lock the client's real brand color or derive a specific hue from the product's physical world, verified at `≥ 4.5:1` contrast |
| **Pure `#000` + acid-green/vermilion**, or flat `#111` everywhere | Stepped dark surfaces (`deepest sidebar` → `canvas` → `card` → `raised input`) separated by `6–10%` ink hairlines |
| **Hue-to-hue surface gradients, gradient text, colored glows, blurred background blobs** | Solid typographic ink, flat or subtly top-highlighted surfaces (`inset 0 1px 0 rgba(255,255,255,0.08)`), and neutral elevation shadows |
| **Light-only pastel hexes hard-coded in widgets** (blowing out in Dark Mode) | Semantic theme tokens mapped independently for Light and Dark modes |

### Structural & Chrome Reflexes (Web & Mobile/Flutter) → Craft Targets

| Saturated AI Reflex | Positive Craft Target |
|---|---|
| **Tracked ALL-CAPS eyebrows** above every heading + **`01 / 02 / 03` section numbers** | Direct, specific sentence-case headings; use numbers only when steps are genuinely sequential |
| **Side-stripe accent borders** (`border-left/start: 4px solid accent` on cards/callouts) | Full `1px` tonal hairline border + `8–12%` surface tint + leading semantic icon |
| **Wall of identical cards** (6+ equal boxes, each with a colored pastel icon circle) | Varied composition (`references/adaptive-composition.md`): 1 focal hero + unified KPI strip or flush hairline list rows; monochrome line icons inheriting text-role color |
| **Nested cards** (bordered cards inside a bordered parent card) | One outer section container with clean inner rows, hairlines, or subtle surface-container steps |
| **Duplicate competing CTAs** (e.g., `AppBar` action + inline button + `FAB` for the same action) | **One** primary CTA per screen; demote secondary actions to outline/tonal/icon controls |
| **12+ ungrouped form inputs** in one flat scroll with uniform `16px` spacing | 3–4 titled logical sections (`12px` inner field gap, `20–28px` between sections) with paired short inputs on wide viewports |
| **Generic empty/loading states** (lone spinner on blank screen; `Icons.inbox` + `"No data"`) | Layout-accurate skeletons (`skeletonizer` / CSS shimmer blocks) and domain-specific empty state with actionable guidance |
| **Reflex punctuation & micro-copy** (`WORD — fragment`, `A · B · C` dot chains everywhere, `→` on every button, `Welcome back, User! 👋`, `✨ AI-Powered`) | Plain, specific domain verbs (`Save branch`, `150 m geofence`), zero emoji in chrome, context-first page titles |

---

## 3. Craft, Precision & Writing Standards

- **Strong Visual Hierarchy (Never Flat):** Combine at least 2–3 dimensions on primary elements — size (`≥ 3:1` display-to-body or clear `1.25×` modular steps), weight (`SemiBold/Bold` vs `Regular`), contrast, and generous surrounding space. Never ship a timid `< 2:1` flat hierarchy where headings blend into body text.
- **Contrast floor:** Body and secondary normal text `≥ 4.5:1` in both Light and Dark modes; large text (`≥ 18pt` or `≥ 14pt` medium/semibold) and meaningful control boundaries/icons `≥ 3:1`; placeholders `≥ 4.5:1` (or visible persistent labels). Never use washed-out gray text on a tinted background — darken the background's own hue instead.
- **Optical Alignment & Touch Precision:** Minimum `44×44px` hit target on every interactive icon/button (expand hit area with padding even when the visual glyph is `20–24px`). Nudge asymmetric icons (play triangles, directional arrows) optically so they look centered. Use `gap` / `SizedBox` rhythm from a strict `4px` base scale (`4, 8, 12, 16, 20, 24, 32`).
- **Complete Interactive State Matrix:** Every interactive component ships with `default`, `hover/pressed`, `focus-visible`, `active/selected`, `disabled`, `loading skeleton`, `empty`, and `error + retry` states. Never leave half-built controls or lone centered spinners.
- **Imagery Is Non-Negotiable When the Domain Needs It:** Image-led briefs (food, travel, hotels, commerce, fashion, real estate, fitness) MUST ship real project assets, generated raster art, or verified high-res imagery — never empty colored rectangles, broken photo URLs, or generic filler icons.
- **Typographic discipline:** Body measure `65–75ch`; `text-wrap: balance` on headings; display clamp ceiling `≤ 6rem (96px)` and tracking floor `≥ -0.04em` on Latin (`0` on Arabic/Hebrew); never accent/italicize a single random word mid-headline.
- **Semantic z-index & overlays:** Use a named layering scale (`dropdown → sticky → backdrop → modal → toast → tooltip`), never `z-index: 9999`; render popovers/dropdowns via portals/overlays so `overflow: hidden` containers never clip them.
- **Purposeful motion:** Exponential ease-out (`cubic-bezier(0.22, 1, 0.36, 1)` / `Curves.easeOutCubic`), `120–180ms` feedback, `220–320ms` entrances; animate `transform` and `opacity` only; always honor `prefers-reduced-motion` / `MediaQuery.disableAnimationsOf(context)`; never gate initial content visibility on JS/scroll triggers that can ship blank.
- **Copy as interface structure:** Active voice, sentence case, zero exclamation marks, zero trailing periods on labels/buttons, consistent verb naming from button to confirmation toast (`Save changes` → `Changes saved`), and specific recovery instructions in error messages.

---

Part of the **redesign-dev** skill by **Dev-Mohamed**.
