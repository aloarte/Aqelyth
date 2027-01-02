# DS-02. Design System on the website

- **Status:** approved
- **Branch:** `docs/ds-02-documentation`

## Goal

Show the brand document on the project website, together with the process that led to it, so that anyone can see the result and how it was decided.

## Scope

- **"Design System" tab:** next to Overview, Stories and Backlog. At the top, a link to the process and another to open the document on its own page. Below, the whole brand document, `v8`, as it is.
- **Process page:** it tells how the design was reached, as a story in order: what was tried, what was chosen and why. It replaces the current index of the mockups, so there is only one page and the links of the eight versions lead to it.
- **Publication of the mockups:** they stay in the folder of `DS-01`. They are copied when the website is published, so there are no duplicates in the repository.

Out of scope:

- Changes to the design of any version.
- The components built in the app, which do not exist yet.
- The style sheet of one or two slides planned before: the brand document already shows all the values.

## Rules

- The pages in `site/` use no JavaScript and no external fonts, as decided in `WEB-01`. The mockups are an exception: they keep both, because they are shown as they were designed. The process page is next to them, but it is part of the website: it has the look of the other tabs, with the same style sheet, and uses no JavaScript and no external fonts.
- The process page only tells decisions and reasons that are recorded in `DS-01`. It does not invent any.
- All the text written for the website is in English. The first two rounds, `v1` to `v6`, keep their example screens in Spanish.
- When the website is opened from the repository, without publishing it, the mockups are not in it and the document does not load. The process page opens, but without its styles. The preview of the plan shows everything.

## Content of the process

A short introduction and five steps, from the first to the last:

1. **Round 1, finding the direction:** a row with three boxes, `v1`, `v2` and `v3`. Below, the decision: the structure of `v3`, with its daily report, its dock and one day axis for all the trackers.
2. **Round 2, color and components:** a row with three boxes, `v4`, `v5` and `v6`, all built on that structure.
3. **The mix:** what was taken from each one. Colors of `v4`, most components of `v5`, and the tabs and the lit line of the record card of `v6`.
4. **Refinement, `v7`:** the main decisions of its reviews, each with its reason and what was not chosen: the data palette, the limit states, the dock and the tabs, the time picker and the accessibility symbols.
5. **Brand document, `v8`:** the change of fonts and its reason, the animated text and the neutral font of the notes. It closes with the link to the final document.

Each box has the name of the version, what made it different, a sample of its colors and its link.

## Acceptance criteria

```
DS-02.1 See the brand document
  GIVEN I am on the website
  WHEN I open the "Design System" tab
  THEN I see the whole final brand document
  AND it looks the same as the approved version
```

```
DS-02.2 Open the document on its own page
  GIVEN I am on the "Design System" tab
  WHEN I open the document on its own page
  THEN I see it using the whole window
```

```
DS-02.3 Understand the process
  GIVEN I am on the "Design System" tab
  WHEN I open the process
  THEN I see five steps in order, from the first proposals to the final document
  AND the three versions of each round are side by side
  AND each step says what was chosen and why
```

```
DS-02.4 Open a version
  GIVEN I am on the process page
  WHEN I open any of the eight versions
  THEN I see it as it was designed
```

```
DS-02.5 Go back to the website
  GIVEN I am on the process page
  WHEN I choose to go back
  THEN I am on the website
```

```
DS-02.6 Use it on a phone
  GIVEN I open the website on a phone
  WHEN I go to the "Design System" tab and to the process
  THEN I can read the text and reach every link
  AND I can scroll through the whole brand document
```

```
DS-02.7 Keep the rest of the website
  GIVEN I am on the website
  WHEN I open Overview, Stories and Backlog
  THEN they work as before
```

```
DS-02.8 Update the mockups
  GIVEN the website is published
  WHEN a change to the brand document is merged into develop
  THEN the published website shows it without any manual step
```

```
DS-02.9 Never publish broken links
  GIVEN a version linked from the website is missing
  WHEN the website is going to be published
  THEN the publication fails
  AND the previous website stays as it was
```

## Process

- There is no separate design step: the tab and the process page follow the look of the current website. The stakeholder reviews the process page in the browser before it is accepted.
- `po` writes the tab in `site/`, `product` the process page in the folder of the mockups, and `android-dev` changes the publication, in `.github/`.
- DS-02.8 does not block the story. It is confirmed with the next real change to the mockups.
- There is no Android code, so there is no test coverage.
- DS-02.1 to DS-02.4, DS-02.6 and DS-02.8 can only be fully checked on the published website, after the merge.
