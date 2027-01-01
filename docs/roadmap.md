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
| `APP-02` | Quality checks (detekt and coverage), basic CI on GitHub that runs them, and the emulator script that `product` uses to validate the app | In progress | - | No |

`APP-01` was closed with its first phase. Its second one, detekt and coverage, moved to `APP-02` by decision of the stakeholder.

`APP-02` progress: [spec](features/app-scaffold/app-02-quality-ci/spec.md) approved, which also includes publishing the website on GitHub Pages. The [technical plan](features/app-scaffold/app-02-quality-ci/plan.md) is approved, with five phases in one PR and one commit per phase. Phase 1 (website) is approved and committed. Phase 2 (detekt and coverage) is approved. Phase 3 (emulator) is approved and committed, with a limit on what the agents can delete. `product` has [validated](features/app-scaffold/app-02-quality-ci/report.md) it together with the criteria of `APP-01`. Phase 4 (CI) is approved. Phase 5, the rules on GitHub and the validation there, is in progress. The version of detekt is already [decided](decisions/002-detekt-alpha-version.md).

### 3. Design System

| Story | Content | Status | Closed | In `main` |
|---|---|---|---|---|
| `DS-01` | Brand document: a visual document with the colors, fonts, sizes, spacing, shapes and icon style, the way to tell modules apart and where the cyberpunk effects are allowed. The rest of the Design System derives from it | Pending | - | No |
| `DS-02` | Atoms: basic elements, such as texts, buttons, text inputs, labels and tags | Pending | - | No |
| `DS-03` | Molecules: components that reuse the atoms, such as section titles and error screens | Pending | - | No |

There is only one theme: dark.

Every component and screen works in portrait and landscape, from the Design System onwards. Each `design.md` shows both orientations, and each `spec.md` that defines a screen has acceptance criteria for landscape.

Components and screens are validated in an emulator with the size of a Galaxy S25, which the stakeholder has already created. The emulator script already uses it.

Before writing the spec of `DS-01`, `po` asks the stakeholder for:

- Visual references and similar apps.
- What they want and what they do not want.
- Their ideas for every part of the app.

With that, `DS-01` also lists what the app is expected to need, above all Home and Trackers, to decide which components make sense in the Design System. `DS-02` may be split after that analysis.

### 4. Home

**Status:** pending, to be defined

The entry point that opens each module. It is also expected to bring dependency injection with Hilt and the settings.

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
