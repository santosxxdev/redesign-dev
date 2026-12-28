# Adaptive code

Working code for the rules in [adaptive-composition.md](adaptive-composition.md). Read it when you write the layout of a screen that has to fit more than one window size.

If the project already has breakpoints, a shell or a split view, extend those and keep their numbers. Copy from here only what is missing.

## Flutter

`AdaptiveShell` picks the navigation, `ListDetail` handles one or two panes and foldables, `SideBySide` pairs fields or buttons only while they fit at the current text size.

```dart
import 'dart:ui' show DisplayFeatureState, DisplayFeatureType;
import 'package:flutter/material.dart';

enum NavShell { bottomBar, rail, sidebar }

/// Width alone is not enough: a phone on its side is about 840 wide and only
/// 390 tall, so it gets a rail and never a sidebar.
NavShell navShellFor(Size window) {
  if (window.width < 600) return NavShell.bottomBar;
  if (window.width < 1200 || window.height < 480) return NavShell.rail;
  return NavShell.sidebar;
}

class AdaptiveShell extends StatelessWidget {
  const AdaptiveShell({
    super.key,
    required this.destinations,
    required this.index,
    required this.onSelect,
    required this.body,
  });

  final List<({IconData icon, String label})> destinations;
  final int index;
  final ValueChanged<int> onSelect;
  final Widget body;

  @override
  Widget build(BuildContext context) {
    final window = MediaQuery.sizeOf(context);
    final shell = navShellFor(window);
    final hasRail = shell != NavShell.bottomBar;
    return Scaffold(
      body: SafeArea(
        bottom: hasRail,
        child: Row(
          children: [
            if (hasRail)
              NavigationRail(
                key: const ValueKey('rail'),
                scrollable: true,
                extended: shell == NavShell.sidebar,
                labelType: shell == NavShell.rail && window.height >= 480
                    ? NavigationRailLabelType.all
                    : NavigationRailLabelType.none,
                selectedIndex: index,
                onDestinationSelected: onSelect,
                destinations: [
                  for (final d in destinations)
                    NavigationRailDestination(
                      icon: Tooltip(message: d.label, child: Icon(d.icon)),
                      label: Text(d.label),
                    ),
                ],
              ),
            // Same place in the tree in every shell, so rotating or unfolding
            // keeps the scroll position and half-filled forms.
            Expanded(key: const ValueKey('body'), child: body),
          ],
        ),
      ),
      bottomNavigationBar: hasRail
          ? null
          : NavigationBar(
              selectedIndex: index,
              onDestinationSelected: onSelect,
              destinations: [
                for (final d in destinations)
                  NavigationDestination(icon: Icon(d.icon), label: d.label),
              ],
            ),
    );
  }
}

/// One pane when narrow, two when there is room, split on the hinge of a
/// foldable. Expects to touch the end edge of the window.
class ListDetail extends StatelessWidget {
  const ListDetail({
    super.key,
    required this.list,
    required this.detail,
    required this.placeholder,
    required this.onBack,
    this.listWidth = 340,
  });

  final Widget list;
  final Widget? detail;
  final Widget placeholder;
  final VoidCallback onBack;
  final double listWidth;

  @override
  Widget build(BuildContext context) {
    final window = MediaQuery.sizeOf(context);
    final rtl = Directionality.of(context) == TextDirection.rtl;
    final folds = MediaQuery.displayFeaturesOf(context).where((f) =>
        f.bounds.height >= window.height &&
        (f.type == DisplayFeatureType.hinge ||
            f.state == DisplayFeatureState.postureHalfOpened));

    return LayoutBuilder(builder: (context, box) {
      var first = listWidth;
      var gap = 1.0;
      var two = box.maxWidth >= 720;
      if (folds.isNotEmpty) {
        final fold = folds.first.bounds;
        final beforeFold = rtl
            ? box.maxWidth - fold.right
            : fold.left - (window.width - box.maxWidth);
        if (beforeFold >= 240 && box.maxWidth - beforeFold - fold.width >= 240) {
          two = true;
          first = beforeFold;
          gap = fold.width;
        }
      }
      final hideList = !two && detail != null;
      return PopScope(
        canPop: !hideList,
        onPopInvokedWithResult: (didPop, _) {
          if (!didPop) onBack();
        },
        child: Row(children: [
          // Offstage, not removed: going back returns to the same row.
          Offstage(
            key: const ValueKey('list'),
            offstage: hideList,
            child: SizedBox(width: two ? first : box.maxWidth, child: list),
          ),
          if (two) SizedBox(width: gap, child: VerticalDivider(width: gap)),
          if (two || detail != null)
            Expanded(
              key: const ValueKey('detail'),
              child: detail ?? placeholder,
            ),
        ]),
      );
    });
  }
}

/// Side by side only when each child keeps [minWidth] at the current text size.
class SideBySide extends StatelessWidget {
  const SideBySide({
    super.key,
    required this.children,
    this.minWidth = 160,
    this.gap = 12,
  });

  final List<Widget> children;
  final double minWidth;
  final double gap;

  @override
  Widget build(BuildContext context) {
    final needed = MediaQuery.textScalerOf(context).scale(minWidth);
    return LayoutBuilder(builder: (context, box) {
      final n = children.length;
      final fits = box.maxWidth >= needed * n + gap * (n - 1);
      return Flex(
        direction: fits ? Axis.horizontal : Axis.vertical,
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment:
            fits ? CrossAxisAlignment.start : CrossAxisAlignment.stretch,
        spacing: gap,
        children: [
          for (final c in children) fits ? Expanded(child: c) : c,
        ],
      );
    });
  }
}
```

- `ListDetail` reads the hinge in window coordinates, so it has to reach the end edge of the window. With another panel after it, pass the width yourself.
- Ask `MediaQuery.sizeOf` once, for the navigation. Everything inside a pane asks `LayoutBuilder`, because the pane is narrower than the window.
- A grid with a fixed `childAspectRatio` clips at large text. Use `SliverGridDelegateWithMaxCrossAxisExtent` with `mainAxisExtent: MediaQuery.textScalerOf(context).scale(120)`.

### Test every window

Put this in `test/`, point `screen()` at the real screen with fake data, wrap it in the app's theme and localizations, and run `flutter test`. It fails on any overflow.

```dart
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

// The screen under test, with fake data and the app's own theme.
Widget screen() => const ClientsScreen();

const windows = {
  'small phone': Size(320, 568),
  'phone': Size(360, 800),
  'phone on its side': Size(844, 390),
  'split screen': Size(420, 420),
  'foldable open': Size(673, 841),
  'tablet': Size(820, 1180),
  'laptop': Size(1366, 768),
  'desktop': Size(1920, 1080),
  'ultrawide': Size(2560, 1080),
};

void main() {
  for (final MapEntry(key: name, value: size) in windows.entries) {
    for (final dir in TextDirection.values) {
      for (final text in [1.0, 2.0]) {
        testWidgets('$name ${dir.name} text x$text', (tester) async {
          tester.view.devicePixelRatio = 1;
          tester.view.physicalSize = size;
          addTearDown(tester.view.reset);
          await tester.pumpWidget(MaterialApp(
            builder: (context, child) => MediaQuery(
              data: MediaQuery.of(context)
                  .copyWith(textScaler: TextScaler.linear(text)),
              child: Directionality(textDirection: dir, child: child!),
            ),
            home: screen(),
          ));
          await tester.pump(const Duration(seconds: 1));
          expect(tester.takeException(), isNull);
        });
      }
    }
  }
}
```

- The test font is wider than most real fonts, so a pass here usually holds on a device. A failure by a few pixels can be the font. Load the app font with `FontLoader` before you change the layout for it.
- A squeezed field does not overflow, it only gets useless. Check the width of the narrow ones with `tester.getSize`.

## Web

```css
.shell { display: grid; min-height: 100dvh; grid-template: "main" minmax(0, 1fr) "nav" auto / minmax(0, 1fr); }
.shell > nav { grid-area: nav; position: sticky; bottom: 0; display: flex; justify-content: space-around; padding-bottom: env(safe-area-inset-bottom); }
.shell > main { grid-area: main; container-type: inline-size; }
.nav-label { display: none; }

/* Rail: from 600, and for any short window, like a phone on its side. */
@media (width >= 37.5rem) {
  .shell { grid-template: "nav main" minmax(0, 1fr) / auto minmax(0, 1fr); }
  .shell > nav { top: 0; height: 100dvh; flex-direction: column; justify-content: flex-start; overflow-y: auto;
    padding-left: env(safe-area-inset-left); padding-right: env(safe-area-inset-right); }
}
/* Sidebar with labels: needs width and height. */
@media (width >= 75rem) and (height >= 30rem) {
  .shell { grid-template-columns: 16rem minmax(0, 1fr); }
  .nav-label { display: inline; }
}

/* The pane decides, not the window, so it also works inside a drawer or split. */
.list-detail { display: grid; }
@container (inline-size >= 45rem) {
  .list-detail { grid-template-columns: minmax(17rem, 21rem) minmax(0, 1fr); }
}
.tiles { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fill, minmax(min(100%, 15rem), 1fr)); }
.prose { max-width: 68ch; }

/* Input, not width, sets the control size: tablets take a mouse, laptops have touch. */
.control { min-height: 2.25rem; }
@media (any-pointer: coarse) { .control { min-height: 3rem; min-width: 3rem; } }
@media (hover: hover) { .row:hover { background: var(--raised); } }
```

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
```

- Breakpoints are in `rem`, so a reader with 200% text gets the narrower layout, which is the one that fits.
- `minmax(0, 1fr)`, not `1fr`. Plain `1fr` refuses to shrink under its content and pushes the page sideways.
- `100dvh`, not `100vh`, or the bottom bar hides behind the phone browser's own bar.
- The safe area insets are physical sides, so left and right are right here, also in an Arabic layout.
- In Tailwind v4, `@container` on the pane and `@min-[45rem]:` on the children do the same as the container query above.

### Look at every screen

```bash
node "<skill folder>/scripts/screens.mjs" <url or file> redesign/screens [--dark] [--rtl] [--full] [--only phone,laptop]
```

It opens the page at eleven sizes from 320 to 2560 wide, two of them with 200% text. It saves a picture of each and lists sideways scroll, elements past the edge, cut off text, touch targets under 44px, lines that are too long, faint text, text under 11px, controls that overlap, are cut off or have no name, and pictures that did not load. Under LOOK it lists signs of generated design, like gradient text or a card with no visible edge, for you to judge. An error page such as a 404 stops it. The same list is in `report.json`. It needs Node 22 and an installed Chrome or Edge, nothing else. It audits the page as it loads, so open menus and dialogs still need your own look. Then read the pictures: a screen can pass and still be empty or badly weighted.

---

Part of the redesign-dev skill by Dev-Mohamed.
