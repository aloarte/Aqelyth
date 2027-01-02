# Roadmap

What will be built and in which order. The reasons behind it are in the [vision](vision.md).

- **Status:** done, in progress or pending. A story is done when it is merged into `develop`, and that day is its closing date.
- **Website:** `site/` shows the same stories, statuses and dates. Update both together.
- **To be defined:** the idea is agreed, but its details are not. It needs grooming before its `spec.md`.
- Blocks are done in order. Their stories may be split further during grooming.

## Version 1.0

### 1. AI harness

| Story | Content | Status | Closed | In `main` |
|---|---|---|---|---|
| `AI-01` | Agents, skills and shared rules | Done | 2026-12-31 | Yes |
| `AI-02` | Agent limits and protection of secret files | Done | 2026-12-31 | Yes |
| `AI-03` | Vision and roadmap | Done | 2026-12-31 | Yes |
| `WEB-01` | First simple version of the project website | Done | 2026-12-31 | Yes |

### 2. App scaffold

| Story | Content | Status | Closed | In `main` |
|---|---|---|---|---|
| `APP-01` | Scaffold: the minimum Android project that builds and runs, with only the `app` module and a greeting screen | Done | 2027-01-01 | No |
| `APP-02` | Quality checks (detekt and coverage), basic CI on GitHub that runs them, the emulator script that `product` uses to validate the app, and the website published on GitHub Pages | Done | 2027-01-01 | No |

`APP-01` was closed with its first phase. Its second one, detekt and coverage, moved to `APP-02` by decision of the stakeholder.

`APP-02` also validated the criteria of `APP-01` in the emulator. The results of both are in its [report](features/app-scaffold/app-02-quality-ci/report.md). Since this story, `develop` and `main` only accept changes through a PR whose checks pass.

### 3. Design System

| Story | Content | Status | Closed | In `main` |
|---|---|---|---|---|
| `DS-01` | Brand document: a visual document with the colors, fonts, sizes, spacing, shapes and icon style, the way to tell modules apart and where the cyberpunk effects are allowed. The rest of the Design System derives from it | In progress | - | No |
| `DS-02` | Documentation: a Design System tab on the website with the whole brand document, and a page with the process: a summary, every version of the mockups and the decisions | Pending | - | No |
| `DS-03` | Foundation: colors, text styles, sizes, pixel glyphs, action icons, the catalog app and the preview images | Pending | - | No |
| `DS-04` | Main atoms: buttons, text, multi-line, number and duration inputs, checkbox, radio button, switch, segmented selector and tabs | Pending | - | No |
| `DS-05` | Other atoms: closed dropdown, search field, chip, slider, stepper, badge, progress and loading, divider and pixel cell | Pending | - | No |
| `DS-06` | Main molecules: section toolbar, bottom dock, form field, dropdown menu, section title, record card, tracker row, report entry, list row, month block and legend | Pending | - | No |
| `DS-07` | Other molecules: date selector, month calendar, time picker, dialog, bottom sheet, snackbar, stat tile, animated text, and empty, loading and error states | Pending | - | No |

`DS-01` is validated and approved by the stakeholder: the brand document, [v8](features/design-system/ds-01-brand-document/mockups/v8.html), the values in `docs/designsystem/design-system.md` and the [report](features/design-system/ds-01-brand-document/report.md). Next: merge it into `develop`, and then `DS-02`.

For `DS-02`, the stakeholder wants:

- A "Design System" tab next to the others, with the whole brand document as it is.
- A link at the top of that tab to a page with the process: a summary of up to five points, and the links to the eight versions by round, with what was decided in each one.

To discuss in `DS-02`:

- How to publish the mockups, which are outside `site/`. Proposal: copy them when the website is published, without duplicates in the repository.
- The website uses no JavaScript and no external fonts since `WEB-01`, but the mockups use both. Proposal: an exception only for the mockups.
- Whether the style sheet of one or two slides, planned before, is still needed.

There is only one theme: dark.

Every component and screen works in portrait and landscape, from the Design System onwards. Each `design.md` shows both orientations, and each `spec.md` that defines a screen has acceptance criteria for landscape.

Components and screens are validated in an emulator with the size of a Galaxy S25, which the stakeholder has already created. The emulator script already uses it.

Before writing the spec of `DS-01`, `po` asks the stakeholder for:

- Visual references and similar apps.
- What they want and what they do not want.
- Their ideas for every part of the app.

With that, `DS-01` also lists what the app is expected to need, above all Home and Trackers, to decide which components make sense in the Design System.

### 4. Home

**Status:** pending, to be defined

The entry point that opens each module. It is also expected to bring dependency injection with Hilt and the settings. The settings include an "improve accessibility" option, off by default, that adds symbols to the mood colors.

To discuss: whether the app opens straight into the trackers of the day while they are the only module.

### 5. Trackers

**Status:** pending, to be defined

1. **Creating trackers:** the user creates the trackers they want, and they are stored in the database. Besides on/off trackers there are others with a value, such as a number or a duration (for example, screen time: 1 h 20 min).
2. **Habit tracker:** the screen to use those trackers.
3. **Yearly tracker:** the mood of each day, seen over the year.

Initial ideas, to be confirmed with the stakeholder's references:

- The year is shown as a grid of small squares, one per day, like the GitHub contribution graph or a "year in pixels".
- Each habit has its own color, chosen from a set, and its square lights up when the habit is done.
- Trackers with a value compare it with a limit: green when it is below, yellow when it is close or slightly over, and red beyond that.
- A day without a record has its own look, such as a yellow outline, so that it is not confused with a habit that was not done.

To discuss:

- How to read the squares without depending only on color, and how to avoid using yellow with two meanings.
- How to open and correct a past day, since the squares are too small to be buttons.
- Whether mood is a fixed tracker or one that the user creates.
- An optional daily reminder.
- How updates after 1.0 keep the existing records.

## Version 1.x

Every block is pending and to be defined.

### 1.1 Encrypted backup

Save the database as an encrypted file and restore it, without depending on Firebase. It is the first thing to build after 1.0, before any new module.

To discuss: what happens if the password is lost.

### 1.2 Pets

- A record card for each pet, with an optional photo, its vaccines and its last parasite treatment.
- A log of care tasks, such as changing or cleaning the water fountain and changing its filter.
- A calendar only for pets, with past and future events, such as vet appointments.
- Possible notifications.

### 1.3 Food and bathroom

A log of what is eaten and when, and of bathroom visits.

### 1.4 Sport

Running and gym sessions, kept apart.

1. **Analysis:** which data exists and how to get it, process it and store it.
2. **Implementation:** the module, with charts and statistics. It may take more than one story.

### 1.5 Aggregated home

Until here, the home only opens modules. From this version it also shows data from several of them, for example in a calendar shared by all modules.

## Version 2.x

Every block is pending and to be defined.

### 2.0 AI inside the app

The use of AI in the app itself. Nothing about it is decided yet.

### 2.1 Leisure backlog

Lists of films, books, series, records, artists and video games to enjoy, and a calendar of when each one was finished. It may use external APIs, which need to be analysed first.

### 2.2 Board games

The user's collection, with data from BoardGameGeek when possible, and links to other apps they use, such as one for Kill Team.

### 2.3 Remaining ideas

A place for ideas that come up later.
