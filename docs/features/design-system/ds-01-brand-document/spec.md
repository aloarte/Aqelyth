# DS-01. Brand document

- **Status:** approved
- **Design:** `mockups/v8.html`, approved by the stakeholder as the final brand document. Its values can now go into `docs/designsystem/design-system.md`
- **Branch:** `docs/ds-01-brand-document`

## Goal

Decide how Aqelyth looks and record it in a visual brand document, so that the rest of the Design System (`DS-03` to `DS-07`) can be built from it without new design decisions.

## Scope

- **Visual brand document:** an HTML page with the identity, every component with its states, and example screens in portrait and landscape. It is `mockups/v8.html`, next to this spec.
- **Written values:** `docs/designsystem/design-system.md` with the approved colors, fonts, sizes, spacing, shapes, icon style and rules.
- **Component list:** which atoms and molecules the Design System has, to adjust the content of `DS-04` to `DS-07`.

Out of scope:

- Android code.
- Publishing the brand document and the mockups on the website, which is `DS-02`.
- The final definition of the trackers, the mood states, Home and Pets. Their screens here are only examples.
- The fields of the "number" tracker type, which belong to the Trackers block.

## Decisions of the stakeholder

Taken from two rounds of mockups, `v1` to `v6`, which stay in `mockups/` as references.

**Direction**

- Sober retrofuturism, like the operating system of an agent. It does not imitate a physical device.
- Dark, but never black. The whole app follows one color scheme.
- Sections have no color of their own. They are recognised by the toolbar, a 7x7 pixel glyph and their name.

**Colors**

- The scheme of `v4`: graphite with a blue-green tint and a muted teal as the signature tone.
- Each tracker has a clearly different color, from the palette of the app.
- Mood uses pure colors from the same palette, without symbols. Blue for sad and red for angry stay. The mood palette is proposal A of `v7`: six separate hues with the same weight.
- Trackers and mood share one palette of ten colors: the six mood colors plus orange, olive, forest and orchid. Any of them can be chosen for a tracker.
- Marks inside a colored cell are cut out, showing the background, and can be recognised at their real size. This includes the accessibility symbols and the check of a marked tracker.
- The alert red is the same in the bar and the text of an error.
- An "improve accessibility" option, off by default, adds symbols to the mood colors. While it is off, the mood grid is an accepted exception to the rule that color is never the only cue. The legend and the selected day still give the word.

**Language and effects**

- All the text of the brand document is in English, including the example screens. The app itself keeps English and Spanish.
- Effects are few and short: pixel blocks while loading and a brief line of pixels when a section opens, and the animated text described below. Nothing that distracts.

**Components**

| Component | Base | Changes |
|---|---|---|
| Buttons | `v5` | Square with rounded corners |
| Text input | `v5` | Keep the bottom bar that highlights focus and error. The four corners match |
| Checkbox, radio button, switch | `v5` | - |
| Tabs | `v6` | Every tab, selected or not, is cut at the bottom on the sides that touch another tab: right for the first, left for the last, both for a middle one |
| Segmented selector | `v5` | - |
| Dropdown, chips, slider | `v5` | - |
| Section toolbar | `v5` | A continuous straight line instead of the row of dots |
| Bottom dock | Proposal B of `v7` | Small glyph beside a three-letter code, with the selected entry as a solid block. The cut corners of the tabs keep them apart |
| Record card | `v5` | With the lit left line of `v6` |
| Tracker row | `v5` | - |
| Limit states | New | Always in the color of the tracker. Within: full cell. Near: outlined cell, half full. Over: outlined cell, empty, with an X |
| Time picker | Variant 1 of `v7` | Large thin digits without a box, with arrows, and a short bar under the part being typed. It is an accepted exception to the look of the text inputs, because it is a complex component |
| Everything else | `v5` | - |

The Design System is complete from the start: it includes the slider, stepper, multi-line text, chips and stat tile.

## Approved with this spec

- **Components added** after comparing with Material 3: month calendar, time picker, badge and search field.
- **Fonts:** two, chosen after comparing options in `v8`. Oxanium for titles, labels, codes, dates, large numbers and the numbers of the calendar. Chakra Petch for reading text, field values, secondary lines and the record card. They replace IBM Plex Sans, which looked like any normal app, and IBM Plex Mono, whose numbers the stakeholder rejected.
- **Annotations of the brand document:** the explanations, such as notes, table descriptions and captions, use the font of the system, so that they are not mistaken for the app. The app fonts appear in the examples, and Oxanium also in the headings. The font of the system is not part of the app.
- **Empty cells:** a hollow cell means "not done", and a hollow cell with a center dot means "no record", in trackers and mood alike.
- **Section codes:** in English, like the rest of the brand document. In the dock: `HOM`, `TRK`, `PET` and `SYS`. In the report of Home, also `MND` (mood), `BIO` (food and bathroom), `SPT` (sport), `FUN` (leisure) and `BRD` (board games). They are never translated, also when the app is in Spanish. `SYS` is always the system entry. TalkBack reads the full name in the language of the app, never the code.

## Acceptance criteria

```
DS-01.1 Know the identity
  GIVEN I have not seen the previous mockups
  WHEN I open the brand document
  THEN I see the colors with their values, the fonts, the sizes, the spacing, the shapes and the icon style
```

```
DS-01.2 See every component
  GIVEN I am on the brand document
  WHEN I go through the components
  THEN I see every atom and molecule of the component list
  AND each one shows the states that apply to it, such as pressed, selected, disabled and error
  AND only the fields where text is typed show a focused state
```

```
DS-01.3 Recognise the section
  GIVEN the example screens of two sections
  WHEN I look at their toolbars
  THEN I know which section each one is without depending on its color
```

```
DS-01.4 Know which section is open from the dock
  GIVEN an example screen with tabs and the bottom dock
  WHEN I look at the dock
  THEN each entry has a small glyph and a three-letter code
  AND I can tell which entry is selected
  AND I do not mistake the dock for the tabs
```

```
DS-01.5 Tell trackers apart
  GIVEN the example screen with five trackers
  WHEN I look at their rows
  THEN each one has a clearly different color, a glyph and a name
```

```
DS-01.6 Read the state of a day
  GIVEN the example trackers
  WHEN I look at their cells
  THEN I can tell done, not done, no record and future apart
  AND I can tell within, near and over the limit apart without depending on color
```

```
DS-01.7 See the mood of the year
  GIVEN the example mood year
  WHEN I look at it
  THEN each recorded day is a pure color without symbols
  AND I can read the word of each color in the legend and the word of the selected day
```

```
DS-01.8 Improve accessibility
  GIVEN the example mood year with "improve accessibility" on
  WHEN I look at it
  THEN each mood state also has its own symbol
```

```
DS-01.9 Create a tracker
  GIVEN the example form of a new tracker
  WHEN I compare the yes/no type with the time type
  THEN both have name, type, icon and color
  AND only the time type has the daily limit
```

```
DS-01.10 Choose a past day
  GIVEN the example month calendar
  WHEN I look at it
  THEN each day is large enough to be tapped
  AND I can tell the selected day, today and the future days apart
```

```
DS-01.11 See empty, loading and error
  GIVEN I am on the brand document
  WHEN I look for a screen without data, loading or with an error
  THEN I see an example of each one
```

```
DS-01.12 Landscape
  GIVEN the example screens of trackers, mood year and new tracker
  WHEN I see them in landscape
  THEN all their content and actions can be reached
```

```
DS-01.13 Largest font size
  GIVEN the example form and the tracker rows with the largest font size
  WHEN I look at them
  THEN no text is clipped or overlaps another
```

```
DS-01.14 Limits of the effects
  GIVEN I am going to design a screen
  WHEN I read the brand document
  THEN I know where the cyberpunk effects are allowed and where they are not
```

```
DS-01.15 Match the written values
  GIVEN the brand document and the written values
  WHEN I compare them
  THEN the colors, fonts, sizes and component list are the same
```

```
DS-01.16 Protect personal data and brands
  GIVEN the repository is public
  WHEN I read the documents
  THEN all the data is invented
  AND there are no images or brands of the references
```

## Animated text

Added after the review of `v8` and approved by the stakeholder. A new component, "animated text", writes a text letter by letter, very fast, like a terminal. It is added to the component list as a molecule, and to the allowed effects.

- **Where:** the record card when a detail is opened, such as the one of a pet, and long texts generated by the app, such as a future AI text.
- **Where not:** lists, forms, buttons, errors, dialogs and any text that is needed to act quickly.
- **Duration:** up to 1.5 seconds for a record card and up to 2.5 seconds for a long text, which may write several letters at a time. The first version, under 1 second, was too fast for the stakeholder.
- **Once:** it runs when the screen is opened, not when scrolling or coming back to it.

```
DS-01.17 See a text being written
  GIVEN the animated text example of the brand document
  WHEN I play it
  THEN the letters appear one after another until the text is complete
  AND the content around it does not move
```

```
DS-01.18 Skip the animation
  GIVEN a text that is being written
  WHEN I tap it
  THEN the whole text appears at once
```

```
DS-01.19 Reduce motion
  GIVEN "reduce motion" is on in the system
  WHEN I open the animated text example
  THEN the whole text appears at once, without animation
```

```
DS-01.20 Know where to use the animated text
  GIVEN I am going to design a screen
  WHEN I read the brand document
  THEN I know which texts are animated and which are not
  AND I know that TalkBack reads the whole text at once
```

## Process

- The stakeholder asked for the mockups before the spec. The first two rounds were made without approved criteria.
- There is no Android code, so there is no technical plan or test coverage.
- The stakeholder checks how the document looks in the browser, because `product` cannot render it.
- With the approval of this spec, `docs/vision.md` stops using one accent color per module and `docs/roadmap.md` adds the accessibility option to the settings. The roadmap also splits the rest of the Design System into `DS-02` to `DS-07`.
