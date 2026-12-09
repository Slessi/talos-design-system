# Iconography

An icon that carries meaning is a word in a small vocabulary, and a word has to mean the same thing everywhere. This guide covers the icons that carry meaning today: the state of something, the theme choice, and what is selected. Navigation and object icons (a cluster, a machine) are not covered yet.

The shapes are specified, not the files. A product draws them from whatever icon set it already uses. The reference names below are from Heroicons because that set has all of them at the sizes needed; a product on another set picks the matching shape.

## Rules

1. **A shape means one thing.** The circled tick means succeeded, in every product. The bare tick means chosen. Neither stands in for the other.
2. **A state has a shape as well as a colour, and the word stays.** Red and green are the pair most often confused, and they are the pair status leans on hardest. The glyph makes the state readable without its colour and the word makes it readable without the glyph (WCAG 1.4.1). The test: in greyscale, every state on the page still reads.
3. **The glyph names the kind of state, not its colour.** Colour and glyph usually agree, but a colour can cover more than one kind. In progress, off and unknown are all info, so the glyph is what tells them apart.
4. **A glyph beside its word is hidden from assistive technology** (`aria-hidden`), because the word already says it. A glyph with no word needs an accessible name, and a tooltip alone is not one.
5. **Only the in-progress arrows move, and only while something is doing the work** ([Working and waiting](#working-and-waiting)). Motion is the loudest thing on a page, so it is kept for the one thing it can say: something is acting right now. A loading spinner is not a state glyph, and it is never the arrows: it is for content the reader has just asked for, such as a download.

## State glyphs

Six kinds. The set is closed: a new state takes the glyph of the kind it belongs to, and a seventh kind is a design question.

| Kind | Means | Shape | Reference | Usual colour |
| --- | --- | --- | --- | --- |
| Succeeded | Done, healthy, ready, applied, true | Circle with a tick | `CheckCircleIcon` | success |
| Failed | Failed, error, not ready, revoked, false | Circle with a cross | `XCircleIcon` | danger |
| Needs attention | Still working, but degraded or at risk, and someone should look | Triangle with an exclamation mark | `ExclamationTriangleIcon` | warning |
| In progress | Changing and expected to settle: booting, scaling, upgrading, destroying, pending | Two arrows in a circle, turning while working ([below](#working-and-waiting)) | `ArrowPathIcon` | info |
| Off | Deliberately inactive: off, disabled, powered off, finished, expired | Circle with a bar | `MinusCircleIcon` | info |
| Unknown | The product can't tell: an unreachable source, a machine not yet connected | Circle with a question mark | `QuestionMarkCircleIcon` | info |

Five of the six are circles, told apart by the mark inside. The triangle is the exception on purpose, so the state that wants a look stands out in a column of circles.

A value can take a state glyph when it is a verdict. True and false in a health column are succeeded and failed, drawn in the neutral colour if the product doesn't want them to read as alarms. The shape still says which is which.

**In progress is info.** Colour says whether someone should look, and a change that is going as expected doesn't need anyone. A rolling upgrade that turned every row amber would teach the reader to ignore amber, so the arrows carry the change and the colour stays quiet. This holds whichever way the change is headed: booting and destroying are both info.

A change earns amber when it runs past its limit or puts something at risk while it runs, such as an array rebuilding with reduced redundancy. Either way someone should look, so it becomes needs attention: the triangle in warning, keeping its word with how long it has run or how far it has got ("Rebooting, 25 min", "Rebuilding, 40%"). Amber always comes with the triangle. The product sets the limit for each state and shows it in the tooltip ("Reboots usually finish within 10 minutes"). Limits differ between states and between products because the work does, but the treatment is the same everywhere.

### Working and waiting

In progress is one kind with one shape, drawn two ways. Turning arrows say something is acting right now, so the arrows turn steadily, once a second, while something is doing the work: upgrading, pulling an image, rebooting, destroying. A state waiting its turn (pending, queued, waiting on an earlier step) keeps them still, so a long queue doesn't become a column of spinners and the motion keeps meaning something. If the product can't tell whether anything is acting, the arrows stay still. A change that runs past its limit takes the triangle, which never moves, so it stops turning.

Whether the arrows turn depends on the state, not on where the glyph sits: a working state turns its arrows in a chip, beside a label and on a count's label alike. Under `prefers-reduced-motion` nothing turns, and the word says the state.

## Where the glyph goes

| Place | Treatment |
| --- | --- |
| Status chip | The glyph at 12px in the state's `-default`, before the word, with 4px of padding before it and 4px between it and the word. It replaces the 8px dot. |
| State beside a label | The same glyph at 12px in the state's `-default`, for an inline indicator such as a connection state on a list row. The word beside it stays neutral. |
| Inline message | A warning or error line in a form or a footer is neutral text led by the state's glyph at 12px in `-default`. The colour sits on the glyph, not the sentence: a paragraph of amber or red text is hard to read, and amber text on light is a dull brown at best. |
| Status count | The number stays neutral, and the glyph sits on its label ([What colour means](style-guide.md#what-colour-means)). |
| Callout or banner | The same shapes at the callout's icon size, in `-default`: danger takes the circled cross, warning the triangle, success the circled tick. Info and note callouts take a circled "i", which is not a state. |

At 12px, use a solid glyph. Outline strokes blur below 16px.

**A glyph is always drawn in the state's `-default`.** It is a graphic and only has to hold 3:1, which `-default` does on every surface, including the state's own chip and callout. The word beside it takes `-text` in a chip or callout title, and stays neutral elsewhere. On light this puts a lighter glyph beside darker text, which is what keeps a chip from reading as a block of dark green.

## Where the dot stays

The 8px dot is a marker, not a state glyph. It stays in three places. 8px rather than 6px because a field that small loses most of its perceived chroma, and a deep colour in a 6px dot reads as black on a light surface.

- **Levels and rankings**, such as a severity. The word carries the level, and a tick or a cross would read as pass or fail.
- **Chart legends.** The key is a swatch that has to match its segment. The number beside each key is what carries the reading, so the chart is never the only source.
- **Category chips**, in `series-N` ([Series and categories](style-guide.md#series-and-categories)).

## The theme choice

| Choice | Shape | Reference |
| --- | --- | --- |
| Light | Sun | `SunIcon` |
| Dark | Moon | `MoonIcon` |
| Dim | Moon, outline | `MoonIcon` (outline), with Dark on the solid `MoonIcon` |
| System | Monitor | `ComputerDesktopIcon` |

Dim appears only in a product that offers it. There, Dark switches to the solid moon so the two are distinct. The button shows the current choice, not the theme on screen. The behaviour is in [Choosing a theme](style-guide.md#choosing-a-theme).

## Selection

A bare tick marks the chosen item in a menu or a list, such as the current theme choice. It is never circled, so it can't be read as succeeded, and it sits at the trailing end of the row, where a state glyph never goes.
