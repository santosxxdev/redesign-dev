# Tokens

Starting values for each pass. When the project already has a good system, keep its values and only fix how they are used. These are starting points, not a house style, so let the direction move them.

## Spacing scale

4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128

- Inside a control: 4 to 12
- Between related items, like rows in a list: 2 to 8
- Between groups, like a label and its list or two cards: 12 to 24
- Between sections: 32 to 64, landing sections 80 to 128
- Row heights: 32 compact, 36 default with a mouse, 44 to 48 for touch
- Hero: 96 to 128 from the navigation to the headline on desktop, 48 to 64 on mobile

## App layout

- Sidebar 240 to 280 wide, content fluid with page padding 24 to 32, capped around 1440 to 1600.
- Top bar or page header 56 to 64 tall.
- Navigation rows 32 to 36, gap 2 to 4, section labels 24 above and 8 below.
- Stat cards in a row share one height, usually 3 or 4 compact cards per row on desktop, numbers only.
- The main chart spans at least two thirds of the content width and is 280 to 360 tall. A second data block next to it is a list or table, narrower, not another chart.

## Neutral ramps

For apps and dashboards use graphite, or a ramp just as grey, for every surface. For landing pages pick the ramp whose tint matches the world in the direction. Warm dark suits wood, food, craft and anything human. The light Warm ramp is a cream page, which is one of the most common AI looks now, so use it only when the brand already lives on paper or cream. Otherwise take the light Graphite ramp and put the warmth in the accent and the photos. Ink suits night, sky, water and anything technical. You can tint your own ramp the same way, keeping saturation very low, so a surface never reads as a color on its own.

### Dark

| Role | Graphite | Warm | Ink |
| --- | --- | --- | --- |
| Deepest surface, like a sidebar | #0f0f10 | #12110f | #07080d |
| Page background | #141415 | #161513 | #0b0d14 |
| Card | #19191b | #1c1a18 | #11141c |
| Raised, like an active row or input | #232325 | #262421 | #1a1e28 |
| Hairline | primary text at 8% | primary text at 8% | primary text at 8% |
| Primary text | #ededed | #efe9de | #eef0f5 |
| Secondary text | #a1a1a6 | #aaa398 | #a3a9b8 |
| Muted text and icons | #85858b | #8a847a | #7a8296 |

### Light

| Role | Graphite | Warm | Ink |
| --- | --- | --- | --- |
| Page background | #fafafa | #f7f4ee | #f5f7fa |
| Card | #ffffff | #fdfbf7 | #ffffff |
| Raised, like an active row or input | #f4f4f5 | #efe9df | #eceff4 |
| Hairline | primary text at 8% | primary text at 8% | primary text at 8% |
| Primary text | #171717 | #1f1b16 | #111827 |
| Secondary text | #525252 | #5e554a | #4b5565 |
| Muted text and icons | #737373 | #7b7266 | #6b7487 |

Muted text is for meta and captions only and stays near 4.5 to 1 on its surface. Body text uses primary or secondary.

Semantic colors, toned to sit inside any ramp: positive #4cc38a on dark and #16a34a on light, negative #e5484d on dark and #dc2626 on light.

## Color roles

Name colors by job, never by hue, and let components use only these names. A color that has no job on this list does not belong on the screen.

| Role | Job | Share of the screen |
| --- | --- | --- |
| `page`, `card`, `raised` | Surfaces, all from one neutral ramp | about 90% |
| `ink`, `ink-2`, `ink-3` | Primary, secondary and muted text and icons | |
| `line` | Hairlines and shadow edges, ink at 8% | |
| `accent`, `on-accent`, `accent-soft` | Primary action, selection and one key figure. Soft is the accent at 10 to 14% behind a selected row | under 10% |
| `good`, `warn`, `bad` | Real state only, always with a word or an icon next to it | only when it happens |

```css
:root {
  color-scheme: light dark;
  --page: light-dark(#f5f5f7, #0f0f10);
  --card: light-dark(#ffffff, #19191b);
  --raised: light-dark(#f0f0f2, #232325);
  --ink-1: light-dark(#1d1d1f, #f5f5f7);
  --ink-2: light-dark(#515154, #a1a1a6);
  --ink-3: light-dark(#626267, #98989d);
  --accent: light-dark(#0f6b5c, #5cc9b3); /* example: take yours from the product's world */
  --on-accent: light-dark(#ffffff, #06201b);
  --accent-soft: color-mix(in oklab, var(--accent) 12%, transparent);
  --good: light-dark(#167a3c, #4cc38a);
  --warn: light-dark(#8a5a00, #e2a336);
  --bad: light-dark(#c4282d, #ff7b7f);
}
```

- Build it in this order: neutrals, ink, one accent, then states. If the screen does not work in greys, a color will not save it.
- Two accents on one screen means one of them is decoration. Remove it.
- On `accent-soft` use `ink` or `ink-2`. Muted text was measured on the page and the card, and a tint takes some of its contrast.
- Dark is its own palette, not an inversion: surfaces get lighter as they rise, the accent gets lighter and less saturated, and pure black stays off large areas.
- Charts use the accent for the series that matters and greys for the rest. More hues only when the series are really different things.
- Measure it: `scripts/screens.mjs` with `--light` and then `--dark` lists text that is too faint.

## Accent

- Keep a real brand color. A violet to blue or any other hue to hue glow gradient is slop, not a brand color, unless the user says otherwise.
- Without a brand color, take it from the world. Warm worlds suit amber, coral or ember orange. Cool worlds suit cobalt, teal or a clear sky blue. Natural worlds suit moss or sage. Avoid the purple to blue family unless the brand really is purple.
- Text on the accent reaches 4.5 to 1 contrast. Darken the accent or use dark text when it does not.
- The accent covers a few percent of the screen, like the primary action, the selection and one key figure.

## Buttons

- Hero buttons 44 to 48 tall, navigation buttons 32 to 36, padding 16 to 20 on the sides.
- Primary on dark: an off white from the ramp with dark text, or the accent. Primary on light: the primary text color as a fill with white text, or the accent.
- Secondary: the raised surface with a hairline, primary text.
- A soft top highlight like `inset 0 1px 0 rgba(255,255,255,0.12)` on dark buttons gives depth without a glow.

## Type families

Pick by the character in the direction. All of these are free, and a partner can come from any row. Inter and Geist are what every generated screen uses, so take them only when the project already has them or when you can say why this product needs them.

| Character | Interface family | Optional partner |
| --- | --- | --- |
| Precise, technical, calm | Geist, Inter, IBM Plex Sans | Geist Mono, IBM Plex Mono, JetBrains Mono for figures and meta |
| Warm, friendly, human | Instrument Sans, DM Sans, Figtree | Instrument Serif or Newsreader for the hero headline only |
| Editorial, literary, crafted | Inter or Instrument Sans for the interface | Newsreader, Instrument Serif or Fraunces for headlines |
| Playful, bold | Space Grotesk, Bricolage Grotesque | a mono for small labels |

A display serif belongs to large headlines only, never to labels or buttons.

For Arabic, Persian, Urdu and Hebrew, the families and sizes are in [rtl.md](rtl.md). The letter spacing values below are for Latin only.

For Korean, Japanese and Chinese, the families, weights and line heights are in [cjk.md](cjk.md). The weights and line heights below are for Latin.

## Type scale

| Use | Size | Line height | Weight |
| --- | --- | --- | --- |
| Small labels, meta, counts | 12 | 16 | 400, mono welcome |
| Secondary text, captions | 13 to 14 | 20 | 400 |
| Body, nav items | 14 to 15 | 20 to 22 | 400 to 500 |
| Logo wordmark | 16 to 18 | 1 | 500 to 600 |
| Hero subhead | 18 to 20 | 28 to 30 | 400, secondary color, at most 36rem wide |
| Card figures | 28 to 32 | 1 | 500, tabular |
| Page title | 28 to 36 | 1.15 | 400 to 500 |
| Hero headline | 56 to 72 desktop, 36 to 44 mobile | 1.02 to 1.08 | 400 to 500 |

Letter spacing is 0 for anything under 16px, slightly positive like 0.01em is fine for small muted text. Display text from 40px can go to -0.02em, and from 56px to -0.03em.

## Radius

| Element | Radius |
| --- | --- |
| Keycap, tag, small button | 4 to 6 |
| Row, input, button | 8 to 10 |
| Card | 12 to 16 |
| Panel or window | 14 to 20 |

Nested radius: inner = outer − padding, never below 4. A 16px card with 8px padding holds items with an 8px radius.

## Icons

lucide, 16 or 18px, stroke 1.5, color of the muted or secondary text role, 8 to 10px gap to the label.

## Depth

A screen with no edges and no shadow reads as unfinished. Every surface that sits on another one needs an edge the eye can find: a hairline, a soft neutral shadow and, on dark, a light top edge. Use these four levels and nothing in between.

| Level | Use it for | Light | Dark |
| --- | --- | --- | --- |
| 0 Flat | Page, sidebar, rows inside a card | a hairline between rows at most | surface step |
| 1 Resting | Card, table, KPI strip, secondary button | hairline and a short shadow | hairline, card surface, top edge |
| 2 Raised | The focal card, primary button, a card under the pointer | hairline and a wider shadow | raised surface, top edge, short shadow |
| 3 Floating | Menu, popover, dialog, sheet, toast | hairline and a long shadow | raised surface, brighter hairline, long shadow |

```css
:root {
  --ink: 23 23 23; /* the ramp's primary text, so the shadow belongs to the page */
  --depth-1: 0 0 0 1px rgb(var(--ink) / .08), 0 1px 2px rgb(var(--ink) / .06), 0 2px 6px rgb(var(--ink) / .04);
  --depth-2: 0 0 0 1px rgb(var(--ink) / .08), 0 2px 4px rgb(var(--ink) / .06), 0 8px 20px rgb(var(--ink) / .08);
  --depth-3: 0 0 0 1px rgb(var(--ink) / .10), 0 8px 16px rgb(var(--ink) / .08), 0 24px 48px rgb(var(--ink) / .14);
  --field: inset 0 0 0 1px rgb(var(--ink) / .50), inset 0 1px 2px rgb(var(--ink) / .06);
}
/* Same names under the project's own dark selector or prefers-color-scheme. */
.dark {
  --depth-1: 0 0 0 1px rgb(255 255 255 / .08), inset 0 1px 0 rgb(255 255 255 / .05), 0 1px 2px rgb(0 0 0 / .4);
  --depth-2: 0 0 0 1px rgb(255 255 255 / .10), inset 0 1px 0 rgb(255 255 255 / .08), 0 6px 16px rgb(0 0 0 / .4);
  --depth-3: 0 0 0 1px rgb(255 255 255 / .12), inset 0 1px 0 rgb(255 255 255 / .08), 0 24px 48px rgb(0 0 0 / .6);
  --field: inset 0 0 0 1px rgb(255 255 255 / .40), inset 0 1px 2px rgb(0 0 0 / .4);
}
.card { background: var(--card); box-shadow: var(--depth-1); }
.button-primary { box-shadow: inset 0 1px 0 rgb(255 255 255 / .16), 0 1px 2px rgb(var(--ink) / .20); }
.button-primary:active { box-shadow: inset 0 1px 2px rgb(0 0 0 / .20); }
```

- The hairline is already inside the shadow, so do not add a border as well.
- The light always comes from above: the shadow falls down, the light edge is on top.
- On light, set the page a step darker than the card, like `#f4f4f5` under `#ffffff`. White on almost white looks flat whatever the shadow.
- One or two things per screen get level 2. If everything is raised, nothing is.
- Lift the outer container only. Rows and groups inside it stay flat with hairlines, because a raised card inside a raised card is still a nested card.
- The shadow is the ink color, never the accent, and level 1 stays short. If you notice the shadow before the content, halve it.
- A pointer hover can go from level 1 to 2 in 120 to 180ms. Fade the shadow on a pseudo element's `opacity`, or change it with no transition.

## Apple style

Use this when the user asks for an Apple look. It is a way of working, so keep the product's own accent, logo and content, and do not copy an Apple screen.

- **Calm surfaces:** a light grey page, white cards at depth level 1, radius 16 to 20 for cards and 10 to 12 for controls. On the web `corner-shape: squircle` may sit on top as an extra where it is supported.
- **Grouped rows:** settings and details sit in one inset card with 44 to 52 tall rows and hairlines that start at the text, not at the card edge.
- **Type does the work:** the system font (`font-family: system-ui, -apple-system, sans-serif`), one large title of 28 to 34 at weight 600 to 700, then 17 for body on a phone and 14 to 15 on a desktop, with muted captions at 12 to 13. This is the one style where a title goes to 700.
- **One accent:** links, the selected item and the primary button share it. Everything else is ink and grey.
- **Controls you can feel:** a segmented control is a sunk grey track with a white raised thumb, a switch has a white thumb with a short shadow, a primary button has a light top edge. Press scales to 0.97.
- **Material only where things scroll under it:** a top bar or tab bar may use `backdrop-filter: blur(20px) saturate(1.8)` over a 72 to 80% page color with a hairline. Never on cards, and give it a solid fallback under `prefers-reduced-transparency`.
- **Space:** 20 to 24 inside cards, 32 to 48 between sections, and one clear thing to look at first.
- **Motion:** 200 to 350ms, starts fast and settles softly, only on what the user touched.

In Flutter use `CupertinoListSection.insetGrouped`, `CupertinoSlidingSegmentedControl` and `CupertinoSwitch` on Apple platforms, and the same roles through `ColorScheme` elsewhere.

## Motion

One easing curve for everything, `cubic-bezier(0.22, 1, 0.36, 1)`.

| Use | Duration |
| --- | --- |
| Hover, press, toggles | 120 to 180ms |
| Menus, popovers, tooltips | 160 to 220ms |
| Entrances, sheets, layout changes | 300 to 500ms |
| Stagger between items | 40 to 60ms, at most six items |

- Rise distance on enter: 6 to 12px. Press scale: 0.97 to 0.98.
- Transition color, background, border, opacity and transform only.

---

Part of the redesign-dev skill by Dev-Mohamed. For personal use.
