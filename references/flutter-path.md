# Flutter path — app redesign to an Apple-grade bar

Follow this file when the target is a **Flutter app** (an `app/` with `pubspec.yaml`, `lib/`, widgets). The nine passes in `SKILL.md` still apply — spacing, color, icons, copy, type, layout, details, visuals, motion — but the mechanics, tokens and packages below replace the web/HTML ones.

The quality bar is **Apple**: the chrome is quiet, type and spacing carry the structure, motion is physical and short, and one moment of real content holds the color. Nothing glows, nothing bounces for no reason.

> **Existing projects rule:** Always inspect `pubspec.yaml` and the existing `lib/core/theme` before suggesting packages. Never introduce a competing state-management library (e.g., never add Riverpod to a `flutter_bloc` app or vice versa), and extend the project's existing `ColorScheme`/`ThemeExtension`/`AppSpacing` tokens instead of replacing them.

---

## How to look at the screen (replaces the snapshot/browser step)

1. Find the screens under `lib/` — a `*_page.dart`, `*_screen.dart`, or the `build()` that owns the layout.
2. If a simulator/emulator or `flutter run` is available, run it and take a screenshot so you judge pixels, not code. On desktop/web targets `flutter run -d chrome` or `-d macos` is fastest.
3. If you can't run it, read the widget tree and reconstruct the layout in your head before auditing.
4. Audit against `references/signs.md` adapted to Flutter (see **Flutter slop signs** below).

---

## Design intelligence for Flutter

Use the search engine for data-driven direction, then translate it to Flutter:

```bash
python "<skill folder>/scripts/search.py" "<product> <industry> <keywords>" --design-system
python "<skill folder>/scripts/search.py" "<keyword>" --stack flutter
```

`--stack flutter` returns Flutter-specific implementation guidance (widgets, pitfalls, performance). Use `--domain color` and `--domain typography` for palettes and pairings, then map them to `ColorScheme` and `TextTheme`. Curves and durations are in section 9.

---

## Flutter slop signs (audit list)

- `Colors.purple`, `Colors.blue[800]`, raw `Color(0xFF...)` sprinkled per-widget instead of a `ColorScheme`.
- Gradients on `Container` backgrounds, `BoxShadow` with colored/large blur, `blurRadius: 40`, neon borders.
- Emoji in `Text()` used as icons; mixed icon packs; icons with hand-set colors.
- `GoogleFonts.poppins()` everywhere, bold 700–900 headings, `letterSpacing` baked onto body text.
- Hard-coded `EdgeInsets.all(13)`, `SizedBox(height: 11)` — off-grid spacing.
- `AnimationController` loops that pulse/breathe, `AnimatedContainer` on `transition-all`-style everything, `Hero` on things that don't travel.
- `ListView(children: [...])` with dozens of children (no `.builder`), `Opacity`/`ClipRRect` wrapping large subtrees, missing `const`.
- `MediaQuery.of(context).size.width * 0.37`-style magic ratios instead of real layout.

---

## 1. Spacing (Flutter)

- One spacing scale, multiples of 4 (prefer an 8-based rhythm): 4, 8, 12, 16, 24, 32, 48. Expose it as `AppSpacing` constants, never literals in widgets.
- Use `Gap(16)` (from the `gap` package) or `SizedBox` for gaps — not `Padding` stacks that fight each other.
- Same list → one `itemExtent`/row height and one separator (`ListView.separated`).
- Page edges 16–24, cards 16–20, dense panels 12–16. Respect `SafeArea` and `MediaQuery.viewPadding` for notches/home indicator.
- Align icon columns with a fixed leading width; labels start on one line.

## 2. Color (Flutter)

- Define **one** `ColorScheme.fromSeed(seedColor: ...)` for light and dark, tinted toward the product's world. Everything reads from `Theme.of(context).colorScheme` — `surface`, `onSurface`, `outline`, `primary`.
- App bodies stay neutral; the world shows in `primary` (the accent), the charts and the one moment — not in the surfaces.
- Three text roles via `TextTheme` + `onSurface` opacity (primary / secondary ~0.75 / muted ~0.65, since 0.50 falls under 4.5:1). Not ten shades.
- Dark theme depth comes from surface elevation steps (`surfaceContainer*` in M3), a hairline and a short dark shadow. Light theme depth comes from a hairline and a soft neutral shadow. The code is in section 7.
- Contrast: accent-on-text ≥ 4.5:1. Use `flex_color_scheme` to get a balanced, accessible scheme fast, or hand-tune `ColorScheme`.
- Kill gradient backgrounds, colored `BoxShadow`, glow. A gradient is allowed only as a tiny tonal shift inside one neutral.

## 3. Icons (Flutter)

- One set. Prefer **`phosphor_flutter`** (line, 1.5-ish weight, matches the web path) or **`lucide_icons_flutter`**; `cupertino_icons` when the app is pure Cupertino. Never emoji.
- One size (18–22) and one weight. Icons take their text role's color via `IconTheme`.
- A category that needs color gets a small status dot, not a colored icon.

## 4. Copy (Flutter)

- Same rules as the Copy pass in `SKILL.md`: no exclamation marks, no greeting headlines, sentence case, no hype, no trailing periods on short strings.
- Localize with `intl`/`flutter_localizations` rather than hard-coded strings when the app ships more than one language. For RTL read `references/rtl.md` — Flutter mirrors automatically with `Directionality`, but check icons, charts and custom paints.

## 5. Type (Flutter)

- On Apple platforms let the **system font** carry it: `CupertinoTheme` uses SF by default, or set the Material `TextTheme` to the platform default. SF Pro can't be bundled via `google_fonts`; elsewhere use the family from the Direction, loaded once in the theme, not per-widget. **Inter** and **Geist** are the reflex choice, so use them only when the project already does or you can say why.
- A small type scale in `TextTheme` (display / title / body / label), weights 400–500, 600 for rare emphasis. Hierarchy from size + color, not weight.
- Figures use tabular lining (`fontFeatures: [FontFeature.tabularFigures()]`) and one format across the screen.
- No italic for emphasis; no negative letter spacing on small text.

## 6. Layout (Flutter)

- Keep every feature, and arrange the sections by rank as in `references/adaptive-composition.md`. Make it adapt, don't shrink: the navigation follows the window (width and height), the content follows its pane through `LayoutBuilder`. Take the shell, split view and window test from `references/adaptive-code.md`, and keep the project's own breakpoints when it has them.
- Phone: single column in reading order, bottom nav ≤ 5 destinations (`NavigationBar` M3), touch targets at least `48×48` dp (`44` on iOS).
- Tablet/desktop/web: `NavigationRail` or a sidebar 240–280 wide + fluid content capped ~1200–1600. Never a phone column stretched across a desktop.
- Lists are `ListView.builder` / `SliverList` + `CustomScrollView` for mixed content. One primary action per screen (a single `FloatingActionButton` or a primary button), not three.

## 7. Details (Flutter)

- Nested radius: inner = outer − padding, min 4. Controls 8–10, cards 12–16, sheets 16–20 (`BorderRadius.circular`). Not everything a `StadiumBorder`.
- `ColorScheme.fromSeed` tints everything it invents: a red brand gives brown buttons, pink text and pink chips. Take the roles from `scripts/palette.py --format flutter` and set `surfaceContainer*`, `secondaryContainer`, `onSurface` and `outlineVariant` yourself.
- Ready widgets for the large redesign moves are in `examples/flutter/redesign_moves.dart`.
- Depth: the levels from `references/tokens.md`. Material's own `elevation` gives one grey shadow with no edge, so keep it at 0 and decorate the surface once in a shared widget:

```dart
BoxDecoration raisedSurface(ColorScheme colors, {int level = 1, double radius = 14}) {
  final dark = colors.brightness == Brightness.dark;
  final shadow = dark ? Colors.black : colors.onSurface;
  return BoxDecoration(
    color: !dark ? colors.surfaceContainerLowest : level > 1 ? colors.surfaceContainerHigh : colors.surfaceContainerLow,
    borderRadius: BorderRadius.circular(radius),
    border: Border.all(color: colors.onSurface.withValues(alpha: dark ? 0.10 : 0.08)),
    boxShadow: switch (level) {
      1 => [BoxShadow(color: shadow.withValues(alpha: dark ? 0.40 : 0.06), blurRadius: 4, offset: const Offset(0, 1))],
      2 => [BoxShadow(color: shadow.withValues(alpha: dark ? 0.40 : 0.09), blurRadius: 18, offset: const Offset(0, 6))],
      _ => [BoxShadow(color: shadow.withValues(alpha: dark ? 0.60 : 0.16), blurRadius: 40, offset: const Offset(0, 18))],
    },
  );
}
```

  In a long list decorate the group, not every row, because each blurred shadow costs paint time.
- Selected/active = a small surface step + hairline, via `WidgetStateProperty`, not a gradient+glow.
- Focus and pressed states exist and stay in palette; keep a visible focus indicator for keyboard/switch access.
- Charts: `fl_chart`, one accent per chart, muted grid, tabular mono labels. One main chart, everything else smaller and different in kind.
- Loading = **`skeletonizer`** (skeletons that mirror the real layout), not a spinner on a blank screen and not `shimmer` washes over the chrome.

## 8. Visuals (Flutter)

- App screens rarely need generated images — the moment comes from real content: a crafted chart, a rendered card/object, product photos, an alive status.
- Network images: **`cached_network_image`** with a matching-size skeleton placeholder and a real error widget; **`flutter_svg`** for vector marks. Reserve the box so nothing jumps (no layout shift).
- Generate images only for empty states, onboarding or marketing — and ask first, generation can cost money.
- Complex vector/character motion: **`rive`**; simple JSON animations: **`lottie`** — used sparingly, for one moment, never as ambient decoration.

## 9. Motion (Flutter)

- Remove ambient loops (pulsing `AnimationController`s, breathing glows, floating/parallax).
- Keep motion that explains: implicit animations (`AnimatedContainer`, `AnimatedSwitcher`, `AnimatedOpacity`) for state, `Hero` only for elements that truly travel between routes, a tiny scale-down on press.
- One curve family and a few durations: `Curves.easeOutCubic` (~200–300ms) for enters, ~120–150ms for feedback; match Cupertino spring feel on iOS. **`flutter_animate`** for clean, declarative one-shot entrances with a small stagger — one entrance per screen, not every card flying in.
- Never animate properties that trigger expensive relayout every frame; animate transform/opacity. Add `const` so unchanged subtrees don't rebuild.

---

## Performance passes (Flutter) — 60/120fps Jank-Free Engineering

Treat these as a **mandatory engineering gate** before delivery (target `< 16.6ms` per frame at 60fps, `< 8.3ms` at 120fps on Impeller). Query `--stack flutter` for widget-specific patterns.

### 1. Widget Tree & Rebuild Isolation
- **`const` everywhere valid:** Canonicalizes widgets so Flutter short-circuits `Element.updateChild`. Enable `prefer_const_constructors` and `prefer_const_literals_to_create_immutables`.
- **Fine-grained state subscriptions (never rebuild whole pages):**
  - **BLoC / Cubit:** Prefer `BlocSelector<MyBloc, MyState, T>` for leaf widgets and `buildWhen` on `BlocBuilder`; trigger SnackBars/dialogs/navigation strictly inside `BlocListener` with `listenWhen`, never in `build()`.
  - **Riverpod:** Use `ref.watch(myProvider.select((s) => s.field))` so only the dependent leaf rebuilds.
  - **Ephemeral UI state:** Use `ValueNotifier` + `ValueListenableBuilder` (or `AnimationController` + `AnimatedBuilder` with `child`) for scroll offsets, search-clear visibility, or hover states instead of calling `setState` on a large page.
- **Extract sub-widgets as classes, not helper methods:** Helper methods (`Widget _buildCard()`) force the entire parent to rebuild; `const _BranchCard(...)` creates its own `Element` boundary.

### 2. Scrolling, Slivers & Lists
- **Lazy virtualization always:** Use `ListView.builder`, `ListView.separated`, `GridView.builder`, or `CustomScrollView` + `SliverList.builder` — never `ListView(children: [...])` or `SingleChildScrollView(child: Column(...))` for unbounded or long lists.
- **Fixed geometry when uniform:** Pass `itemExtent` or `prototypeItem` to uniform lists so Flutter skips layout measurement for offscreen items.
- **Keep `addAutomaticKeepAlives: false`** on large lists unless items genuinely hold user input state, preventing unbounded memory growth.

### 3. Rendering, Impeller & GPU Layer Hygiene
- **Avoid expensive `saveLayer()` triggers in scrolling lists:** Never wrap list items or large subtrees in `Opacity` (use `Color.withValues(alpha: ...)` or `AnimatedOpacity` on leaves), `ShaderMask`, `ColorFiltered`, or stacked `BackdropFilter` blurs.
- **Clip cheaply:** Use `BoxDecoration(borderRadius: ...)` instead of `ClipRRect` whenever possible; when clipping images, use `clipBehavior: Clip.hardEdge` (faster than `antiAliasWithSaveLayer`).
- **Strategic `RepaintBoundary`:** Wrap independently animating subtrees (charts, live maps like `FlutterMap`, Lottie/Rive, pulsing status dots) in `RepaintBoundary` so their repaints never dirty static sibling widgets.

### 4. Images, Isolates & Startup
- **Decode at display size:** Pass `cacheWidth`/`cacheHeight` (or `memCacheWidth`/`memCacheHeight` on `CachedNetworkImage`) multiplied by `devicePixelRatio` so a 4000px photo never decodes full-res into a 48px avatar.
- **Offload heavy work off the UI isolate:** Move large JSON decoding, sorting/filtering thousands of rows, or PDF/image compression to `Isolate.run(...)` or `compute(...)`.
- **Zero-jank startup:** Defer non-critical SDK/analytics initialization after `runApp`, lazy-load feature cubits at route level via `go_router`, and precache only above-the-fold hero assets.
- **Profile on real hardware:** Verify in `--profile` mode (`flutter run --profile`) using Flutter DevTools Frame Chart & Rebuild Tracker; watch for red UI/Raster frame spikes and unnecessary widget rebuild counts.

---

## Preferred, optimized Flutter packages

Pick the smallest set that does the job. Reasons given so you can justify or swap.

| Concern | Preferred | Why / notes |
|--------|-----------|-------------|
| State management | `flutter_bloc` (+ `bloc_concurrency`) or `flutter_riverpod` (+ `riverpod_annotation`) | Match the project's existing choice. Use `flutter_bloc` (`BlocBuilder` with `buildWhen` / `BlocSelector`) for structured event/state and Clean Architecture teams, or `flutter_riverpod` (`Consumer` / `select`) for fine-grained reactive providers. |
| Routing | `go_router` | Declarative, deep-linking, web URL support, lazy routes. |
| Networking | `dio` (+ `retrofit`) | Interceptors, cancel tokens, retries; `retrofit` for typed clients. `http` only for trivial apps. |
| Models / immutability | `freezed` + `json_serializable` | Sealed unions, `copyWith`, exhaustive `when` — removes a class of UI-state bugs. |
| Local key-value | `shared_preferences` | Small settings only. |
| Local structured DB | `drift` (or `hive_ce` for simple boxes) | `drift` provides typed, reactive SQLite queries maintained for current Dart/AGP; `hive_ce` is the actively maintained community Hive fork (avoid unmaintained `isar` v3 on new AGP 8+ builds). |
| Theming | `flex_color_scheme` | Balanced, accessible M3 light/dark schemes from a seed with sensible surface tints. |
| Fonts | `google_fonts` | The family from the Direction, loaded once in the theme. Bundle the files for offline apps. |
| Icons | `phosphor_flutter` or `lucide_icons_flutter` | One actively maintained vector line set; `cupertino_icons` for pure Cupertino. |
| Images | `cached_network_image`, `flutter_svg`, `octo_image` | Caching, placeholders, SVG, size-aware decode. |
| Charts | `fl_chart` | Line/bar/pie with full styling control for the "one crafted chart" rule. |
| One-shot motion | `flutter_animate` | Declarative entrances/stagger without controllers. |
| Rich motion | `rive` (complex) / `lottie` (JSON) | One moment only, not ambient. |
| Skeletons | `skeletonizer` | Layout-accurate loading, not shimmer-over-chrome. |
| Forms | `reactive_forms` or `flutter_form_builder` | Validation near the field, progressive disclosure. |
| Responsive | native `LayoutBuilder`/`MediaQuery` first | Add `responsive_framework` only if you need breakpoint scaling; avoid blanket `flutter_screenutil` scaling, it fights real layout. |
| Haptics / platform feel | `HapticFeedback` (`flutter/services.dart`) or `haptic_feedback` + Cupertino widgets on iOS | Subtle tactile feedback (`selectionClick`, `lightImpact`) = the Apple detail. |

Avoid: `GetX` for new work (encourages global state and off-grid patterns), blanket screen-scaling packages, and any package that pulls a second icon or font system.

---

## Apple-grade checklist (Flutter, in addition to `SKILL.md`)

- [ ] One `ColorScheme` (light + dark) from a seed; no raw colors in widgets
- [ ] System or Direction font via `TextTheme`; tabular figures; weights 400–600
- [ ] Spacing from `AppSpacing`, 4/8 grid; `SafeArea` and touch targets ≥ 48 (44 on iOS)
- [ ] Window test from `adaptive-code.md` passes: small phone to ultrawide, landscape, RTL, 200% text
- [ ] One line icon set; no emoji; icons inherit text-role color
- [ ] `const` applied; long lists use `.builder`; rebuilds scoped; `RepaintBoundary` on heavy subtrees
- [ ] Implicit animations + one curve; `Hero` only for true travel; no ambient loops
- [ ] Images cached, size-decoded, boxes reserved; skeletons mirror the layout
- [ ] Profiled in profile mode; frames within budget on the oldest supported device
- [ ] One crafted moment (chart or rendered object) carries the color; chrome stays quiet
