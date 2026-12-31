# Parts, finished

Generated screens often stop at the resting state. Build every part with all of its states, once, and reuse it.

## States each part needs

| Part | States | Details people notice |
| --- | --- | --- |
| Button | rest, hover, press, focus, busy, disabled | Width does not change while busy. The word stays and a small spinner joins it. Press scales to 0.97 |
| Field | empty, focus, filled, error, disabled, read only | Label above and always visible. The error replaces the hint in the same line, so nothing jumps |
| Choice card | rest, selected, unavailable | Selected has a 2px ring and a soft fill, not color alone. Unavailable says why |
| Switch and check | off, on, mixed, busy | The whole row is the target. It takes effect at once, or belongs to a form with a save button |
| Stepper | normal, lowest, highest | At 1 the minus becomes remove. 44px buttons |
| Row | rest, hover, selected, unread, swiped | One leading thing, two lines of text, one trailing thing. Nothing else |
| Tabs and segments | rest, selected, with a count | The marker slides in 180ms. Up to 5, then use a menu |
| Menu | closed, open, item focus, dangerous item | Opens from its button, keeps 8px from the window edge, dangerous item last after a line |
| Sheet and dialog | opening, open, dirty, closing | Title says what happens. Buttons repeat the verb: `Delete branch`, `Keep it` |
| Toast | shown, with undo | Says what happened. Undo stays for 6 seconds. Errors never go in a toast that disappears |

## Toast & Snackbar System (Web & Mobile — Register-Adaptive)

Never force one identical toast look across every app, and never ship a bare plain black pill with broken RTL transforms. **Match the Toast's visual style to the active Design System:**

| Active Design System / Register | Toast Visual Style |
|---|---|
| **Enterprise / Minimal SaaS** *(Linear, Neo-UI, Fintech)* | Crisp elevated surface card (`radius 12–14px`, `1px` hairline, `depth-3` shadow), leading `28–32px` tinted semantic icon badge, bold title + 1-line detail, optional `Undo` button + `×` |
| **Consumer Mobile / Bold Brand** *(Food, Commerce, Travel, iOS)* | Compact floating capsule or soft-rounded card (`radius 16px` or `999px`) in high-contrast ink or subtle brand-tinted surface, vivid semantic check/dot, concise 1-line copy + inline `Undo`, swipe-to-dismiss |
| **Dark / Instrument Console** | Stepped raised dark surface (`1px` light top hairline), crisp semantic status dot/icon, compact mono metadata + dismiss |

**Universal Toast Invariants (Web & Mobile):**
- **Web (`≥ 640px`):** `bottom: 24px; inset-inline-end: 24px` (stack up to 3, `gap: 10px`). Never cover pagination or primary CTAs.
- **Mobile (`< 640px` / Flutter):** Floating above Bottom Nav / Sticky Action Dock (`bottom: calc(84px + safe-area-bottom)`) or below top status bar — never blocking thumb buttons.
- **Behavior:** No thick `4px` side-stripe borders; optional `Undo` stays `5–6s`; progress bar pauses on hover; `role="status"` + `aria-live="polite"`; critical errors persist until dismissed.

## Drawers & Bottom Sheets (Web & Mobile — Zero Cut-Off Actions)

A drawer or bottom sheet that clips its bottom action buttons on a `720px` laptop or small phone is broken. Always use a **3-zone full-height flex shell** with unmistakable open/close controls (`×` button, backdrop click, `Escape` key, and drag handle on mobile):

1. **Fixed Header (`flex-shrink: 0`):** Context visual (e.g., 3D route map, preview) or title + prominent Close (`×`) button.
2. **Scrollable Middle Body (`flex: 1; min-height: 0; overflow-y: auto`):** Explicit `gap: 12–16px` between stacked cards (`1px` subtle border per card so siblings never touch). Never let body content push actions off-screen.
3. **Pinned Sticky Action Footer (`flex-shrink: 0`, top `1px` hairline):** Primary CTA + secondary/grouped options (`Assign`, `Settle`, `Track`, `Reassign`, `Toggle`) stay **100% visible at all times** inside `height: 100dvh` (Web side drawer) or `max-height: 88dvh` (Mobile bottom sheet + safe-area padding).

## Rows and tables

- Text starts, numbers end. Column titles align with their column.
- Tabular figures, one format, the unit in the column title when it never changes.
- 36 to 40 tall with a mouse, 52 to 68 for touch. Separate with hairlines, not zebra stripes.
- The first column names the thing and stays in place when the table scrolls sideways.
- On a phone a table becomes rows with two lines, not a smaller table.
- Totals are heavier and have a stronger line above. Sorting shows its direction.

## Charts

- Say the finding as the title: `Fridays bring a third of the week`. The chart is the proof.
- One color for what matters, grey for the rest. Label the lines directly and drop the legend.
- Bars start at zero. Lines may not, then show the range.
- 3 to 5 grid lines, thin and pale. Mark today and the target.
- Say the exact value on hover and on tap, and give the same numbers as text for screen readers.
- Share of a whole: one stacked bar or a ranked list. A ring only for one single value.

## Waiting, empty and broken

- **Waiting:** under 300ms show nothing. Then a skeleton in the shape of the real content.
- **Empty the first time:** what will appear here and the one button that starts it.
- **Empty after a filter:** name the filter and offer to clear it.
- **Broken:** what failed, whether anything was lost, and a retry in the same place.
- **Offline:** show the last data with its time, and keep what the user typed.

## Icons

One set, one stroke, one size per role: 16 in text, 20 to 22 in controls, 28 on large tiles. An icon without a word is only for back, close, search, more and other signs everyone knows. A filled icon means selected.

---

Part of the redesign-dev skill by Dev-Mohamed. For personal use.
