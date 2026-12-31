# Studio-Grade Web Storefronts, Dashboards & Portfolios

Read this **first** for any Web project (React, Next.js, Vue, Angular, Astro, HTML/Tailwind) — whether it is a **Commercial Storefront**, a **SaaS/Enterprise Dashboard**, or an **Editorial Portfolio**.

Great web interfaces feel **effortlessly organized** because every pixel obeys one deliberate **Shell Architecture**, one **Color Hierarchy** (structured canvas + crisp Bento/editorial sections + 1 committed brand accent), and **exact data-density alignment** (`tabular-nums`, uniform row heights, aligned columns, clean status pills, zero clutter).

---

## 1. The 12 Studio-Grade Web Archetypes

Study the project first (`SKILL.md` Step 1), then pick **one** primary Web Archetype that fits the product's domain and lock it across every route:

### A. Commercial & Editorial Web Storefronts (4 Archetypes)

| Archetype | Best For | Shell & Section Architecture | Color & Material Formula |
|---|---|---|---|
| **1. Tech & Electronics Flagship Storefront** | Hardware, phones, audio, smart home | Sticky single-row nav (Logo + 5 links + search + cart badge) → **Dark Atmospheric Split Hero** (studio hardware render + crisp white display type + bright pill CTA) → 4-Col Trust Bar → 4-Col Product Grid (`Best Seller` / `-20%` pills + heart + rating + full-width `Add to Cart`) → Mid-Page Dark Promo Banner → 6-Col Brand Logo Strip → Dark Newsletter Banner → 4-Col Footer with payment marks. | `#F8FAFC` / `#FFFFFF` canvas + deep midnight (`#0B1220`) hero/promo blocks + 1 crisp brand accent (`#0B5ED7` cobalt or `#116A3E` emerald). |
| **2. Monochrome Fashion & Sneaker Storefront** | Footwear, streetwear, furniture, minimal D2C | Slim `#111111` announcement bar → minimal white navbar (`Sale` in red) → **Full-Bleed Studio Hero** with floating dark product tag → Top Brands Logo Strip → 6–7 Col Category Row on `#F6F6F6` tiles → 4–5 Col Clean Product Grid (no heavy borders, pure studio cutouts, title + price + rating) → Full-Width Black Sale Banner (`40% OFF`) → 4-Col Trust Strip → Jet-Black 5-Col Footer with inline email input. | Pure `#FFFFFF` canvas + `#F5F5F5` studio product tiles + `#111111` ink & buttons — **photography provides 100% of the color**. |
| **3. Dynamic Lifestyle & Sport Storefront** | Sneakers, outdoor, pet care, activewear, modern D2C | Clean pill-button navbar → **Contained Rounded Full-Canvas Hero (`radius 24–28px`)** with dynamic photography, **floating white trust/benefit cards** on the right, **embedded search bar + quick category pills** inside/below hero, and a **floating Social Proof badge** (overlapping avatars + `10,000+ · 4.9 ★`) → 4–5 Col Product Carousel → **2×2 Editorial Lifestyle Category Cards** → 6-Col Tech/Benefit Icon Strip → **Loyalty Club Card Banner** (tilted metallic card graphic) → Clean Footer. | Crisp `#FFFFFF` canvas + muted sage/stone hero tint (`#C4CFD0` / `#EDEBE6`) + deep olive/charcoal `#2D322B` or `#111111` pill CTAs. |
| **4. Warm Luxury & Home Editorial Storefront** | Interior decor, furniture, luxury pet/beauty, boutique gifts | Warm announcement bar → editorial serif logo + centered search/nav → **Editorial Split Hero** with **Serif + Sans pairing** (*"Elevate Your Space **Beautifully.**"*), warm accent CTA, and **floating product spec/color-swatch card** (`$189 · Color dots`) beside the hero cutout → Circular Category Row or **2-Col Featured Room Banners** → 5-Col Product Grid with compact dark cart buttons → Dark Full-Width Limited Edition Banner → 3-Col Customer Stories / Editorial Blog Strip → Warm Dark Footer (`#231C18`). | Warm `#FFFFFF` / `#FAF7F3` surfaces + rich espresso (`#2A211B`) or cognac (`#8C5327`) accent + crisp studio photography. |

### B. SaaS, Fintech, Accounting & Operations Dashboards (6 Archetypes)

| Archetype | Best For | Shell & Section Architecture | Color & Material Formula |
|---|---|---|---|
| **5. Executive Fintech Bento Dashboard** | Banking, treasury, wealth, B2B finance | `220px` white sidebar (`MAIN MENU` / `OTHERS` + **solid dark brand active pill**) + `#F4F6F5` canvas + `16–20px` white Bento cards. Top bar: greeting + 3 circular `40px` icon buttons (`Search`, `Mail`, `Bell` with floating Notifications Popover) + avatar. Hero row: **Rich Brand Virtual Card** + `Total Income`/`Expenses` KPIs + Quick Transfer avatars. **Dark `#111111` rounded table header** with `PDF/CSV` exports + rounded-top bar chart (only peak/active bar in full brand color). | Deep pine teal (`#0D4A3E`) or slate navy + `#F4F6F5` canvas + `#FFFFFF` cards + semantic green/red deltas. |
| **6. Hybrid Icon-Rail + Top-Pill Bento** | Modern fintech, personal finance, SaaS analytics | **Slim `64px` floating icon rail** (Light/Dark switch at top + solid black active circle) + **Centered Floating Pill Top Nav** (`Overview` solid black pill, `Activity`, `Manage`, `Reports`). **2×2 KPI Bento Grid where EXACTLY ONE focal KPI card is filled with the brand color** while the other 3 stay crisp white. Multi-currency mini-wallet strip + spending limit bar + stacked two-tone bar chart + clean activity table with colored status dots. | `#F5F5F7` canvas + `#FFFFFF` cards + `#141414` active pills + **1 vivid focal accent** (`#FF5722` vermilion, `#3D5AFE` cobalt, or `#10B981`). |
| **7. Minimalist Accounting & Financial Close** | Accounting, CFO tools, tax/VAT, legal/compliance ops | Ultra-clean `#F8F9FA` sidebar (`220px`) with subtle soft-green active tint + count badges + `⌘K` search. Pure white `#FFFFFF` main workspace with crisp `1px` hairlines (zero heavy shadows). Features **segmented micro-task progress bars** (`6 of 17`), **horizontal Close Calendar strip** (day cells with colored task squares), budget-vs-actual bars, and receivables aging stacked bars (`Current | 1-30 | 31-60 | >60d`). | `#FFFFFF` + `#F8F9FA` + `1px` `#E5E7EB` hairlines + deep forest green (`#1F6E4A`) strictly on primary CTA, active progress, and positive badges. |
| **8. Deep-Contrast Executive Analytics & LMS** | HRIS, executive BI, academy/LMS, team hubs | `220px` sidebar with solid dark-green/brand active pill + bottom upgrade card. Combines **1 dark/brand-filled focal KPI card** (with bright accent sparkline) + diagonal-hatched proportional bars + right-column **Interactive Month Calendar & Today's Schedule** (overlapping attendee avatars). For LMS/HR: circular mini-ring gauges (`60%`), online tutor/team directory, 3-pane Inbox, and inline `Approve / Reject` tables. | Deep forest (`#0D2C22` / `#2C6E3B`) + electric lime (`#B8F135`) or fresh mint (`#10B981`) + crisp `#FFFFFF` cards on `#F4F7F6` canvas. |
| **9. Visual Fleet, Logistics & Kanban Ops** | Logistics, warehouse, shipping, dispatch, project ops | **Kanban Board** (slim icon rail + top count-badge filter pills `Pending 4 \| Assigned 15` + 3 status columns with route/flag shipment cards and drag-elevation) OR **Live Asset Grid** (collapsible sidebar + **4-Col Unified KPI Strip** separated by vertical hairlines + 3-Col vehicle/asset cards with crisp side-profile illustrations, status pills, route metadata, and horizontal load-progress bars `48% / 89% / 100%`). | `#F7F8FA` canvas + `#FFFFFF` cards + semantic forest green (`#16A34A`), amber (`#F59E0B`), and blue (`#2563EB`) strictly on status dots and progress bars. |
| **10. Catalog Admin & High-Density Inventory** | Marketplace admin, warehouse stock, multi-store SaaS | Either **3-Column Catalog** (`220px` sidebar + `240px` collapsible Filter Panel with checkbox counts, price slider & brand `Apply` pill + 4-Col Product Grid) OR **Dual-Rail Inventory Table** (`56px` store switcher + `200px` nav + `⌘K` search + bulk checkboxes + `40px` thumbnails + **inline semi-circle performance gauges** or soft status pills + clean bottom pagination `1 2 3 ... 10`). | `#FFFFFF` panels on `#F7F8FA` canvas + `1px solid #EAECEF` hairlines + 1 clean accent (`#F59E0B` amber, `#16A34A` green, or `#6366F1` indigo). |

### C. Editorial, Creative & Developer Portfolios (2 Archetypes)

| Archetype | Best For | Shell & Section Architecture | Color & Material Formula |
|---|---|---|---|
| **11. Bold Editorial Dark / Swiss Light Portfolio** | Design studios, creative directors, agencies, architects | Minimal top bar (monogram + 4 links + outlined `Let's Talk ↗`) → **Giant Condensed Display Headline** (`DESIGN THAT MOVES.` or full name) paired with a high-contrast B&W portrait cut against a **single geometric brand circle** (crimson `#E12B2B` on obsidian `#0E0E0E`, or emerald `#008055` on Swiss off-white `#F5F6F5`) → 3-Col `01 / 02 / 03` Case Study Cards with real device/editorial visuals → 2–3 Col `Services / Skills Progress Bars / Impact Stats` → Horizontal `01–05` Process Timeline → Editorial Testimonial → Inline Contact Form / Bordered CTA Block. | High-contrast monochrome (`#0E0E0E` + `#FFFFFF` OR `#F5F6F5` + `#111111`) + **1 razor-sharp signature color** (crimson red or emerald green). |
| **12. Developer Dark Tech Portfolio** | Software engineers, AI builders, technical founders | Clean dark nav with `Hire Me ↗` accent pill → Split Hero: bold greeting with 1 brand-colored name + `[View My Work ↗ | Download CV]` + tech-stack logo row on left; portrait + **floating syntax-highlighted code snippet card** (`const developer = {...}`) on right → 2×2 Experience Metrics grid → 3-Col Skill Progress Bars → 3-Col Numbered Project Showcase Cards → Compact Footer Testimonial + Social Links. | Deep midnight `#0B0D17` canvas + `#121626` subtle bordered cards + 1 clean accent (`#7C5CFC` violet, `#38BDF8` cyan, or `#22C55E` emerald). |

---

## 2. Exact Web Shell & Spacing Proportions

A web app feels "engineered" when every zone has exact, consistent proportions:

| Zone | Exact Spec | Rules |
|---|---|---|
| **Outer Canvas vs Cards** | Canvas `#F4F6F5` / `#F5F7FA` (Light) or `#0B0E11` (Dark) · Cards `#FFFFFF` (Light) or `#14191F` (Dark) | Cards get `1px solid rgba(0,0,0,0.06)` (Light) or `1px solid rgba(255,255,255,0.08)` (Dark) + `radius 16–20px` + `20–24px` internal padding. Never nest bordered cards inside bordered cards. |
| **Sidebar Widths** | Full sidebar `220–250px` · Slim icon rail `64px` · Dual-rail `56px + 200px` | Group nav items under quiet `11–12px` section labels (`Main Menu`, `Others`) with `20–24px` group gap. Active item gets **ONE** clear marker: solid brand pill, soft `10%` tint pill, or `3px` start accent indicator. |
| **Top Bar** | `64–72px` height, `24px` horizontal padding | Left: Page Title (`20–24px` SemiBold) + optional 1-line breadcrumb/subtitle. Right: `⌘K` pill search (`240–320px`), `40px` circular icon buttons (`Notifications`, `Messages`), user profile pill. |
| **Bento & Grid Gutters** | `16px` between tight KPI/product cards · `20–24px` between major dashboard panels · `max-w-[1440px]` centered container | Every row in a Bento grid must align cleanly along right/left edges — never leave awkward half-empty orphan gaps. |
| **Unified KPI Row** | 4 equal columns (`grid-cols-1 sm:grid-cols-2 xl:grid-cols-4`) | Quiet label (`13px`) → large `tabular-nums` value (`24–32px` Bold) → explicit delta pill (`+8.5% vs last month`). **At most 1 KPI card** uses a solid brand/dark fill as the focal highlight. |
| **Data Tables** | Header `44–48px` (soft `#F8F9FA` or high-contrast `#111111` rounded bar) · Rows `56–64px` · `1px` bottom hairline | Left-align text/entities (`36–40px` rounded thumbnail + title + muted subtext); right-align `tabular-nums` amounts/quantities; compact status pills (`24–26px` tall, `999px` radius, leading `6px` dot); bottom pagination + entry count. |
| **Popovers & Drawers** | `radius 16px`, `depth-3` neutral shadow, `1px` hairline border, `340–400px` width | Render via portal/fixed overlay so `overflow: hidden` panels never clip dropdowns or notification popovers. |

---

## 3. Studio-Grade Web Craft & Information Architecture Rules

1. **Strict Column & List Purity (Never Mix Global Widgets into Item Streams):** Every Kanban column, table, or entity grid MUST contain **only homogeneous items of that exact type and state**. NEVER inject a global KPI summary, total balance card, or "Upgrade/Promo" banner into the middle of a status column between entity cards — Dribbble shots do that as decorative filler, and in a real product it breaks Information Architecture. Place global summaries in their **own dedicated top strip or side summary panel**, cleanly separated from the item columns.
2. **Calm Canvas — Zero Box-in-Box Clutter:** Let crisp pure-white `#FFFFFF` cards (`radius 18–20px`, whisper-soft shadow, no heavy borders) sit **directly on the `#F5F5F4` / `#F5F7FA` canvas** — never wrap a Kanban or card grid inside a giant outer white container card, and never stuff nested grey sub-boxes + progress bars + dual button bars inside every overview card. Keep each overview card to **2 clean horizontal zones** separated by a single `1px` hairline (`rgba(0,0,0,0.05)`), with 3–4 scannable data points max.
3. **Slim `68–74px` Icon Rail + Borderless Canvas Header:** For focused operational boards (Orders, Dispatch, Kanban), use a pure-white icon rail with **one jet-black `#111111` rounded active square**, and place the page title + status filter pills (with dark circular count badges and 1 warm accent active pill) directly on the canvas.
4. **Explicit Gap on Every Card Stack (Never Touching Cards):** Every container that stacks sibling cards — including inside drawers, modals, and side panels — MUST declare `display: flex; flex-direction: column; gap: 12–16px` and subtle `1px` surface borders so adjacent cards never bleed or touch.
5. **Peak-Only Charts, Unique Per-Item Visuals & Tactile Drag/Hover:** Highlight only the peak bar in charts; when rendering maps or timelines per entity (e.g., delivery drivers), give **every entity its own distinct route/data** rather than reusing one static SVG; use real drag-and-drop tilt (`rotate(-2deg)` + elevated shadow) and smooth `60fps` transitions.

---

## 4. Essential Web Component Blueprints

### Smart Collapsible Sidebars (Expanded `240px` ↔ Collapsed `64–74px`)
- **Collapse Seam Handle:** Place a crisp `24–28px` circular `<` / `>` toggle button straddling the sidebar's right border seam.
- **No Native Scrollbars & No Clipped Flyouts:** Hide the native OS scrollbar on `.nav-scroll` (`scrollbar-width: none` + `::-webkit-scrollbar { display: none }`) so Windows never draws a thick grey scrollbar inside a narrow sidebar. When collapsed to an icon rail, set `overflow: visible` on `.nav-scroll` (since `overflow-y: auto` forces `overflow-x: auto` and clips hover flyouts).
- **Fit Standard `720px` Laptop Viewports Cleanly:** Keep nav items compact (`36–38px` height, `28–30px` nested links, `2–4px` gaps) so all primary sections and the bottom `Settings` / `Theme` footer sit fully visible above the fold without clipping on `720–768px`-tall screens.
- **Nested Tree & Hover Flyout:** Expanded submenus use subtle `1.5px` vertical tree-connector lines (`Income → Earnings / Refunds / Payouts`) with clickable accordion collapse. When collapsed, center `44×44px` icon tiles with subtle section dividers, and show a floating white submenu popover (`radius 12px`, `depth-3`) on hover.
- **Dual-Rail Workspace Switcher:** For multi-project/multi-store apps, pair a `52–56px` workspace-icon rail on the far left with a `220px` detail sidebar (`+ New item` button at top, trial/plan progress card + segmented `[Light | Dark]` pill switch + user row at bottom).
- **Light & Dark Parity:** Both expanded and collapsed states ship with a clean bottom theme toggle (horizontal 2-segment pill when expanded, compact vertical toggle when collapsed).

### E-Commerce Filter Sidebar & Product Detail Page (PDP)
- **Filter Facet Sidebar (`240–260px`):** `Active filters` dismissible pills (`Nike ×`, `Blue ×`) + `Clear all` → `Min / Max` inputs synced with dual-thumb price slider → searchable brand checkboxes with counts (`Nike (54)`) → square size grid (`S M L XL`) → color dots → star rating radios → `In stock` toggle → sticky full-width `Apply filters (128)` button.
- **Product Detail Page (PDP):** 2-column top (`Square studio stage + 4-thumbnail strip` left; `Title + Stars + Reviews + Strikethrough price + Bold accent price + Save $X pill + Primary ADD TO CART + Secondary BUY NOW + 2×2 Trust Box` right) → 3-Col Feature Highlights → 3-Col Customer Reviews → Accordion FAQ → Related Products row.
- **Mega-Marketplace Extras (when multi-vendor):** `Browse All Categories` dropdown + live search autocomplete popover + Flash Sale countdown (`09:00:58`) + vendor attribution (`By Vendor`) + inline `+ Add` buttons.

### High-Craft Financial, Imagery, Drawer & Motion Micro-Details
- **Calm Board + Rich Contextual Detail Drawer (Progressive Disclosure):** Keep overview/Kanban cards whisper-clean (2 zones, 3–4 data points), then make the **click-open Detail Drawer (`400–440px`)** genuinely rich and domain-native — NEVER a lazy 4-line key-value list. Think like a senior product designer for the domain:
  - *Logistics / Delivery:* **3D-perspective isometric route map** (origin → destination polyline, live pulsing rider marker, floating ETA/distance badge) + driver portrait header with rating, vehicle, and quick Call/Chat buttons + **From → To timeline** + **remaining COD/custody progress card** + **multi-option action bar** (Assign, Settle COD, Reassign, Share Tracking, Toggle Status).
  - *Fintech / HR / E-Commerce:* Mini trend sparkline or item gallery + person/merchant identity strip + timeline/audit trail + grouped primary & secondary actions.
- **Real Imagery & Seamless Card Background Blending (No Mismatched Boxes):**
  - Use **AI-generated bespoke visuals** (via the available image-generator tool) for hero banners, studio product clusters, 3D matte fleet vehicles/trucks, and custom empty-state illustrations matched to the brand palette.
  - **Zero Mismatched Image-to-Card Seams:** When placing a 3D render or illustration inside a colored card, **never leave a visible slightly-off-color rectangle inside the card**. Either use a transparent PNG cutout, match the card background to the image's exact edge hex, or feather the image seamlessly into the card with CSS `mask-image: radial-gradient(...)` / directional linear fade.
  - Use **verified real photography** (with clean `onerror` fallbacks) for user/driver/team avatars, product thumbnails, and storefront lifestyle photos.
- **Built-In Organization & Filtering:** Every operational board, list, or catalog ships with immediate search + status/category filter pills + clear open/close detail drawers (`components.md` 3-zone full-height shell so bottom actions are never clipped).
- **Purposeful Studio Motion (`60fps`, `transform`/`opacity` only):**
  - Staggered card entrance (`280–360ms`, `35ms` delay per card, `cubic-bezier(0.22, 1, 0.36, 1)`), smooth KPI number count-up (`400ms`), chart bars & progress tracks growing cleanly on load (`420ms`), subtle live-beacon pulse strictly on real-time status dots (online driver / active shift), crisp `-2px` hover lift on interactive cards, and `@media (prefers-reduced-motion: reduce)` fallback.
- **Dual-Tone Decimal Pricing:** Render whole currency in bold primary ink (`$84,312`) and cents in muted secondary ink (`.40`) with `tabular-nums` for instant scannability.
- **Dot-Matrix / Segmented Block Charts:** For cash-flow or monthly activity, stacked rounded `6px` square blocks (neutral base + single brand accent on top) read cleaner than noisy multi-line charts.
- **Date-Grouped Activity Lists:** Group rows under quiet uppercase date dividers (`TODAY`, `YESTERDAY`) with rounded merchant icons, timestamp + card suffix, and soft category pills.

---

## 5. Responsive Web Collapse Rules

Every web layout must collapse cleanly without horizontal overflow:
- **Desktop (`≥ 1280px`):** Full sidebar (`220–250px`) + 12-column Bento / 4–5 column storefront & KPI grids + side filter panels.
- **Tablet (`768–1279px`):** Sidebar collapses to `64px` icon rail or slide-over drawer; 4-column grids become 2-column; 3-column workspaces stack the right contextual panel cleanly below.
- **Mobile (`< 768px`):** Top bar with menu drawer trigger + compact search; KPIs stack 2×2 or 1-column; wide data tables either switch to stacked entity cards or scroll horizontally inside a `min-w-0 overflow-x-auto` container with sticky first column.

---

Part of the **redesign-dev** skill by **Dev-Mohamed**. For personal use.
