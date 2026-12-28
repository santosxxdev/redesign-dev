# Consumer apps that look finished

Use this for food, shops, beauty, travel, delivery, wallets and any app people open for pleasure, or when the user shows polished app boards and wants that level. It was written from a study of such boards and tested by designing the three apps listed at the end.

**The user's references win.** When they show a look, that look is the brief. A warm page, a brand block or a greeting they clearly like is not slop on their screen. Keep the craft rules: contrast, touch size, real edges, no invented claims.

Redesigning an existing screen? Read [redesign.md](redesign.md) first.

## What makes those boards work

1. **A picture does the heavy lifting.** One real photo or object fills 40 to 60% of the opening screen. The interface around it is almost plain.
2. **Pictures shrink as decisions get closer.** Opening: whole screen. Detail: the top 40%. Card: 112 to 124 tall. List or cart: a 56 to 84 square. Tracking: a map takes its place.
3. **One color, used as a block.** The brand color fills one whole card, the main button and the selected item. The same color sprinkled over ten small things looks weaker than one solid block.
4. **The page belongs to the photo.** Food shot on black sits on a page of that same black, so the photo has no frame. A portrait on pink fades into a deep version of that pink.
5. **Something breaks its box.** The plate hangs over the card, the sheet slides over the photo, the ticket has notches. One per screen.
6. **The same few parts on every screen.** One button, one card, one pill, one thumbnail per role. That repetition is what reads as professional.
7. **Every screen has one job and one button,** full width or beside the total, always in the same place at the bottom.

## What to leave behind

Boards are pictures, not products. Do not copy their weak sides: grey text too faint to read, 9px captions, emoji beside names, the same banner on every home, a rainbow tile behind each row icon, glass and glow, ratings nobody gave, and buttons under 44px.

## The parts

| Part | Values |
| --- | --- |
| Side margin, gap between groups | 20, 24 |
| Main button | 54 tall, radius 12 to 16, or a pill in the whole app |
| Round icon button | 44, card surface, depth 1 |
| Corners, three sizes only | controls 16, cards 20, sheets 28 |
| Text, about seven sizes | 12, 13, 14, 16, 18, 20 to 28, and one display size of 38 to 46 |
| Filter pill | 44 tall, selected one filled with the brand color |
| Bottom bar | 4 items, icon with a word, selected one in color with a filled icon |
| Bottom dock | total or summary at the start, main button takes the rest |
| Section heading | 18 semibold, `See all` at the end, 12 below |

Two type families at most: a display face with character for titles and big figures, and a quiet one for everything else. Set sizes in `rem`, so they follow the reader's setting.

## Screens and how to build them

| Screen | Structure |
| --- | --- |
| **Opening** | Photo to 60%, faded into the page color with a mask or scrim, title of 2 to 3 lines, one sentence, main button |
| **Home** | Place or context, search, one brand block with a cropped photo, 4 picture categories, 2 cards with a photo and a real next step such as `Today 5:30` |
| **Detail** | Photo with round buttons on it, sheet pulled up 28 to 64 over it, title and price on one line, choices, dock with the total |
| **Choose** | People as faces, days as tall chips, times as a grid, taken times struck through, dock repeats the choice in words |
| **Cart** | Thumbnail, name, option, price, stepper. Total is the largest text |
| **Tracking** | Map to 50%, sheet with one large answer (`8 minutes away`), 4 steps, the person with call and message |
| **Done** | The object itself: ticket, pass or label on the brand color. Date and place large, then add to calendar |

Fill the space by adding what the user needs next, such as the last order or the items in the bag. Never stretch a card to hide a gap.

## Where pictures come from

1. The project's own photos. Always first.
2. An image tool, if there is one. See [visuals.md](visuals.md).
3. Free photo libraries such as Unsplash or Pexels, linked at the size you need. Tell the user they are stand-ins, and open each one: a wrong or missing photo is worse than none.
4. Drawn in code: a map, a box, a ticket, a chart. The parcel example has all four.

Choose photos that share a background tone and a light direction. Crop faces and objects with `object-position`, never through the eyes or the product. No photo of another company's product or logo.

## Color from one value

```bash
python "<skill folder>/scripts/palette.py" "#7a1f3d"
```

It prints every role for light and dark with contrast already measured, `--format flutter` gives two `ColorScheme`s. Pale brand colors such as yellow stay as fills with dark text, and `accent-ink` is the readable version for words.

## Practice until it matches

1. Put the reference and your render side by side.
2. Name the three largest differences in plain words, such as "the photo is too small" or "five things are loud".
3. Fix only those three, render again, compare again. Three rounds are usually enough.
4. Finish with the score in [critique.md](critique.md).

Worked examples to open and read, not to copy: `examples/app-salon.html` (Arabic, light, wine), `examples/app-burger.html` (dark, photo on black), `examples/app-parcel.html` (yellow blocks, map, drawn boxes).

---

Part of the redesign-dev skill by Dev-Mohamed. For personal use.
