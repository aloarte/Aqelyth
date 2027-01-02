# Design System

Source of truth for the approved Design System decisions. `core/designsystem` implements what is written here.

Only decisions approved by the stakeholder go in this document. The values come from the brand document of `DS-01`, [v8](../features/design-system/ds-01-brand-document/mockups/v8.html), which shows them in use. The reasons are in its [design.md](../features/design-system/ds-01-brand-document/design.md).

Sizes are in dp and text in sp. Contrast ratios are estimates.

## Principles

- Sober retrofuturism, like the operating system of an agent. It does not imitate a physical device.
- One theme, dark but never black.
- Sections have no color of their own. They are recognised by the toolbar, a glyph and their name.
- Color is never the only cue. The mood grid is the one accepted exception, while "improve accessibility" is off.

## Colors

### Interface

| Token | Value | Use | Contrast |
|---|---|---|---|
| background | `#1A1D1F` | Screens, dock | - |
| surface | `#23272A` | Fields, cards, sheets, disabled controls | - |
| divider | `#363C40` | Decorative lines, pressed fill, unselected tab | Muted text on it 4.9:1 |
| state line | `#6F777D` | Control outlines, empty cells, field bar | 3.7:1 on background, 3.3:1 on surface |
| muted text | `#A6ADB2` | Labels, help, inactive | 7.4:1 on background, 6.4:1 on surface |
| text | `#E8ECEE` | Text, today | 14:1 on background, 12.6:1 on surface |
| signature | `#63BDB2` | Primary action, selected tab and dock entry, bar of the focused field, lit line | 7.6:1 |
| signature pressed | `#4F978E` | Pressed primary button | 5:1 with background text |
| alert | `#E8706F` | Errors and destructive actions only, always with text. An error also has an icon | 5.6:1 |
| scrim | `#000000` at 60 % | Behind sheets and dialogs | - |

Text on the signature or on a data color uses the background color.

### Data

One palette, shared by trackers and mood. A tracker can use any of the ten, red included.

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

## Fonts

Two fonts, both with the SIL Open Font License 1.1, which requires including their licence and copyright notice. Fonts are not mixed inside a text.

- **Oxanium:** titles, labels, buttons, tabs, codes, dates, large numbers and the numbers of the calendar. Weights 200, 300, 400 and 600.
- **Chakra Petch:** reading text, field values, secondary lines and the record card, with their numbers. Weights 400 and 500.

| Style | Font | Size / line | Weight | Notes |
|---|---|---|---|---|
| Display | Oxanium | 40 / 48 | 200 | Digits of the time picker |
| Number | Oxanium | 30 / 36 | 300 | Stat tile |
| Title | Oxanium | 20 / 28 | 400 | Toolbar |
| Subtitle | Oxanium | 18 / 24 | 400 | Dialogs, sheets, empty and error states |
| Item | Oxanium | 16 / 22 | 400 | Name of a row or tracker |
| Button | Oxanium | 15 / 20 | 400 | 600 in the primary button. Also the segmented selector, 600 when selected |
| Date | Oxanium | 14 / 20 | 400 | Header of the month calendar, date selector, colon of the time picker |
| Tab | Oxanium | 13 / 18 | 400 | 600 when selected. Uppercase, letter spacing 0.1 em |
| Calendar day | Oxanium | 13 / 19 | 400 | - |
| Field label | Oxanium | 12 / 18 | 400 | Muted text |
| Caption | Oxanium | 12 / 18 | 400 | Muted text. Section captions, weekday letters, day axis |
| Month name | Oxanium | 12 / 17 | 400 | Muted text |
| Code | Oxanium | 12 / 18 | 400 | Short codes, dock (letter spacing 0.08 em), end of the toolbar, badge |
| Body | Chakra Petch | 14 / 20 | 400 | Also field values, menus and control labels |
| Record | Chakra Petch | 13 / 19 | 400 | Label in muted text, value in text |
| Secondary line | Chakra Petch | 12 / 16 | 400 | Muted text, under the name of a row |
| Chip | Chakra Petch | 12 / 20 | 400 | - |
| Helper | Chakra Petch | 12 / 16 | 400 | Muted text. Also legends, in text color |
| Error message | Chakra Petch | 12 / 16 | 500 | Alert color, with a 14 dp warning icon |

With the largest font size, rows and buttons grow, segmented options and duration fields stack, and the content scrolls. The letters of the day axis give way to a date range. Legends reflow to fewer columns, which `v8` does not show. No text is clipped.

## Sizes and spacing

### Spacing

| Token | Value | Typical use |
|---|---|---|
| xs | 4 | Icon to code in the dock, gap between tabs |
| sm | 8 | Between related controls |
| md | 12 | Inside cards and fields, between form fields |
| lg | 16 | Screen margin, sheet padding |
| xl | 24 | Between groups |
| xxl | 32 | Around empty and error states |

The month calendar uses a 12 dp margin, so that seven days of 48 dp fit in 360 dp.

### Sizes

| Element | Value |
|---|---|
| Touch target, minimum | 48 x 48 |
| Button, field, tab | 48 high |
| Segmented selector | 50 high |
| Multi-line field | 88 high, grows |
| Section toolbar | 64 high in portrait, 48 in landscape |
| Bottom dock / side dock | 56 high / 64 wide |
| Dock entry (selected block) | 80 x 48 in portrait, 55 x 56 in the side dock |
| List row | 64 high |
| Tracker row | 73 high: 52, plus cells 17, plus 4. In landscape, 52 |
| Menu item, row of a checkbox, radio button or switch | 48 high |
| Snackbar | 52 high |
| Stat tile | 140 wide |
| Label column of the record card | 110 wide |
| Text cursor | 2 x 20, and 2 x 36 in the time picker |
| Checkbox, radio button | 22 |
| Switch / its knob | 48 x 28 / 18 x 18 |
| Chip | 32 high, 48 touch |
| Slider thumb / track | 20 / 4 high |
| Badge / dot | 18 high and at least 18 wide / 8 x 8 |
| Color swatch | 59 x 48, five per row |
| Time picker digits | 80 x 56 touch area |
| Calendar day | 48 x 52 |
| Cell: tracker / year / calendar | 13 / 12 / 16 |
| Gap between cells: tracker / year | 2.5 / 2 |
| Loading and progress blocks | 14 x 14, gap 3 |
| Glyph: toolbar and rows / dock | 28 / 14 |
| Action icon / in an error message | 20 / 14 |

## Shapes

| Element | Corner |
|---|---|
| Controls, fields, cards, menus, top of the sheets | 6 |
| Selected dock entry | 6, never cut |
| Cells, badge, switch knob, loading and progress blocks | 3 |
| First tab of the row | 6, with a cut of 10 at the bottom right |
| Last tab of the row | 6, with a cut of 10 at the bottom left |
| Middle tab | 6, with a cut of 10 at both bottom corners |
| Pixels of a glyph, blocks of an accessibility symbol | 0 |
| Pill or circle shapes | Not used, except the no-record and future dots |

The cut of a tab depends on its position, not on whether it is selected. The radio button is a diamond.

## Lines

| Line | Width |
|---|---|
| Divider, toolbar line | 1, divider color |
| Outline of the secondary and icon buttons, segmented selector, menu, chip, icon picker, dialog and the mark button of a tracker | 1, state line color |
| Outline of empty, near and over cells | 1 |
| Cross of an over cell | 2 |
| Outline of checkbox, radio button and switch | 2 |
| Field bar: at rest / focused, open and error | 2 / 3 |
| Lit line of the record card | 3, left, signature |
| Top line of the bottom sheet | 2, signature |
| Bar under the time being typed | 24 x 3, signature |
| Ring on a cell: today / selected | 1, text color / 2, signature |
| Dashed or dotted lines | Never |

## States

| State | Look |
|---|---|
| Pressed: secondary, text, destructive and icon buttons, segment, chip, menu item, row, calendar day, month block, dock entry | Divider fill |
| Pressed: primary button | Signature pressed fill |
| Pressed: tab | Label in the text color |
| Pressed: checkbox, radio button, switch, slider thumb | Halo of 8 in the divider color |
| Disabled: button, field, checkbox, radio button, switch, chip | Surface fill, border or field bar in the divider color, muted text |
| Disabled: tab | Surface fill, label in the state line color |
| Disabled: slider | State line color |
| Disabled: menu item | Muted text |
| Selected: tab, segment, dock entry | Signature fill, background text |
| Selected: checkbox | Signature fill, with the check in the background color |
| Selected: radio button | Signature fill, with an inner ring of 4 in the background color |
| Selected: switch | Signature fill, with the knob in the background color, on the right |
| Selected: calendar day | Signature border of 2 |
| Today in the calendar | Inverted number: text color fill, background text |
| Selected: secondary button | Signature border of 2 and a check |
| Selected: menu item | Signature bar of 3 on the left, signature text and a check |
| Selected: chip | Signature border and text, and a check |
| Selected: icon in the picker | Text color border of 2 |
| Selected: color swatch | Text color outline of 2, offset 2, and a check |
| Error: field | Alert bar and error message |
| Error: checkbox, segmented selector | Alert border of 2 and error message |

The snackbar is inverted: text color fill, background text and an underlined action.

Only the fields where text is typed have a focused state. The system draws the focus of TalkBack and of the keyboard.

## Cells

| State | Cell |
|---|---|
| Done, within the limit | Full, in the color of the tracker |
| Near the limit | Outlined in the color of the tracker, lower half full |
| Over the limit | Outlined in the color of the tracker, empty, with a cross |
| Not done | Grey outline, empty |
| No record | Grey outline with a center dot |
| Future | Only a small dot |
| Mood | Full, in the color of the mood |

Marks inside a colored cell are cut out and show the background.

With "improve accessibility" on, each mood color has a symbol made of square blocks:

| Mood | Symbol |
|---|---|
| Very good | Plus |
| Good | Peak |
| Unstable | Steps |
| Sad | Valley |
| Angry | Two upright bars |
| Awful | One flat bar |

The symbol measures 8 in cells of 12 and 13, 10.7 in cells of 16 and 16 in cells of 24. Its stroke is 2, 2.7 and 4. A cross is never a symbol, because it means "over".

## Icons

- **Glyphs** of sections and trackers: 7 x 7 square pixels in one color, without outline or gradient. At 28 dp, pixels of 3.4 every 4. At 14 dp, pixels of 1.8 every 2.
- **Action icons:** 20 dp, strokes of 2 dp, square ends and straight segments. The 14 dp warning icon uses strokes of 1.7 dp.
- Every control with only an icon has a spoken name. Decorative glyphs are skipped.

The drawing of each glyph, icon and symbol is the one of `v8`.

## Codes

- **Dock:** `HOM`, `TRK`, `PET` and `SYS`.
- **Report of Home:** also `MND`, `BIO`, `SPT`, `FUN` and `BRD`.

They are never translated. TalkBack reads the full name in the language of the app.

## Effects

**Allowed**

- **Loading:** pixel blocks that light up in turn, in a loop of 1 second. It is the only loop.
- **Entering a section:** one line of pixels that fills once, in under 250 ms, without delaying any touch.
- **Empty and error states:** the glyph of the section or a warning, still.
- **Flavor text:** short codes and the date, in Oxanium.
- **Animated text:** see below.

**Not allowed**

- Anything behind text, fields, cells or charts.
- Scanlines, grain, noise, glitch, glow or gradients.
- Effects that delay input or move content that is being read.
- Device casings or screws.

With "reduce motion" on in the system, everything stays still.

### Animated text

| Rule | Value |
|---|---|
| Where | The record card of an opened detail, and long texts generated by the app |
| Where not | Lists, forms, buttons, errors, dialogs and any text needed to act quickly |
| Record card | About 1.4 s, never over 1.5 s |
| Long text | About 2.4 s, never over 2.5 s |
| Pace | The fewest letters per step that fit in the time. A step is never shorter than 16 ms |
| Cursor | 2 wide and as high as the font size, signature, steady, only while writing |
| Space | Reserved from the start, so nothing moves |
| Runs | Once, when the screen is opened |
| Tap | Shows the whole text at once |
| Reduce motion | Shows the whole text at once |
| TalkBack | Reads the whole text once |

## Components

**Atoms**

- Text styles, glyph, action icon, pixel cell, divider and badge.
- Button: primary, secondary, text, destructive and icon.
- Text, multi-line, number and duration inputs, and search field.
- Checkbox, radio button, switch, segmented selector, tabs, dropdown, chip, slider and stepper.
- Progress and loading.

**Molecules**

- Section toolbar, bottom dock, form field, dropdown menu, date selector, month calendar, time picker, dialog and bottom sheet.
- Record card, animated text, tracker row, report entry, list row, month block, section title, legend, stat tile and snackbar.
- Empty, loading and error states.

The digits of the time picker have no box. It is an accepted exception to the look of the text inputs.
