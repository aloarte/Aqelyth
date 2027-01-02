# DS-01. Design proposals

The mockups are in `mockups/`. The approved brand document is `mockups/v8.html`, which replaces `v7`. The requirements are in [spec.md](spec.md).

## Round 1: finding the direction

Three variants of a data-terminal direction with calm cards.

| Variant | What distinguished it |
|---|---|
| `v1` Graphite | Cool grey, cyan only as light, cards, one hue per section on the glyph |
| `v2` Teal | One teal tint, thin lettering, hairlines, status page as home |
| `v3` Amber log | Warm grey, daily report as home, dock, one day axis shared by all trackers |

**Why the structure of `v3`:** the stakeholder liked its general lines the most: the tabs, and how it follows the year and the trackers. `v2` was too monochrome, all in blue and green tones.

## Round 2: components and color

All three started from the structure of `v3`, with square controls, one scheme for the whole app, pure color in the calendars and a component sheet.

| Variant | What distinguished it |
|---|---|
| `v4` Slate | Graphite and muted teal, near-square corners, outlined fields, block tabs |
| `v5` Tide | Blue-teal tint, rounded squares, filled fields, marker tabs, pixel row under the toolbar |
| `v6` Iris | Violet-grey and iris, cut corners, dashed lines, underlined fields, boxed tabs |

## Chosen mix

**Chosen by the stakeholder** and built in `v7`. The mood colors, tracker colors, tabs and limit states changed after reviewing it, as described below.

- Palette of `v4`.
- Components of `v5`: buttons, checkbox, radio button, switch, segmented selector, dropdown, chips, slider, tracker row and everything not listed here.
- Text input of `v5`, with four equal corners.
- Tabs of `v6`.
- Section toolbar of `v5`, with a continuous straight line.
- Record card of `v5`, with the lit left line of `v6`.

Reasons given by the stakeholder, who adds that in the end these are personal decisions:

- Colors of `v4`: they fit a sober, retro-futuristic look, and the stakeholder likes teal a lot.
- Components of `v5`: the shapes of the buttons, radio buttons, switches and the other controls felt right together.
- Tabs of `v6`: their cut at the bottom reminded the stakeholder of a cyberpunk video game.

## Reviews of `v7`

First review: everything in English; mood colors less uneven, with "very good" not almost white and "awful" not grey; limit states that convince; tabs cut only on the sides that touch another tab; the dock of B with a selection that does not clash with the tabs; codes not translated. Diamond radio buttons and the few, short effects stay.

Second review:

- No focused state on what is only tapped. Text fields keep it. TalkBack draws its own focus and keyboard focus is left to the system.
- Error messages must look the same red as the bar of the field. They now use weight 500 and a small warning icon, with the same color.
- Tracker colors too light to recognise the marks inside them.
- Mood palette, limit states, tabs and dock decided, as below.

**Confirmed by the stakeholder** later: the Home report codes `TRK`, `MND`, `PET`, `BIO`, `SPT`, `FUN` and `BRD`. Like the dock codes, they are never translated.

## Mood colors: palette A chosen

**Chosen by the stakeholder: A.** The comparison is kept as history. Blue for sad and red for angry in the three.

| State | A. Even weight (chosen) | B. Stepped | C. Teal family |
|---|---|---|---|
| Very good | `#57C7C0` | `#8ADBB8` | `#6FD0C3` |
| Good | `#8FBF7A` | `#5DB08F` | `#3F9C93` |
| Unstable | `#D3AE5C` | `#D9B866` | `#C2A46A` |
| Sad | `#5B8FD0` | `#5486C0` | `#5C7FC4` |
| Angry | `#D4655F` | `#D96A5C` | `#C4605C` |
| Awful | `#9A74C4` | `#8E63A8` | `#90609C` |

| Proposal | Advantages | Drawbacks |
|---|---|---|
| A | Six clearly named hues, even weight | Only two levels in greyscale |
| B | Brightness mostly follows the mood | The stakeholder could not tell "very good" apart |
| C | Fewest hues, tied to the interface | The two good states share a hue |

C was recommended; the stakeholder preferred A.

## Third review of `v7`

- **Approved, not to be changed:** tabs, dock, the "over" cell and the interface colors (greys, teal signature, dark background).
- Trackers and mood must share one range of colors.
- The accessibility symbols are hard to recognise; they should look hollow, showing the background.
- The boxes of the time picker do not convince. Arrows and typing stay.

## Data colors: one palette, chosen

**Chosen by the stakeholder.** Used by trackers and mood alike: the six of mood palette A, unchanged, and orange, olive, forest and orchid. A tracker can use any of them, red included, because an error always has an icon and text. Contrast is estimated.

| Name | Value | Contrast | Mood state |
|---|---|---|---|
| Red | `#D4655F` | 4.7:1 | Angry |
| Orange | `#D98752` | 6.1:1 | - |
| Gold | `#D3AE5C` | 8.1:1 | Unstable |
| Olive | `#A3A84F` | 6.7:1 | - |
| Green | `#8FBF7A` | 8.0:1 | Good |
| Forest | `#4FA873` | 5.8:1 | - |
| Teal | `#57C7C0` | 8.4:1 | Very good |
| Blue | `#5B8FD0` | 5.1:1 | Sad |
| Purple | `#9A74C4` | 4.6:1 | Awful |
| Orchid | `#C877B8` | 5.5:1 | - |

The closest pairs are green and forest, gold and olive, and purple and orchid.

## Accessibility symbols: a chosen

**Chosen by the stakeholder: a, cut-out.** The cell keeps its color and the symbol is a hole in it: plus, peak, steps, valley, two upright bars and one flat bar, as square blocks. No cross, which means "over". The check of a marked tracker is also cut out.

Not chosen: b, an outlined empty cell with the symbol in the color. It left little color in the grid and was close to the language of "over".

## Time picker: variant 1 chosen

**Chosen by the stakeholder: 1, bare digits.** Large thin digits without a box, arrows, and a short bar under the part being typed. It is an accepted exception to the look of the text inputs, because it is a complex component. The duration input does not change: it is typed inside a form.

| Not chosen | Idea | Reason |
|---|---|---|
| 2. Two columns | One framed panel split by a line | Still a box |
| 3. Pixel digits | Digits of 5 x 7 squares | Does not follow the font setting by itself |
| 4. Neighbor values | Previous and next values dimmed | Too tall for landscape |

The boxes with the numbers, shown before, did not convince.

## Fonts: Oxanium and Chakra Petch chosen (`v8`)

**Chosen by the stakeholder: option C** of a comparison of fonts for small text. It replaces the fonts of `v7`. Oxanium for titles, labels, codes, dates, large numbers and the numbers of the calendar. Chakra Petch for reading text, field values, secondary lines and the record card, digits included: fonts are not mixed inside a text.

| Not chosen | Reason |
|---|---|
| IBM Plex Sans | Looks like the text of any normal app and breaks the cyberpunk mood |
| IBM Plex Mono | Its digits are too round, and the zero has a dot that the setting `ss04` did not remove |
| IBM Plex Mono letters with Oxanium digits (option A, recommended) | Mixing two fonts inside a text is too complex |
| Share Tech Mono (B), Oxanium alone (D) | The stakeholder preferred C |

Chakra Petch is not monospaced, so text has less of a terminal look than with a monospaced font, and digits may not keep the same width.

## Annotations of the brand document

**Approved by the stakeholder.** The explanations (notes, tables, rules, captions and sample captions) use the font of the system, so that they are not mistaken for the app. The app fonts appear in the screens, components and type samples, and Oxanium also in the headings. The font of the system is not part of the app.

## Animated text

**Approved in the spec.** A molecule that writes a text letter by letter. `v8` has a panel in Molecules with two playable examples, and plays it once on the Pets screen.

**Why:** for the cyberpunk feel of a terminal that writes by itself.

| Value | Setting |
|---|---|
| Record card | about 1.4 s, never over 1.5 s; 1 letter every 24 ms in the example (59 letters) |
| Long text | about 2.4 s, never over 2.5 s; 2 letters every 16 ms in the example (306 letters) |
| Letters per step | the fewest that fit in the time; a step is never shorter than 16 ms |
| Cursor | 2 wide, signature color, steady, only while writing |
| Space | reserved from the start |
| Runs | once when the screen is opened |

A tap completes the text. With "reduce motion" on it appears at once. Assistive technology gets the whole text once.

## Status of `v8`

**Approved by the stakeholder** as the final brand document. It also moves section 6 (then called "Limit trackers") after "Component list", and on Home it shortens "screen time 1 h 20" to "screen 1 h 20". `v7` stays unchanged, as the previous version.

**Section 6, "Tracker types": changed after that approval, at the stakeholder's request.** It shows the three types so that they are told apart:

- Regular tracker (yes / no): the day axis, the Read row as in the Trackers screen, and a legend in teal with Done, Not done, No record and Future.
- Limit trackers: the day axis, Screen time (time with a daily limit, orchid) and Coffee (number with a daily limit, orange), each followed by its own legend in its color with Within, Near, Over, No record and Future.
- The shapes: one row per state. Done and the limit states use the color of their own tracker; Not done, No record and Future are grey.

The shared legend used in other screens and components did not change. The stakeholder looked at the new section and approved it.

UX has not rendered `v8`. The stakeholder checked it in the browser: the fonts, the annotations, the animation, including its final speed, the nine criteria listed in `report.md` and the new section 6.

## To solve when the component is built

`v8` does not show the legends at the largest font size: three columns that do not wrap will not fit in the app, so they must reflow there.

## Previous tracker colors

History. Replaced by the shared palette. Contrast was estimated.

| In `v4` | Value | After the second review | Value | Contrast |
|---|---|---|---|---|
| Turquoise | `#5FC0B4` | Turquoise | `#1FA59A` | 5.6:1 |
| Blue | `#7FA7D6` | Blue | `#4F8FE6` | 5.2:1 |
| Sand | `#D9BE85` | Gold | `#BFA61F` | 7.0:1 |
| Clay | `#D88A64` | Orange | `#D57B2A` | 5.4:1 |
| Mauve | `#B99AC9` | Violet | `#9B7FE8` | 5.3:1 |
| Sage | `#9DBF87` | Green | `#3FA65A` | 5.5:1 |
| Olive | `#B7B86A` | Lime | `#86A52A` | 6.0:1 |
| Stone | `#B9B4A8` | Magenta | `#CF6CC4` | 5.3:1 |

## Limit states: chosen

**Chosen by the stakeholder.** Always the color of the tracker.

| State | Cell |
|---|---|
| Within | Full |
| Near | Outlined, half full |
| Over | Outlined, empty, with a cross |

Options shown before and not chosen: full with a cross, full with a bar, and a fill that rises with the use. Because the cross means "over", the accessibility symbol of "angry" is two upright bars.

## Tabs: chosen

**Chosen by the stakeholder.** Every tab, selected or not, is cut at the bottom on the sides that touch another tab: right for the first, left for the last, both for a middle one. Each tab has its own fill, with a 4 dp gap and no common track.

**Why the cut:** first seen in the tabs of `v6`, it reminded the stakeholder of a cyberpunk video game.

## Bottom dock: B chosen

**Chosen by the stakeholder: B**, a small glyph beside the code on one line, with the selected entry as a solid block. The cut corners of the tabs keep them apart.

Not chosen: A (status bar, glyph over code), C (floating console with corner brackets), and the variants of B with a lit key (B1), an outline (B2) and a line on the edge (B3).

The codes are `HOM`, `TRK`, `PET` and `SYS` in every app language. `SYS` is always the system entry. TalkBack reads the full name in the language of the app.

## Screen states and sizes

`v8` shows content, empty, loading and error, portrait and landscape, and the largest font size for the form and the tracker rows.

In landscape the Today / Mood tabs live in the toolbar row, between the title and the end action, with the same shape and a 48 dp target. This keeps the height for content (360 dp). Both views keep the title "Trackers", as in portrait. In the trackers view the list scrolls down to the legend, while the toolbar and the dock stay fixed.
