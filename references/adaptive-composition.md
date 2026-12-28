# Adaptive Screens & Visual Composition

Read this file whenever you are structuring a new screen, reorganizing a cluttered layout, or adapting an interface across phone, tablet, and desktop. It replaces guesswork with concrete spatial rules so every screen reads in three seconds and scales without overflow.

---

## 1. Visual Composition & Screen Choreography

A senior designer never dumps widgets in a vertical column of identical cards. Compose every screen around **focal hierarchy**, **structural variety**, and **single-CTA discipline**.

### Focal Hierarchy (The 3-Second Rule)

Every screen gets **one primary focal zone**, **secondary supporting groups**, and **quiet chrome**:

- **One bright anchor:** Pick a single element to carry visual weight and color — a live status hero, one crafted primary chart, an interactive map/preview, or a key balance figure. Everything around it uses tinted neutrals so the eye lands immediately.
- **Single primary CTA:** At most **one** filled accent action per screen. Do not duplicate the same action as both an `AppBar` action button and a `FloatingActionButton`, or two filled buttons side by side. Demote secondary actions to subtle tonal/outline buttons, icon buttons, or an overflow menu (`⋯`).
- **Above-the-fold framing:** The first viewport must establish context (what screen this is), state (what needs attention), and primary action without a dead empty band or a wall of chrome.

### Arrange before you style

Do this on paper, before colors and components.

1. **List everything** the screen shows and does, one line each.
2. **Rank it.** 1 is what the user came for, 2 is what they need to decide, 3 is what they look up now and then. Only one thing is a 1.
3. **Give space by rank.** Rank 1 takes the largest share of the first view. Rank 2 sits beside or right under it. Rank 3 goes behind a tab, a disclosure or a detail page.
4. **Group by decision, not by data source.** What the user compares or changes together sits together, even when it comes from different endpoints.
5. **Sketch two different structures** from the table below, not two versions of one. Pick one and say why in a sentence.

| Composition | The screen is built around | Suits | On a phone |
|---|---|---|---|
| **Lead and ledger** | One large figure or sentence, then full-width rows that explain it | Balances, invoices, daily status | Same order, the lead stays short |
| **Queue** | A list to work through and the item being decided | Approvals, inbox, visa files, support | List, then a pushed page with a fixed decision bar |
| **Surface and inspector** | A map, canvas or document with a narrow panel of properties | Tracking, geofences, editors | Surface on top, panel as a draggable sheet |
| **Timeline** | Time as the main axis, with now clearly marked | Trips, shifts, bookings, case history | Vertical line, past collapsed |
| **Stages** | Work moving through steps, counted per step | Pipelines, orders, recruiting | One stage at a time with a switcher |
| **Comparison** | Aligned columns, each label written once | Suppliers, quotes, plans, periods | Two columns at most, with a picker |
| **Document** | One reading column, notes and actions in the margin | Contracts, reports, policies | Margin notes move under their paragraph |
| **Index** | Dense type grouped by letter, date or place, no cards | Directories, catalogs, logs | Same rows, sticky group headings |
| **Object first** | The thing itself, large: a ticket, a room, a product, a passport page | Booking, commerce, passes | Object fills the first view |

Check the sketch four ways:

- **Squint.** Blurred, one thing should lead. If three things are equally loud, rank again.
- **Grayscale.** The order must still read without color.
- **Swap the name.** Put another company's name on it. If it still fits, the composition came from habit, not from this product.
- **Neighbours.** Open two other screens of the same product. Header, density, radii and controls match them. What may differ is the composition, because the job differs.

To keep it from looking generated: make the lead at least twice the size of body text, let sections differ in width and density when their content differs, hold to two or three vertical alignment lines, and leave empty space where nothing is needed instead of adding a card to fill it.

### Card-Free Structural Alternatives

Wrapping every piece of data in a bordered, shadowed card creates visual noise ("bento-box fatigue"). Reach for lighter structural dividers first, and reserve cards for genuinely independent interactive objects:

| Relationship | Use this structure | Instead of |
|---|---|---|
| Key-value attributes of one entity | Clean rows separated by `1px` hairline dividers inside one section surface | A separate mini-card per attribute |
| 3–4 headline metrics on a dashboard | One unified horizontal KPI strip with vertical hairlines (or asymmetric hero figure + 2 compact counters) | 4 identical bordered boxes with colored icon circles |
| Sequential form fields | 3–4 calm titled sections (3–5 fields each) with generous `24–32px` section gaps | 12 ungrouped inputs in one long card, or 12 separate cards |
| Filterable directory / feed | Flush list rows with `ListView.separated` hairlines on mobile; structured table or 2-column cards on wide screens | Nested cards inside a parent card (**nested cards are always wrong**) |

### Rhythm & Density Tiers

Pick one density tier from the product's job (matches `--density 1-10` in `search.py`) and hold it steady:

- **Spacious (`density 2–4`)** — Onboarding, consumer heroes, marketing, reading views. Outer padding `24–32px`, section gaps `40–64px`, card padding `24px`.
- **Balanced (`density 5–7`)** — Mobile/web product apps, HR/SaaS workflows, forms, profiles. Outer padding `16–24px`, section gaps `20–28px`, card padding `16–20px`, list gap `10–12px`.
- **High-density (`density 8–10`)** — Operations consoles, financial ledgers, admin tables. Outer padding `16–20px`, compact `36–40px` rows, tabular figures, keyboard navigation.

Internal spacing is always tighter than external spacing (`inner gap < card padding < section gap`) so groups bind visually without extra borders.

---

## 2. Screen Archetype Blueprints

These are starting points for common jobs, not templates. When the composition you chose above fits the job better, it wins.

When redesigning an existing screen, preserve 100% of its business logic, state, and capabilities, while **freely restructuring its layout** to match the cleanest archetype for the user's job:

### Dashboard / Home
- **Mobile (`< 600`):** Compact context header (role/date/notifications, no cheesy greeting) → Primary focal hero (today's live action or status) → 2-column quick-action grid or compact KPI strip → Scannable recent-activity feed.
- **Tablet / Desktop (`≥ 840`):** Persistent rail/sidebar + 2-column asymmetric canvas: **Primary column (`~62–68%`)** holds the hero/main chart and primary workflow; **Secondary column (`~32–38%`)** holds tasks, upcoming events, or compact summary lists. Never stretch a single mobile column to `1200px`.

### Directory / Management List
- **Top zone:** Screen title + subtle total count + single primary Add CTA → pinned search bar with instant clear button + horizontal filter chips (or filter sheet trigger with active-filter count badge).
- **Item anatomy (3 tiers):**
  1. *Header row:* Leading avatar/glyph (fixed column width) + Primary title + single status/scope badge + quiet contextual actions.
  2. *Meta wrap:* 2–3 concise icon-and-value pairs in a `Wrap` / `flex-wrap` (never a rigid `Row` that overflows on narrow screens).
  3. *Secondary line:* Supporting address, note, or timestamp in muted text (`maxLines: 2`, ellipsis).
- **Wide adaptation (`≥ 840`):** Switch to a 2-column responsive card grid (with matched card heights or masonry alignment) or a clean data table with hover states and right-aligned tabular numbers.

### Form / Create & Edit
- **Chunking:** Group fields into 3–4 logical sections (e.g., *Identity* → *Contact & Scope* → *Schedule / Rules* → *Location / Attachments*). Put paired short inputs (e.g., Phone + Fax, Start + End time, Lat + Lng) side-by-side on `≥ 480px` and stacked on `< 380px`.
- **High-impact edits:** Place an inline tonal warning callout directly inside the section whose edit has side effects, paired with a concise confirmation dialog on save.
- **Action bar:** One prominent submit button (disabled + inline progress indicator while submitting); keep button labels concise (`1–2` words in dialogs so 2-button rows never overflow).

### Detail / Profile / Approval
- **Summary hero:** Identity block + current status badge + key decision metrics visible immediately without scrolling.
- **Progressive disclosure:** Group secondary details into collapsible sections or clean tabs; if the user must approve/reject, anchor the decision bar cleanly at the bottom (mobile) or top-end header (desktop) respecting safe areas.

### Auth / Login / Onboarding
- **Mobile (`< 600`):** Focused single-column stack anchored around the brand mark, crisp value line, compact input group, single primary button, and quiet secondary links (forgot password / biometric trigger) — zero marketing bloat.
- **Tablet / Desktop (`≥ 840`):** Asymmetric 2-panel split (`45–50%` crisp auth form on calm canvas + `50–55%` committed brand/product-world visual panel) instead of a tiny form floating in a giant empty page.

### Settings / Schedule / Map-First Screens
- **Settings:** Grouped inset sections (3–5 rows per section, `ListTile` / hairline rows, clear destructive section separated at bottom); on `≥ 840`, use a left/start category rail + right/end settings pane.
- **Map-First / Geofence / Tracking:** Let the interactive map hold the primary visual real estate (`40–55%` height on mobile, or split pane on wide screens) with a clean floating status/action sheet below — never bury a live map inside 3 nested borders.

### Visual Ordering Principles (Art-Director Discipline)
- **Chunk by 3–5 (Miller's Law):** Never present more than 5 peer items, tabs, or form fields in a single visual group without a clear sub-heading or divider.
- **Action Proximity:** Place contextual actions (`Edit`, `Filter`, `Clear`, `My Location`) directly next to the data they control; reserve the bottom/corner primary CTA strictly for the screen's main commitment.
- **Scan-Path Alignment:** Align leading icons, titles, and trailing values onto invisible vertical rails so the eye scans top-to-bottom in one smooth sweep.

---

## 3. Adaptive Multi-Form-Factor Rules

Design for the window, not the device. The same tablet can give the app a third of its screen, and a desktop window can be as narrow as a phone. If the project already has breakpoints, use them and keep their numbers. Otherwise use these five width classes. Working code is in [adaptive-code.md](adaptive-code.md).

| Class | Width (`dp` / `px`) | Navigation Shell | Content Geometry | Overlays & Pickers |
|---|---|---|---|---|
| **Compact** | `< 600` (Phone portrait) | Bottom `NavigationBar` (`≤ 5` items) | Single column, `16px` gutters | Modal bottom sheet (`isScrollControlled` / sheet drawer) |
| **Medium** | `600 – 839` (Foldable / Tablet portrait) | Collapsed `NavigationRail` (`72–80px`) | 1–2 columns, `24px` gutters, `maxWidth: 760` for forms | Centered dialog (`maxWidth: 480`) or modal side sheet |
| **Expanded** | `840 – 1199` (Tablet landscape / Small laptop) | Rail, or a `240px` sidebar when there is only one pane | Asymmetric 2-column or master-detail split, `24–32px` gutters | Side sheet / popover / centered dialog (`maxWidth: 560`) |
| **Large** | `1200 – 1599` (Desktop) | `240–280px` persistent sidebar | Fluid workspace capped at `1200–1440px` (or full-bleed data table), `32px` gutters | Inline side inspector or anchored popover |
| **Extra large** | `≥ 1600` (Wide monitor) | Same sidebar | Add a third pane that has a job (inspector, activity, preview) or cap the content. Never stretch rows or cards to fill | Same as Large |

### Width is only half of it

- **Short windows (height under `480`).** A phone on its side is about `844 × 390`, so by width alone it looks like a tablet. Give it a rail without labels, never a sidebar or a bottom bar. Let the header scroll away and put the primary action beside the content.
- **Foldables.** With a hinge or a half-open posture, no text, button or dialog crosses the fold. Put the split between panes on it. Opened like a small laptop, content goes on the upper half and controls on the lower.
- **Split screen and resizing.** Every screen works from `320` wide and about `400` tall. Rotating, unfolding or dragging the window keeps the scroll position, the open item and half-filled forms.
- **Large text counts as a narrower window.** At 200%, a phone has room for half as much. Divide the width by the text scale before you decide on columns, and stack what no longer fits.
- **Input is separate from size.** Tablets take a mouse and laptops have touch. Touch targets are at least `44pt` on iOS and web and `48dp` on Android, with `8` between them. A pointer adds hover, right click and tooltips. A keyboard adds a visible focus ring, a sensible tab order, Escape to close and arrows in lists. Nothing is reachable only by hover, swipe or long press.
- **TV and watch**, only when the product ships there. TV: seen from three metres, body text from `24`, a clear focus state for the remote and `5%` margins at the edges. Watch: one figure or one action per view.

### What changes with size

Decide this per block and write it next to the wireframe: it **stays**, **moves** (panel to sheet), **folds** (tabs, disclosure), **swaps form** (table to rows) or **appears** (a third pane). Hiding a feature on phones is not an option on this list.

### Master-Detail & Split-Pane Transitions
- On `< 840`, tapping a list item pushes a dedicated detail route.
- On `≥ 840`, prefer a **master-detail split** (`320–380px` list pane + flexible detail pane) when users triage multiple items in sequence (approvals, inbox, employee/branch directory), with an explicit empty-selection state in the detail pane.

---

## 4. Layout Resilience & Overflow Proofing

Most real-world UI bugs happen at the edges: small phones (`360px`), long Arabic/German translations, large system font scaling, and software keyboards.

- **Flex & Row safety:** Every dynamic text child inside a horizontal `Row` / flex container **must** be wrapped in `Expanded` or `Flexible` (or switched to `Wrap` when chips/metadata can exceed one line). Names, amounts and status wrap to a second line, since a cut name cannot be told from its neighbour. Ellipsis is for previews and long notes.
- **Theme-inherited button constraints:** In Flutter, check whether `ThemeData` sets `minimumSize: Size(double.infinity, ...)` on `ElevatedButton` / `OutlinedButton` before placing two buttons inside a `Row` — either wrap each button in `Expanded` or override `minimumSize: const Size(0, 44)`.
- **Text scaling (`100% – 200%`) & Dynamic Type:** Never lock a text-bearing container to a tight fixed pixel height (e.g., `height: 38` on a card header) without allowing vertical growth; use `constraints: const BoxConstraints(minHeight: 44)` and vertical padding instead.
- **Readable line measure:** Cap long-form prose and form inputs at `65–75ch` (`~680–840px` for forms) even on wide monitors so eyes do not travel across a `1400px` line.
- **Keyboard & Safe-Area geometry:**
  - Respect top notches, bottom home indicators (`SafeArea` / `env(safe-area-inset-*)`), and floating bottom nav bars (add bottom scroll padding so the last list item clears any FAB or sticky bar).
  - Pad modal bottom sheets by `MediaQuery.viewInsetsOf(context).bottom` so focused inputs rise cleanly above the on-screen keyboard.
- **Complete async & form state coverage:** Every data view ships all 4 states (**skeleton/loading**, **empty with helpful action**, **error with retry**, **content**); every form ships **idle**, **inline/toast validation**, **submitting (locked + spinner)**, and **feedback**.
- **RTL adaptive symmetry:** Use logical directional APIs (`EdgeInsetsDirectional`, `AlignmentDirectional`, CSS `ms-`/`me-`/`ps-`/`pe-`/`inset-inline-*`) everywhere so switching between LTR and RTL mirrors the sidebar, master-detail panes, icon chevrons, and alignments automatically without layout shifts.
