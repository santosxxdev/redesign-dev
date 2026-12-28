<div align="center">

# redesign-dev

**An Autonomous Principal UI/UX Designer in a skill — for Flutter & the Web.**

Not a code generator that ships the usual AI look. A senior design lead that thinks first, establishes a
committed visual direction from the product's own world, composes adaptive multi-device layouts, and ships
production-grade interfaces to an Apple-grade craft bar — whether building from scratch or transforming an
existing screen.

<br/>

![scope](https://img.shields.io/badge/scope-Flutter_%7C_Web-111111?style=flat-square)
![modes](https://img.shields.io/badge/modes-build_%2B_redesign-2563EB?style=flat-square)
![data](https://img.shields.io/badge/catalog-80_styles_%C2%B7_192_palettes_%C2%B7_119_UX_rules_%C2%B7_22_stacks-15803D?style=flat-square)
![agent](https://img.shields.io/badge/built_for-Google_Antigravity_%7C_Claude_%7C_Gemini-B45309?style=flat-square)

<sub>Created & architected by <b>Eng. Mohamed Abdelfattah (Dev-Mohamed)</b> · <a href="https://github.com/santosxxdev">@santosxxdev</a></sub>

</div>

---

## About the Creator

**`redesign-dev`** was designed and built from the ground up by **Eng. Mohamed Abdelfattah (`Dev-Mohamed`)** — a Software Engineer specializing in **Flutter, Mobile Architecture, and Modern Web Engineering**.

**Why I built it:** Every time AI coding agents build a screen without strong design direction, they fall into the exact same predictable habits — glowing purple gradients, emoji labels, walls of identical cards, broken RTL mirroring, off-grid spacing, and layout overflows on real phones. I built `redesign-dev` so any engineer can summon a disciplined **Principal Product Designer** directly inside their coding workflow — one that respects existing project architecture (`BLoC`, `Riverpod`, `Clean Architecture`, `Tailwind v4`, `shadcn/ui`), thinks through information architecture before writing a single line of code, and consistently produces flagship screens without waiting on external mockups.

---

## Why This Exists

> The rule it never breaks: **nobody should be able to look at the result and say "an AI made that."**

`redesign-dev` replaces generic AI reflexes with four concrete design systems:
1. **Autonomous Design Direction (`references/design-lead.md`)** — Picks a **Creative Register** (*Architectural Precision*, *Tactile Spatial*, *Editorial Craft*, or *Instrument Console*), writes a 5-line Direction, and runs a Two-Altitude Category-Reflex Check before touching code.
2. **Adaptive Multi-Device Composition (`references/adaptive-composition.md`)** — Replaces identical card walls with focal hierarchy, single primary CTA discipline, 9 compositions to choose from, 6 screen archetypes, 5 width classes (`Compact < 600`, `Medium 600–839`, `Expanded 840–1199`, `Large 1200–1599`, `Extra large ≥ 1600`), rules for landscape phones, foldables, split screen and large text, and overflow proofing.
   - **Bold redesign of an existing screen** (`references/redesign.md`): contract, three concepts, 15 moves, and `scripts/compare.mjs`, which puts old and new side by side and lists anything that was lost.
   - **Consumer app boards, signature moments, finished parts and self-critique** (`references/app-showcase.md`, `signature.md`, `components.md`, `critique.md`) with worked designs in `examples/`, and `scripts/palette.py` for full light and dark color roles from one brand color.
3. **Platform-Native Performance Paths (`flutter-path.md` & `web-path.md`)** — Locks existing project architecture (`flutter_bloc` or `flutter_riverpod` on Flutter; Next.js/React/Tailwind v4 on Web) and enforces 60/120fps Flutter rendering hygiene and Core Web Vitals (`CLS < 0.1`, `LCP < 2.5s`, `INP < 200ms`).
4. **Searchable Local Design Intelligence (`scripts/search.py`)** — 80 styles, 195 product palettes & reasoning profiles, 74 font pairings, 105 icons, 17 GSAP presets, 25 chart types, 119 UX guidelines, and 22 stacks — all queryable offline via Python 3 stdlib.

---

## Using `redesign-dev` in Google Antigravity (Complete Guide)

### 1. Install in Antigravity

Clone or copy this folder into your global Gemini/Antigravity skills directory (available across every workspace):

```bash
# Windows (PowerShell)
git clone https://github.com/santosxxdev/redesign-dev.git "$env:USERPROFILE\.gemini\config\skills\redesign-dev"

# macOS / Linux
git clone https://github.com/santosxxdev/redesign-dev.git ~/.gemini/config/skills/redesign-dev
```

For **Claude Code**, clone into its own skills folder instead:

```bash
# Windows (PowerShell)
git clone https://github.com/santosxxdev/redesign-dev.git "$env:USERPROFILE\.claude\skills\redesign-dev"

# macOS / Linux
git clone https://github.com/santosxxdev/redesign-dev.git ~/.claude/skills/redesign-dev
```

*(Requires **Python 3** with standard library only, zero pip dependencies. The browser checks also need Node 22+ and Chrome or Edge.)*

**Open your own project, not the skill folder,** then call the skill there. One line is enough:

```text
/redesign-dev اعمل إعادة تصميم للشاشة
/redesign-dev @lib/features/home/home_page.dart
```

It finds the screen, redesigns it in your code and shows you the result, without stopping for approval.

### 2. How to Summon It in Antigravity

You can trigger `redesign-dev` in two ways inside Antigravity chat:

- **Explicit Slash Command (Recommended for maximum precision):**
  Type `/redesign-dev` followed by `@` file mentions of the screen(s) you want designed or upgraded.
- **Automatic Discovery:**
  Ask naturally to design, redesign, polish, or audit a screen — Antigravity automatically loads `redesign-dev` when the task matches UI/UX craft.

### 3. The Prompt Formula for Flagship-Level Screens

One line works. To steer the result, add any of these:

1. **Target Screen(s):** Tag the exact file(s) with `@path/to/screen.dart` (or `.tsx`), or attach a screenshot of the current screen.
2. **User's Core Job & Audience:** Who uses this screen and what is the #1 action they take in 3 seconds?
3. **Hard Constraints:** Existing brand colors/theme to keep, Light + Dark mode, Arabic RTL / English LTR, Mobile + Tablet breakpoints, and zero changes to business logic/BLoC/API.
4. **Execution Mode:** It implements directly by default. Say **"Show me the Design Brief & Wireframe first"** if you want to approve the direction before code.

#### Ready-to-Use Antigravity Prompts

```text
# Flutter — Major Redesign of an Existing Screen (Preserving BLoC & Brand)
/redesign-dev @lib/features/branches/presentation/pages/branches_list_page.dart
Redesign this admin branches screen to a flagship level.
- Keep our existing BLoC cubit, l10n ARB keys, and brand colors (Light + Dark).
- Restructure the visual hierarchy for Arabic RTL + English LTR across phone (360px) and tablet (1200px).
- Eliminate clutter, enforce 4/8px rhythm, and keep 60/120fps Flutter performance.

# Flutter — Designing a Brand-New Screen from Scratch
/redesign-dev
Design a new Branch Geofence Editor screen for our HR app.
- Use Tactile Spatial / Architectural Precision register, Flutter Material 3 + flutter_bloc.
- Mobile single-column + Tablet 60/40 map/inspector split.
- Include loading skeleton, empty, error, and submit states.

# Web (React / Next.js / Tailwind v4) — Eliminating AI Slop
/redesign-dev @src/app/dashboard/page.tsx
This dashboard looks AI-generated (purple gradients, identical cards, weak hierarchy).
Run the full audit + 9 passes, keep all data wiring intact, and upgrade it to an Instrument Console dark theme with Core Web Vitals performance.
```

### 4. What Antigravity Does Under the Hood

Every time `redesign-dev` runs, Antigravity executes a strict **6-Step Principal Designer Flow**:

```text
  ┌──────────────────┐   ┌───────────────────────┐   ┌────────────────────────┐
  │ 1. Inspect Repo  │ → │ 2. Direction & Reflex │ → │ 3. Adaptive Blueprint  │
  │ Lock BLoC/Theme  │   │ Register + 5 Lines    │   │ Focal Zone + Breakpts  │
  └──────────────────┘   └───────────────────────┘   └────────────────────────┘
                                                                 │
  ┌──────────────────┐   ┌───────────────────────┐   ┌───────────▼────────────┐
  │ 6. Craft Report  │ ← │ 5. Resilience & Perf  │ ← │ 4. Nine Craft Passes   │
  │ Direction + Diff │   │ 360px/RTL/Dark/Tests  │   │ Spacing → Motion       │
  └──────────────────┘   └───────────────────────┘   └────────────────────────┘
```

### 5. Pro Tips to Get Even Stronger Screens in Your Project

- **Attach a real screenshot or let Antigravity inspect the live page:** When Antigravity sees the rendered pixels (via Chrome DevTools MCP or an attached screenshot), its visual diagnosis is dramatically sharper than reading code alone.
- **Work one screen (or one cohesive feature flow) at a time:** Applying `redesign-dev` to 1–2 related screens per turn produces far higher craft than asking to redesign 15 screens in one shot.
- **Lock your existing design tokens early:** Mention `@lib/core/theme/app_theme.dart` (or `tailwind.config` / `globals.css`) so the skill extends your real token system instead of inventing parallel colors.
- **Always ask for verification:** End your prompt with *"Run analyzer/tests and verify zero overflow at 360px and tablet widths in RTL & Dark mode"* — Antigravity will stress-test layout constraints before handing the screen back.

---

## Two Modes × Two Paths

|  | **Build New** — design from scratch | **Redesign** — elevate what exists |
|---|---|---|
| **App → Flutter** | Direction + Creative Register → M3 `ColorScheme`/`TextTheme`, BLoC or Riverpod lock, 60/120fps pass | Audit (`signs.md`) → adaptive restructure + 9 passes mapped to Flutter widgets |
| **Web** | Direction + Creative Register → OKLCH/Tailwind v4 tokens, `shadcn/ui`, Core Web Vitals pass | Audit (`signs.md`) → adaptive restructure + 9 passes on React / Next.js / Tailwind / HTML |

---

## Reference Gallery — Four Creative Registers

Every run picks a register from the product's world instead of falling back to one static template. Full notes in [`references/refs.md`](references/refs.md).

| **Architectural Precision** *(Flutter Mobile)* | **Instrument Console** *(Dark Desktop Dashboard)* |
| :---: | :---: |
| ![Architectural Precision — Flutter Mobile](references/refs/flutter-mobile-precision.png) | ![Instrument Console — Dark Dashboard](references/refs/enterprise-console-dark.png) |
| Quiet off-white canvas, single primary CTA, focal geofence map, and flush hairline list rows. | Stepped graphite surfaces, `8%` hairlines, tabular figures, keycaps, and one single-accent chart. |

| **Editorial Craft** *(Web Landing Hero)* | **Tactile Spatial** *(Tablet Split-Pane)* |
| :---: | :---: |
| ![Editorial Craft — Web Landing Hero](references/refs/editorial-web-hero.png) | ![Tactile Spatial — Tablet Split-Pane](references/refs/tactile-spatial-tablet.jpg) |
| Expressive serif contrast, quiet nav, two-action discipline, and a real product preview rising from below. | `60/40` adaptive split pairing a minimalist vector geofence map with a calm layered inspector panel. |

---

## Searchable Design Intelligence CLI

Decisions are backed by the bundled Python 3 search engine:

```bash
# Complete design-system direction (tune --density 1-10, --variance 1-10, --motion 1-10)
python scripts/search.py "hr enterprise attendance dashboard" --design-system --density 6 --variance 6

# RTL-safe style lookup
python scripts/search.py "minimalism swiss clean" --domain style --rtl=full

# Focused UX rule lookup
python scripts/search.py "error summary validation" --domain ux

# Stack-specific performance & widget guidance
python scripts/search.py "rebuild list performance" --stack flutter
```

---

## The Quality Bar

- **Quiet chrome, one bright moment.** Color and richness live in one focal element (a map, a crafted chart, a real preview) while everything around it stays calm.
- **Type and spacing do the structural work.** Strict `4/8px` grid, clear 4-level type scale, tabular figures, weights `400–600`, zero tracking on Arabic.
- **One accent, independent Light + Dark contrast.** `≥ 4.5:1` text contrast in both themes; no hue gradients, gradient text, glows, side-stripe borders, or emoji chrome.
- **Adaptive & overflow-proof.** Compact (`< 600`), Medium (`600–839`), Expanded (`840–1199`), Large (`1200–1599`) and Extra large (`≥ 1600`) layouts with zero overflow at `320px` and `200%` text scaling.
- **Performance is a release gate.** Flutter: `const`, `BlocSelector`/`select`, `ListView.builder`/`prototypeItem`, `RepaintBoundary`, size-decoded images, `Isolate.run`. Web: `CLS < 0.1`, `LCP < 2.5s`, `INP < 200ms`.

---

## What's Inside

```text
redesign-dev/
├── SKILL.md                       autonomous 6-step designer flow, pointers, nine passes
├── examples/              # Worked designs, a before and after pair, and Flutter widgets
├── references/
│   ├── design-lead.md             Creative Registers, 5-line Direction, reflex check, 2026 anti-AI calibration
│   ├── adaptive-composition.md    ranking content, 9 compositions, 6 archetypes, every window size
│   ├── adaptive-code.md           tested Flutter and CSS layout code, plus the window test
│   ├── flutter-path.md            Flutter BLoC/Riverpod lock, M3 tokens, packages, 60/120fps engineering gate
│   ├── web-path.md                web tokens, packages, Core Web Vitals gate
│   ├── quick-reference.md         full UX rule text (119 guidelines)
│   ├── pro-rules.md               app polish + pre-delivery checklist
│   ├── signs.md                   line-by-line slop audit list
│   ├── tokens.md                  exact starting scales & neutral ramps
│   ├── visuals.md · refs.md · effects.md    hero visuals, studio gallery & code treatments
│   ├── rtl.md · cjk.md            right-to-left (Arabic/Hebrew/Persian/Urdu) and CJK rules
│   └── story-video.md             animated before/after redline story video pipeline
├── scripts/                       search engine (search.py), every-screen check (screens.mjs), page snapshot, story video, and check.py, which runs every test at once
├── data/                          searchable catalogs (CSV/JSON)
└── templates/                     platform packaging
```

---

<div align="center">
<sub>Built & maintained by <b>Eng. Mohamed Abdelfattah (Dev-Mohamed)</b> · <a href="https://github.com/santosxxdev/redesign-dev">github.com/santosxxdev/redesign-dev</a></sub>
</div>
