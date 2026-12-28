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
