# Redesign a screen, boldly

Read this whenever someone hands over an existing screen and says redesign it, make it better, make it professional, or أعد تصميم الشاشة. It was written from ten strong app boards and tested on four before and after pairs in `examples/redesign-before.html` and `examples/redesign-after.html`.

**A redesign is a new composition, not a repaint.** If the old and new wireframes are the same boxes in the same order with new colors and corners, it is a polish and the person will say nothing changed. Only do a polish when they ask for one.

**Deliver, do not negotiate.** When they asked for a redesign, decide and build it. Ask only when a wrong guess would destroy something: a real brand, a paid image, a changed flow. State your choices in the report instead.

## The order of work

1. **Contract.** List every action, field, figure, state and route of the old screen. All of it survives, even when it moves behind a tab or a sheet. This list is what you check at the end.
2. **Question.** What does the person open this screen to find out or do? Write the answer as it would be spoken: `42 minutes until Asr`. That is the largest thing on the new screen.
3. **World.** One sentence on the place, light and material this product belongs to. Color, picture and shape come from it.
4. **Three concepts, on paper.** Three wireframes that differ in structure, each built around a different move from the table below. One line each on why. Throw away the one closest to the old screen. Pick the one where the answer is loudest.
5. **Build one screen completely,** with real states, in the project's own stack. Then carry its parts to the neighbouring screens.
6. **Compare.** `node "<skill folder>/scripts/compare.mjs" old.html new.html redesign/compare.png` puts both next to each other and lists the controls and figures that have no match. In Flutter compare two screenshots and go through the contract by hand. `examples/flutter/redesign_moves.dart` has the color block, history line, cut photo and ruler as ready widgets.
7. **Critique** with [critique.md](critique.md), two rounds at least.

## Moves that change a screen

Pick **one large move and at most two small ones.** More than that is noise.

| Move | Size | How | Use it when |
| --- | --- | --- | --- |
| **Color block header** | large | The top 35 to 50% is one solid brand color holding the answer. The rest is a light sheet with 28 corners laid over it | One figure or status leads: balance, next prayer, score |
| **Photo with a cut** | large | Full width photo, bottom edge cut at a slant or faded into the page color | People, places, food, sport |
| **Stacked sheets** | large | Photo, then a colored sheet, then a white one, each covering the last by 24 to 32 | A detail page with story, facts and action |
| **Scene in a shape** | large | A drawn scene inside an arch, circle or ticket from that culture or trade | Faith, travel, seasons, time of day |
| **Map as the page** | large | Map fills the screen, content floats in one sheet | The question is where |
| **Instrument** | large | One giant value with its natural scale: ruler, dial, wheel, curve | Entering or watching one number |
| **Podium** | large | Ranks as steps of different height with faces on top | Ranking, goals, teams |
| **Floating strip** | small | A slim white card with 2 or 3 figures, half on the block and half on the page | Figures that explain the big one |
| **Chart in the block** | small | A white line with a soft fill straight on the brand color, no grid, one labelled point | The big figure has a real history to plot |
| **Overhang** | small | A cutout, avatar or button crosses an edge by 25 to 50% | The object is the product |
| **Pattern from the world** | small | One line pattern such as contours, streets or lattice at 6 to 12% on the block only | The block feels empty |
| **Two weights in a title** | small | `Create a plan` light, `that fits you` bold | Short emotional titles |
| **Next one peeks** | small | A row where the last card is cut at 20 to 40% | More of the same is to the side |
| **Picture choices** | small | Radio options become tiles with a drawing or photo in true proportion | 2 to 5 options that look different |
| **Peak color screen** | small | One screen of the flow turns fully brand color | Success, premium, a finished goal |

## Common screens, from plain to strong

| Plain version | Strong version |
| --- | --- |
| Title and equal white cards | Color block with the answer, a floating strip, then rows on one sheet |
| A form with ten fields | One question per step when it is setup, grouped rows when it is work. Numbers get a stepper or a ruler |
| Sign in centered in empty space | Mark and one line at the top, fields in the middle, button and other ways to sign in at thumb height |
| Code entry with a text field | Large boxes, own keypad, moves on by itself, resend with a countdown |
| List of settings | Person at the top, 3 to 4 groups in inset cards, dangerous action last and alone |
| Empty list with an icon | A drawing of what will be there, one sentence, one button |
| `Success!` dialog | The receipt itself: what, when, how much, then share and done |
| Price table | Two or three plans as large choices, the common one selected, total in the button |
| Dashboard of eight cards | One lead, one strip, one chart, one list that needs action |
| Date field | A strip of days, a full month in a sheet |

## Add nothing the product does not have

Empty space tempts you to invent: a distance, a rating, a menu item, a friendly line about the host. Fill it with a larger picture or a larger answer instead. A chart, a tab bar or a new figure needs data or a route that already exists. `compare.mjs` lists new figures for this reason.

## Keep the flow one family

- The main button never moves between steps. Back is always at the same corner.
- Show where the person is with a bar or `2 of 3`, never both.
- The disabled button is visible and says what is missing.
- The same photo style, icon set, corners and gaps from the first screen to the last.
- Color is loud on the opening, the peak and success, and quiet on working screens.

## What strong boards do that you should not

Titles at 9px, pale grey text, white text over a busy photo with no shade, six category colors at once, a stripe at the side of a card, `Yeaay!!`, blurred pages as decoration, invented ratings and faces, a logo of a real company. The boards sell a kit. You are making a product.

## Know when it is bold enough

Shrink both screenshots to the size of a stamp.

- They must be told apart by **shape**, not only by color.
- The new one has one thing you can name in two words: *the arch*, *the ruler*, *the blue block*.
- Someone who used the old screen still finds every action within one step.

If any of the three fails, go back to the concepts, not to the colors.

---

Part of the redesign-dev skill by Dev-Mohamed. For personal use.
