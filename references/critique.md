# Judge your own work

Do this with rendered pictures, never from the code. Two or three rounds, then stop.

## The round

1. Render phone and laptop, light and dark: `node "<skill folder>/scripts/screens.mjs" <page> redesign/screens`. Fix everything under CHECK. Read LOOK and decide.
2. Look at the picture for three seconds, then look away. Write what you remember. It should be the user's job, not the decoration.
3. Score it below. Be hard: 3 is what an average generated screen gets.
4. Fix the two lowest scores only. Render again.

## The score, 1 to 5

| | 1 | 3 | 5 |
| --- | --- | --- | --- |
| **Lead** | everything equally loud | one thing is bigger | the answer is read before anything else |
| **Belonging** | fits any company | right photos and words | cover the logo and you still know the business |
| **Composition** | stacked equal cards | clear groups | the structure comes from the content and has one bold move |
| **Type** | one size, many weights | clean scale | big contrast in size, few sizes, good line breaks |
| **Color** | sprinkled | one accent | one deliberate block or none, greys that belong to it |
| **Depth** | flat or heavy | edges visible | you can tell what is on top without noticing a shadow |
| **Images** | filler or broken | fitting | cropped with care, in the same light, part of the page |
| **Consistency** | every card differs | mostly the same | few sizes, corners and gaps, repeated |
| **Words** | hype or filler | clear | sounds like a person who works there |
| **Finish** | resting state only | main states | empty, error, long text, 200% text and dark all look intended |

Ship when nothing is below 4 and the first two are 5. Tell the user the lowest score and why it stayed.

## Faults that show up again and again

Found while practising with this skill, each of them passed the automatic check:

- Title over a map or photo with no quiet place for it. Move the subject to one side first, then place the text.
- A display face that is lovely at 60px and hard to read in a small card. Use it for one size and up. Some Arabic Kufi faces change letters so much that words are misread.
- A gap in the middle because the button is pinned to the bottom. Add what the user needs next, or enlarge the main thing.
- The last word of a title alone on a line. Shorten the words or use `text-wrap: balance`.
- A map route that leaves the picture. Start, present and end must all be in view.
- Text sizes in `px`, so a reader who needs large text gets nothing.
- Fourteen text sizes because each screen was tuned alone. Merge the close ones: 15 and 14, 17 and 16, 26 and 28.
- The secondary button painted like the primary, because a later rule won.

---

Part of the redesign-dev skill by Dev-Mohamed. For personal use.
