<div align="center">

# redesign-dev

**A senior UI/UX designer in a skill — for Flutter & the web.**

Not a code generator that ships the usual AI look. A design lead that makes committed,
non-templated, Apple-grade decisions — whether it builds a screen from scratch or rescues one that already looks AI-made.

<br/>

![scope](https://img.shields.io/badge/scope-Flutter_%7C_Web-111111?style=flat-square)
![modes](https://img.shields.io/badge/modes-build_%2B_redesign-2563EB?style=flat-square)
![data](https://img.shields.io/badge/catalog-styles_%C2%B7_palettes_%C2%B7_fonts_%C2%B7_icons_%C2%B7_UX-15803D?style=flat-square)
![use](https://img.shields.io/badge/for-AI_coding_agents-B45309?style=flat-square)

<sub>Author & maintainer — <b>Dev-Mohamed</b></sub>

</div>

---

## Why this exists

AI builds interfaces that fail the same way every time: everything glows, every label has an emoji, the
background is cream/sand, spacing is whatever the model typed that day, and the copy shouts. `redesign-dev`
fixes the craft and keeps the product — and when it starts fresh, it designs like a studio that gives every
product its own identity instead of the next template.

> The rule it never breaks: **nobody should be able to look at the result and say "an AI made that."**

---

## Two modes × two paths

The skill routes itself. First it picks *what* you need, then *where* it ships.

|  | **Build new** — design from scratch | **Redesign** — elevate what exists |
|---|---|---|
| **App → Flutter** | design-lead plan → Cupertino/Material 3, `ColorScheme`/`TextTheme`, optimized packages | audit → nine passes mapped to Flutter widgets |
| **Web** | design-lead plan → tokens, layout, motion that isn't templated | audit → nine passes on React / Next / Tailwind / plain HTML |

- **Build** reads [`references/design-lead.md`](references/design-lead.md): subject grounding → a compact token plan → a two-altitude *reflex check* against generic → build → self-critique.
- **Redesign** runs the nine ordered passes — spacing, color, icons, copy, type, layout, details, visuals, motion — and a story-video pipeline.
- **Flutter** work follows [`references/flutter-path.md`](references/flutter-path.md); **web** follows [`references/web-path.md`](references/web-path.md). Each carries its own tokens, performance passes and a vetted package list.

---

## How you summon it

You don't configure anything. You describe the work, and the description triggers the skill.

```text
›  "design a new analytics dashboard for my travel agency app"      → Build · Flutter
›  "this landing page looks AI-generated, redesign it"              → Redesign · Web
›  "redesign my login screen to an Apple-grade bar"                 → Redesign · Flutter
›  "use redesign-dev on this screen"                                → explicit call
```

What happens next, every time:

```
          ┌──────────┐     ┌───────────┐     ┌──────────────┐     ┌─────────┐
  your →  │  pick    │ →   │  set the  │ →   │  build /     │ →   │ self-   │
  screen  │  mode +  │     │ DIRECTION │     │  nine passes │     │ critique│
          │  path    │     │ (5 lines) │     │  + packages  │     │ + report│
          └──────────┘     └───────────┘     └──────────────┘     └─────────┘
```

The **Direction** is five lines drawn from *your* product — Product, Character, World, Moment, Signature —
so the output could only belong to your product, never a theme swapped onto a template.

---

## Design intelligence, built in

Decisions are grounded in a searchable local catalog, not guessed:

```bash
# system-wide direction for a new screen
python scripts/search.py "travel agency admin dashboard" --design-system

# a focused concern
python scripts/search.py "error summary validation" --domain ux

# stack-specific implementation
python scripts/search.py "ListView builder performance" --stack flutter
```

Inside the catalog: **searchable styles, product palettes & reasoning profiles, font pairings, curated
icons, GSAP presets, chart types, and 22 technology stacks** (Flutter, React, Next.js, Vue, Svelte, Angular,
SwiftUI, and more). Full rule text lives in [`references/quick-reference.md`](references/quick-reference.md);
app-polish rules and the pre-delivery checklist in [`references/pro-rules.md`](references/pro-rules.md).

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

## The quality bar

- **Quiet chrome, one bright moment.** The color and craft live in one real thing — a crafted chart, a
  rendered object — and everything around it stays calm.
- **Type and spacing do the work.** A 4/8 grid, a real type scale, tabular figures, weights 400–600.
- **One accent, semantic color only.** No hue gradients, gradient text, glows, colored shadows, or blobs.
- **Motion performs, never idles.** One ease-out curve, one entrance, reduced-motion honored. No ambient loops.
- **Performance is a gate.** Flutter: `const`, `.builder` lists, scoped rebuilds, `RepaintBoundary`. Web: Core Web Vitals — CLS < 0.1, sized media, code-split heavy parts, virtualized lists.
- **Accessibility is not optional.** Contrast ≥ 4.5:1, visible focus, keyboard nav, labelled icon buttons.

---

## What's inside

```
redesign-dev/
├── SKILL.md                       autonomous 6-step designer flow, pointers, nine passes
├── references/
│   ├── design-lead.md             direction, token plan, reflex check, 2026 anti-AI calibration
│   ├── adaptive-composition.md    focal hierarchy, screen archetypes, 4 breakpoints, overflow proofing
│   ├── flutter-path.md            Flutter BLoC/Riverpod lock, M3 tokens, packages, performance
│   ├── web-path.md                web tokens, packages, Core Web Vitals
│   ├── quick-reference.md         full UX rule text (per category)
│   ├── pro-rules.md               app polish + pre-delivery checklist
│   ├── signs.md                   the audit list of slop signs
│   ├── tokens.md                  exact values for every pass
│   ├── visuals.md · refs.md · effects.md    hero visuals & code treatments
│   ├── rtl.md · cjk.md            right-to-left and CJK screens
│   └── story-video.md             animated before/after redline story video
├── scripts/                       search engine (search.py) + story-video pipeline
├── data/                          the searchable catalogs (CSV/JSON)
└── templates/                     platform packaging
```

---

## Install

Drop the folder where your agent reads skills, then invoke it by name:

```bash
# Claude Code
~/.claude/skills/redesign-dev/

# Gemini CLI
~/.gemini/config/skills/redesign-dev/
```

The search engine needs **Python 3** (standard library only — no dependencies). The story-video pipeline
needs Node, Playwright and ffmpeg, and only when you ask for a video.

---

<div align="center">
<sub>Built and maintained by <b>Dev-Mohamed</b> · for personal use</sub>
</div>
