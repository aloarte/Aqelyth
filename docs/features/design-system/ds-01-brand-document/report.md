# DS-01. Validation report

The product under validation is the HTML brand document, [mockups/v8.html](mockups/v8.html), and the written values, [design-system.md](../../../designsystem/design-system.md). There is no Android app in this story.

**Result: the 20 criteria are passed, DS-01.15 with notes.** They were proven in two ways, named in "How it was checked":

- **Reading the files:** `product` read `v8.html`, `v8.css`, `v8.js`, the spec and the written values. `product` did not render the page.
- **Checked by the stakeholder in the browser:** DS-01.4, 5, 6, 10, 12, 13, 17, 18 and 19 depend on how the page looks or behaves on screen. The stakeholder checked and confirmed all nine.

After the first approval of `v8`, some texts changed (the Button and Tab rows of the Type table, and a missing space). After the nine checks, section 6 changed at the stakeholder's request: it is now "Tracker types". The stakeholder looked at the new version and approved it.

## Results

| Criterion | Result | How it was checked | What was found |
|---|---|---|---|
| DS-01.1 Know the identity | Passed | Read the Identity section of `v8.js` | Panels for interface colors, data colors and mood (with values), Type (both fonts, sizes, weights), Spacing, Sizes, Shapes, Lines, States and Icon style |
| DS-01.2 See every component | Passed | Component list compared with the panels, and each panel read for its states | Every atom and molecule of the list has a sample. Pressed, selected, disabled and error appear where they apply. Focus appears only where text is typed (inputs, search, form field, time picker digits). The number input shows only empty and focused; its error and disabled looks are shown on the duration input |
| DS-01.3 Recognise the section | Passed | Toolbars of the example screens | Each toolbar has the section name as text and a glyph with its own drawing ("Today's report", "Trackers", "Pets") |
| DS-01.4 Know which section is open from the dock | Passed | Checked by the stakeholder in the browser | Four entries with a 14 dp glyph and `HOM`, `TRK`, `PET`, `SYS`. The selected one is a solid signature block; tabs are cut at the bottom and the dock is not |
| DS-01.5 Tell trackers apart | Passed | Checked by the stakeholder in the browser | Teal, blue, gold, orchid and green, each with its own glyph and name |
| DS-01.6 Read the state of a day | Passed | Checked by the stakeholder in the browser | Done is full, not done is an outline, no record is an outline with a dot, future is a small dot; near is half full and over has a cross. **Section 6 changed afterwards at their request; they approved its new version** |
| DS-01.7 See the mood of the year | Passed | Code of the mood year, legend and selected day | With accessibility off, each recorded day is a plain filled square. The legend and the selected day write the word |
| DS-01.8 Improve accessibility | Passed | Symbol definitions and the second mood year | Six different block drawings, one per state, cut out of the cell: plus, peak, steps, valley, two bars, one bar |
| DS-01.9 Create a tracker | Passed | Code of the two forms | Both have name, type, icon and color. Only the time type has the daily limit. The yes/no form also has "Daily reminder", which the criterion does not mention |
| DS-01.10 Choose a past day | Passed | Checked by the stakeholder in the browser | Each day is 48 x 52, above the 48 x 48 minimum. Selected has a signature border, today an inverted number, future a muted number and a dot |
| DS-01.11 See empty, loading and error | Passed | Example screens and molecules | One screen and one component sample for each of the three |
| DS-01.12 Landscape | Passed | Checked by the stakeholder in the browser | The tracker list, the months and the form are scroll areas, and Save is in the toolbar. The detail and legend column of the mood year does not scroll, so it must fit as it is |
| DS-01.13 Largest font size | Passed | Checked by the stakeholder in the browser | Rows and buttons grow, segments and duration fields stack, and content scrolls. The sizes are doubled by hand, not produced by Android |
| DS-01.14 Limits of the effects | Passed | Effects section and the Animated text panel | What is allowed, what is not, reduce motion, and where animated text is used and not used |
| DS-01.15 Match the written values | Passed, with notes | Full comparison of `design-system.md` with the tables and styles of `v8` | Colors, fonts, sizes and component list agree. The differences that remain are listed below |
| DS-01.16 Protect personal data and brands | Passed | Pattern search of the story folder (eight versions, index, `design.md`, `spec.md`) and of `design-system.md`, and reading of parts of the older versions | No personal data and no images were found. Names, dates and values are invented. The only external resource is Google Fonts. Names found are listed below |
| DS-01.17 See a text being written | Passed | Checked by the stakeholder in the browser | Unwritten letters are invisible but keep their space. Computed duration: about 1.4 s for the record card and 2.4 s for the long text |
| DS-01.18 Skip the animation | Passed | Checked by the stakeholder in the browser | A click on the text shows it complete |
| DS-01.19 Reduce motion | Passed | Checked by the stakeholder in the browser | With "reduce motion" on, Play leaves the text complete and shows a message, and the Pets screen is not animated |
| DS-01.20 Know where to use the animated text | Passed | Effects section and the Animated text panel | Record card of an opened detail and long generated texts; never lists, forms, buttons, errors, dialogs or urgent text. TalkBack reads the whole text once |

## Differences left between `v8` and the written values

| Subject | Written values | `v8` |
|---|---|---|
| Scrim | Black at 60 % | The "Bottom sheet" sample under Molecules uses 40 %. Its screens use 60 % |
| Type styles | Include Date (14/20) and Chip (12/20) | The styles are applied, but the Type table does not list them |
| Other values | Sizes, outlines and states added after the first comparison | Applied in the styles, but not all are in the tables of the document |
| Code style | Does not name the status bar | The Type table does |
| Legends at the largest font size | Reflow to fewer columns | Not shown. The legend columns of `v8` do not wrap |

## DS-01.16: names of products and brands

| Name | Where | Problem |
|---|---|---|
| Google Fonts | Font link of every mockup page and the index | No. It is the expected external resource |
| Oxanium, Chakra Petch, IBM Plex, Share Tech Mono | Documents and mockups | No. Font names. The written values state the licence of the two chosen ones |
| Material 3 | `spec.md` | No. A design system used for comparison |
| Android, TalkBack | `spec.md`, `design.md`, mockups, written values | No. The platform of the app |
| Segoe UI, Roboto | Fallback font lists | No |
| A film title used to describe the mood | It was in `design.md`, in the reason for not choosing IBM Plex Sans | Removed at the stakeholder's request. A search of the story folder finds it nowhere |

`v2-teal.html` and the index mention "the phone capture" as a reference. The capture itself is not in the repository.

## Known limits

- The legends at the largest font size are not shown. They must reflow when the component is built.
- One sample uses a 40 % scrim.
- Contrast ratios are estimates. None was measured.

## Not checked

| Item | State |
|---|---|
| How the nav link and the small text changes render | Not checked |
| TalkBack on the brand document | Not checked |
