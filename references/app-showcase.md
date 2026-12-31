# Consumer Mobile Apps & Board-Level Design Systems

Read this **first** for any consumer mobile app (food, coffee, e-commerce, furniture, travel, hotels, delivery, AI companions, education, fitness, habits, wallets, booking, lifestyle) or whenever the user wants bold, organized, studio-grade mobile screens like high-craft Behance/Dribbble product systems.

**The user's references and product world win over generic SaaS minimalism.** Consumer mobile apps are NOT quiet grey B2B admin panels. They succeed through **committed brand color blocks, strong photography or focal illustration, strict 3-tier screen hierarchy, and rock-solid component repetition** across every screen in the flow.

Redesigning an existing screen? Pair this with [redesign.md](redesign.md).

---

## 1. The 11 Proven Mobile Board Archetypes

After studying the project's domain, brand color, and content (`SKILL.md` Step 1), pick **one** primary archetype for the entire app so every screen feels like part of one cohesive product family:

| Archetype | Best For | Structural Signature | Surface & Color Formula |
|---|---|---|---|
| **1. Curved Brand Header + Overlapping Sheet** | Coffee, food ordering, delivery checkout, hotel search, wallets | Top 20–32% is a solid brand-color header (optionally with a 6–10% line pattern from the product's world, e.g., coffee beans, map contours, subtle arch). Content lives on a crisp light sheet (`radius 24–32` top corners) pulled up over the header, or a search/summary card straddling the seam 50/50. Pill segmented tabs (`Sign In \| Register`, `Pick up \| Delivery`) sit cleanly on the seam. | Committed brand header (`#2A3E4C` slate navy, `#D92B2B` crimson, `#5CD6D6` aqua) + pure white `#FFFFFF` / warm off-white `#FAFAFA` sheet + 1 bright CTA accent. |
| **2. Full-Bleed Photo + Scrim / Sheet** | Travel, nature, hotels, luxury lifestyle, editorial mindset, dark food heroes | Top 45–65% (or full screen on onboarding/hero) is a high-resolution real photograph. In Dark Mode it fades seamlessly via a bottom gradient scrim into the page background (`#1C2A2A` forest charcoal, `#111315` obsidian); in Light Mode a white sheet (`radius 28–32`) pulls up over the photo. Floating circular `44px` back/favorite buttons sit on the top corners of the photo. | Photo carries the mood; 1 warm/crisp accent (`#E0A96D` sand gold, `#6D9894` sage teal, `#7C5CFC` violet) owns CTAs, active tabs, and key pins. |
| **3. Monochrome Editorial Gallery** | Furniture, fashion, luxury e-commerce, architecture, high-end retail | Pure white `#FFFFFF` canvas, soft cool-grey `#F5F5F5` rounded product tiles (`radius 16–20`), pure ink black `#101010` for pill CTAs (`radius 999`), active filter chips, and crisp typography. Zero chrome color noise — **100% of color comes from product photography**. | `#FFFFFF` canvas + `#F5F5F5` tiles + `#101010` primary ink & buttons + `#757575` secondary meta (verified `≥ 4.5:1`). |
| **4. Gamified Soft-Tinted Companion** | AI learning, EdTech, kids/habit apps, loyalty, personal assistants | White `#FFFFFF` canvas + **8–12% brand-tinted surface cards** (e.g., `#FFF4EB` soft peach for `#FF7A00` orange) + **1 saturated brand hero banner** with a mascot/3D object overhanging the card edge. Uses circular progress rings, 7-day streak strips (`S M T W T F S`), stepped `1-2-3` podium leaderboards, and reward rows. | 1 vibrant brand hue (`#FF7A00`, `#7C5CFC`, `#2F7A59`) in 3 stops: `100%` solid CTA/hero, `10%` card fill, `18%` active chip/border. |
| **5. Crisp Commerce / Food Grid + Elevated Center FAB** | Restaurants, grocery, delivery marketplaces, recipes | Clean `#FAFAFA` / `#FFFFFF` canvas with soft elevation cards (`0 6px 20px rgba(0,0,0,0.05)`, `radius 16–20`). 2-column food/item grid with **overlapping brand-color price pills** straddling the image edge, inline pill quantity steppers (`− 2 +`), and a bottom bar with an **elevated circular center action button** (Cart / Quick Action). | Crisp light canvas + 1 appetizing saturated hue (vivid orange `#FF6016`, emerald `#2F7A59`, amber `#F5A623`, coral red `#F45B5B`). |
| **6. Vertical Rail Editorial Split** | Recipes, travel discovery, curated catalogs | Narrow left/start vertical rotated category rail (`Food \| Drinks \| Snacks` or `Destination \| Countries \| Cities`) beside a large horizontal-scrolling focal card stack where the next card peeks 20–35% from the edge. | Clean light or deep dark canvas + 1 brand indicator dot/bar on the active rotated rail label. |
| **7. Fintech Wallet, Transfer & KYC Flow** | Banking, wallets, crypto, payments, neo-banks | Multi-currency pill switcher (`USD \| EUR \| + Add`), **rich virtual/metallic card** with masked digits & visibility toggle, **3 circular quick-action buttons** (`Top-up`, `Withdraw`, `Transfer`), clean merchant transaction rows with `+/-` `tabular-nums`, circular recipient avatar row, large centered amount stepper (`− $75 +`), **swipe-to-confirm** slider, and digital receipt (`[Print \| Done]`). | Crisp white `#FFFFFF` / `#F8FAFC` canvas + high-trust cobalt/royal blue (`#3D5AFE`) or deep emerald + clean semantic green/red transaction deltas. |
| **8. High-Contrast Dark Chrome + Crisp White Body** | Home services, handyman, on-demand booking, premium utility, auto | **Jet-black `#111111` (or deep navy `#1A2235`) top header & floating dark bottom nav bar** framing a pure white `#FFFFFF` body, with **one vivid electric accent** (amber `#FF9500`, lime, or coral) on primary CTAs, active chips, and badges. Instantly feels authoritative and studio-crafted. | `#111111` / `#1A2235` chrome + `#FFFFFF` / `#F4F5F7` body + 1 saturated accent (`#FF9500`). |
| **9. Learning, Courses & Job Marketplace** | EdTech, LMS, job boards, mentorship, professional networks | Deep brand-colored pill bottom nav with luminous center search button, **inline circular progress rings (`100%`, `85%`, `60%`)** on every list row, video/hero player at top of detail screen with 3-tab switcher (`Lessons \| Overview \| Reviews`), overlapping profile avatar straddling a deep brand header, and structured multi-step apply/enroll flows. | Deep forest teal (`#0F5C52`) or vibrant emerald (`#2DBE60`) + soft mint `8–12%` tints + pure white cards. |
| **10. Physical-Object Dark-Card Contrast** | Cafes, boutique restaurants, watches, audio, luxury goods | Sample a cohesive 5-swatch palette directly from a physical hero object (e.g., deep navy `#1A2235`, slate `#545E76`, silver `#A8AAAD`, warm off-white `#F2F1EE`). Place **dark slate product cards on a warm off-white canvas** so photography pops, and flip the Detail screen to **full dark slate with a pure white CTA pill**. | Warm off-white `#F2F1EE` canvas + dark slate `#545E76` / `#1A2235` cards & curved bottom nav + crisp white contrast buttons. |
| **11. Brand-Drenched Interactive Customizer** | Ice cream, desserts, cosmetics, drink builders, playful D2C brands | Signature brand shape motif (e.g., soft scalloped/drip wave header), **per-item pastel tint cards** (each flavor/variant gets its own soft pastel surface while chrome stays unified), and a **visual step-by-step builder** (circular visual swatches for Flavor → Toppings → Sauce → Sticky `Add to Cart — $7.50 →` pill). | 1 joyful brand accent (`#F86694`) + crisp white + soft pastel variant tints strictly inside product cards. |

---

## 2. The 3-Tier Screen Organization Rule (Why Strong Apps Feel Effortless)

Never scatter equal-weight widgets down a page. Every mobile screen must obey this strict 3-tier vertical rhythm:

1. **Tier 1 — Focal Anchor (Top 25–45%):** One unmistakable answer, hero photo, brand block, map, or active progress card. The user understands the screen in under 2 seconds.
2. **Tier 2 — Scannable Control Strip (Single Row):** One search bar (with trailing filter button) OR one horizontal scrollable pill-chip strip (`All`, `Popular`, `Nearby` — active pill solid brand fill, inactive pills soft neutral). Never stack 3 filter bars.
3. **Tier 3 — Structured Content + Pinned Bottom Dock:**
   - Either a **2-column uniform card grid** (1:1 or 4:3 image, 1–2 line title, compact meta row `★ 4.8 · 15-20 min`, bold price + small `+` / favorite action),
   - OR **clean horizontal list rows** (`64–76px` rounded thumbnail at start, 2-line title + subtitle/variant in middle, price + pill stepper `− 1 +` or chevron at end).
   - **Pinned Bottom Zone:** Main tabs get a clean 4–5 item Bottom Nav Bar (`64–72px` + safe area); Detail/Cart/Checkout/Form screens replace the nav bar with a **Sticky Bottom Action Dock** (`52–56px` full-width CTA, or `[Total Price | Primary CTA]`).

---

## 3. Exact Component & Measurement Specs

Consistency across every screen is what makes a real design system. Lock these values once per app:

| Element | Exact Spec | Rules |
|---|---|---|
| **Horizontal screen margin** | `20px` (`16px` on `< 360px` screens) | Every section, header, search bar, and grid aligns to this exact vertical axis. |
| **Vertical rhythm** | `8px` inside tight metadata · `12–16px` card internal padding & grid gutter · `20–24px` between major sections | Tight inside groups, generous between sections (`inner < padding < section`). |
| **Corner radius hierarchy** | Pick ONE button style app-wide (`12–16px` rounded rect OR `999px` full pill). Cards `16–20px`. Sheets/modals `24–32px`. Thumbnails `12–16px` (`outer − padding`). | Never mix sharp `4px`, `12px`, and `999px` pills randomly on sibling buttons. |
| **Top App Bar** | `56px` height · `40–44px` circular/soft-square back button at start · `18–20px` SemiBold title · 1–2 `40–44px` utility icons at end | Back button stays in the exact same corner on every sub-screen. |
| **Primary CTA Button** | `52–56px` height, full width (or `flex: 1` beside total), `15–16px` SemiBold, `≥ 4.5:1` text contrast | One primary CTA per screen. Disabled state stays visible with clear muted fill. |
| **Inputs & OTP** | `50–54px` height, soft neutral fill (`#F5F6F8` light / `surfaceRaised` dark), `12–14px` radius, leading icon `18–20px`, crisp `1.5px` brand focus ring. OTP: `48–56px` square boxes with auto-advance + resend countdown. | Persistent label above or clear high-contrast placeholder (`≥ 4.5:1`). |
| **Filter / Category Pills** | `38–44px` height, `16px` horizontal padding, `999px` or `12px` radius | Active = solid brand fill + high-contrast text. Inactive = soft neutral fill or `1px` hairline. |
| **Quantity Stepper** | Compact pill (`height 32–36px`, `− count +`), `tabular-nums`, `44px` touch hit-area | Inline on cart rows and detail header; never a dropdown. |
| **Section Header** | `18px` SemiBold title at start + `13–14px` Medium brand-colored `See all` link at end, `12px` gap below | Zero ALL-CAPS tracked eyebrows above consumer app sections. |
| **Toast / Snackbar** | Floating `radius 14–16px` card (`16–20px` side margins), positioned above Bottom Nav/Dock (`+ safe-area`), leading semantic icon + 1–2 lines + optional `Undo` + `×` | Never cover the bottom CTA, never use thick side-stripe borders; see [components.md](components.md). |
| **Type Scale** | Hero/Display `28–36px` Bold · Screen Title `20–24px` SemiBold · Section `18px` SemiBold · Card Title `15–16px` SemiBold · Body `14–15px` Regular · Meta/Caption `12–13px` Medium | `tabular-nums` on every price, rating, timer, distance, and count. Never use `< 11px` text. |
| **Elevation & Edges** | Light Mode: crisp `#FFFFFF` card on `#F7F8FA` canvas with `1px solid rgba(0,0,0,0.05)` + soft neutral shadow `0 6px 20px rgba(15,23,42,0.05)`. Dark Mode: stepped surfaces (`#121619` → `#1B2226` → `#242D32`) + `1px solid rgba(255,255,255,0.08)` top/edge hairline. | Every card, input, and sheet has a clear findable edge in both Light and Dark. |

---

## 4. Screen-by-Screen Blueprints (Complete App Flows)

Use these exact structural blueprints so every screen in a flow belongs to one coherent family:

| Screen | Blueprint |
|---|---|
| **Splash & Onboarding (1–3 slides)** | Splash: solid brand or crisp canvas + centered logo mark. Onboarding: Top 50–60% full-bleed photo, **live cropped UI preview card**, or clean product collage; bottom sheet (flat or gentle concave upward curve) with 2-line bold headline (optionally highlighting 1 key noun in the brand color), 1–2 line subtitle, minimal elongated active progress dot, and either pinned `Let's Get Started` pill or dual circular `←` / `→` arrows + quiet `Skip`. |
| **Fintech / Wallet & KYC** | Home: multi-currency pills → rich gradient virtual card with balance eye-toggle → 3 circular quick actions (`Top-up`, `Withdraw`, `Transfer`) → merchant transaction list. Transfer: curved brand header → circular recent recipient avatars → large centered amount stepper (`− $75 +`) → `Swipe to confirm` or primary CTA → crisp digital receipt. KYC: country flag picker → ID/Selfie frame → 4-digit PIN boxes. |
| **Visual Customizer / Builder** | Top hero preview of the item being built → numbered visual swatch rows (`1. Choose Flavor`, `2. Add Toppings`, `3. Sauce`) with circular thumbnail/color chips and selected brand rings → Sticky bottom dock `[Total | Add to Cart — $7.50 →]`. |
| **Auth (Login / Sign Up / OTP / Forgot)** | Clean top header (brand mark or curved header with `Sign In \| Register` pill toggle) → grouped inputs with eye toggle + `Forgot password?` → full-width primary CTA → divider (`or continue with`) → 2–3 uniform `48–52px` social icon buttons (Google, Apple) → bottom switch link. OTP: large square digit boxes + countdown + single Verify CTA. |
| **Home / Discovery** | Top row: location/greeting + avatar/notification bell → Search bar with trailing filter icon → **1 Featured Brand Promo/Progress Banner** (solid brand color + cropped photo/mascot overhang) → Horizontal Category Icon/Pill Strip → Section Header + **2-Column Product/Place Grid** (or horizontal peeking cards) → Bottom Nav Bar. |
| **Item / Place Detail** | Top 40–45% full-bleed photo (or clean `#F5F5F5` studio product stage) with floating circular Back & Favorite buttons → Overlapping rounded white sheet (`radius 28–32`) → Title + Rating/Meta + Price & Stepper → Segmented Variant/Size/Color selector (pills or color dots) → Expandable description / ingredients chips → **Sticky Bottom Dock `[Total Price | Add to Cart / Book Now]`**. |
| **Search & Filter Sheet** | Search input focused at top → Recent search pills (`×` dismissible) + Popular tags → Filter bottom sheet: Star rating row, dual-thumb price range slider, multi-select category/tag chips, and sticky `[Reset | Apply]` footer. |
| **Cart & Checkout** | Cart: uniform item rows (thumbnail, name, chosen variant, price, `− qty +` stepper) + Promo code input with inline `Apply` button + dashed-line receipt summary (`Subtotal`, `Delivery`, `Discount`, bold `Total`) + Sticky `Checkout` CTA. Checkout: Address card with `Change` link → Visual Payment Method selector (Card/Apple Pay/Cash) → Summary → `Pay Now` CTA. |
| **Order / Ride Tracking** | Top 50–55% interactive map with route polyline + start/end markers → Overlapping white sheet (`radius 28`) with large ETA answer (`15 min away` / `13:34 PM`) → Vertical 4-step status timeline (completed steps in brand color) → Courier/driver row with avatar, rating, and circular `Call` + `Chat` buttons. |
| **Success / Confirmation / Receipt** | Never a bare alert box. Show a clean **peak confirmation card or ticket/receipt** (brand check badge or subtle notched ticket), exact order number, date/time, amount paid, and two clear actions (`Track Order` primary + `Back Home` secondary). |
| **Gamified Progress / Dashboard** | Top hero progress card (circular ring `75%` or horizontal level bar) → 2–3 compact stat tiles (Coins / Streak / Completed) → Weekly 7-day habit/streak strip → Ranked list or stepped `1-2-3` podium leaderboard → Bottom Nav Bar. |
| **Profile & Settings** | Centered or start-aligned avatar + name + 3 compact key stats (Orders/Lessons/Points) → 3–4 cleanly grouped inset white sections (`Account`, `Preferences` with native-feel switches, `Support`) with consistent `18–20px` line icons and trailing chevrons → Destructive `Log out` row separated cleanly at the bottom. |

---

## 5. Studio-Grade Commercial Polish Moves (Pick 1–2 per App)

These high-impact moves separate commercial studio apps from generic templates. Use **1–2 consistently** across the app — never all at once:

1. **Dark Chrome Framing a Bright Body:** Deep charcoal (`#111111`) or navy (`#1A2235`) top header + dark floating bottom nav bar framing a pure white `#FFFFFF` content surface with 1 vivid accent CTA (`#FF9500`, `#2DBE60`).
2. **Live UI Preview Cards in Onboarding:** Instead of generic clip-art, showcase a crisp cropped preview of the real app (balance card, map pin view, or product grid) inside a subtle rounded frame above a gently curved white bottom sheet.
3. **Brand-Word Emphasis on Onboarding/Hero Headlines:** In commercial consumer apps and storefronts, coloring **one key noun** in the brand accent (*"Explore **Services** by Map"*, *"Smarter Life **in Your Hands**"*) creates instant editorial punch (reserve strictly for hero/onboarding headlines, never body text).
4. **Physical-Object Palette Extraction:** Sample a tight 5-swatch palette directly from a signature product photo (deep ink, mid slate, soft neutral, warm canvas, accent) so photography and UI feel born from the same material world.
5. **Inline Micro-Visuals that Carry Real Data:** Circular `100% / 85%` progress rings inside course rows, overlapping price pills on food cards, interactive swipe-to-pay tracks, and circular avatar strips for quick transfers.

---

## 6. Imagery, Photos & Visual Assets

An image-led consumer screen (food, travel, hotel, furniture, fashion) with empty grey boxes or CSS gradient rectangles fails immediately:

1. **Project assets first:** Always inspect `assets/`, `public/`, `images/` and reuse real project images.
2. **Generated or verified photos:** When building a new screen without local assets, use the project's image tool (`references/visuals.md`) or verified high-res photos matching one lighting direction and background tone.
3. **Seamless Image-to-Card Background Integration:** When placing a 3D object, dish, or illustration inside a colored/tinted card, **never leave a mismatched rectangular image box** whose background shade differs from the card. Use transparent cutouts, exact edge-hex matching, or radial/linear mask feathering so the visual melts naturally into the card surface.
4. **Code-drawn objects when appropriate:** Credit cards, route maps, circular progress rings, notched receipts/tickets, and clean charts should be drawn crisply in code with exact brand tokens.
5. **Photo scaling across the flow:** Hero/Onboarding (`50–60%` height) → Detail (`40%`) → Grid card (`120–160px` tall) → List/Cart row (`60–72px` square) → Tracking (Map takes over).

---

## 7. Color System from One Brand Value

Derive a complete Light + Dark contrast-verified palette from the project's brand color (or domain-chosen seed):

```bash
python "<skill folder>/scripts/palette.py" "#FF6016" --format flutter
# or --format css / json
```

- **Commit to the brand color:** Use it boldly on the Hero Header/Banner, Primary CTA, Active Pill/Tab, and Price/Status Badges — not timidly on tiny 10px icons.
- **Tinted neutrals & soft fills:** Derive soft card/chip backgrounds at `8–12%` opacity of the brand color in Light Mode (`14–18%` in Dark Mode) so the whole app feels warm and unified.
- **Never copy board weaknesses:** Fix faint grey text (`< 4.5:1`), `9px` labels, emoji icons in UI chrome, `< 44px` tap targets, and hardcoded light-only colors that break in Dark Mode.

---

## 8. Visual Self-Check Loop

1. Render the screen (web browser / Flutter `shots_test.dart` / screenshot) and compare against the chosen archetype above.
2. Check **3-Second Hierarchy**: squint at the screen — can you immediately see Tier 1 (Focal), Tier 2 (Controls), Tier 3 (Content), and the single Primary CTA?
3. Name the **2 weakest visual defects** (e.g., "header lacks brand commitment", "cards have uneven heights", "spacing inside card equals spacing between sections") and fix them before finishing.
4. Score against [critique.md](critique.md).

Worked local examples (inspect structure, never copy blindly): `examples/app-salon.html`, `examples/app-burger.html`, `examples/app-parcel.html`.

---

Part of the **redesign-dev** skill by **Dev-Mohamed**. For personal use.
