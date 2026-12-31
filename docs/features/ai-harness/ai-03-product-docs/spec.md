# AI-03. Product vision and roadmap

- **Status:** approved
- **Branch:** `docs/ai-03-product-docs`

## Goal

Write down what Aqelyth is and in which order it will be built, so that every later story starts from the same reference.

## Scope

- `docs/vision.md`: what the product is, its principles and its limits.
- `docs/roadmap.md`: versions, blocks and their order.

Out of scope:

- The project website, which is `WEB-01`.
- Detailed requirements of any feature. Each one gets its own grooming and `spec.md`.
- Colors, fonts and any other Design System decision.

## Content agreed for the vision

- Aqelyth is a personal Android app for a single user. It is not published on the Play Store.
- It looks like a cyberpunk device or agent, but simple and never overloaded.
- "Agent" describes the look and the concept for now. AI inside the app comes from version 2.0 onwards.
- The app is made of modules, such as trackers or pets. It must be easy to tell which module is open. The way to do it is decided in the brand document: one accent color per module, together with an icon and a name, while the rest of the interface stays the same.
- The user owns the data. Backups are encrypted files and do not depend on Firebase.
- The app has a single theme: dark.
- Accessibility is a standard that every screen meets, although the user does not need it.

## Content agreed for the roadmap

Version 1 is the core of the product. Version 2 adds extras that are not core.

| Version | Block | Content |
|---|---|---|
| 1.0 | 1. AI harness | `AI-01`, `AI-02`, `AI-03` and `WEB-01` |
| 1.0 | 2. App scaffold | Minimum Android project structure |
| 1.0 | 3. Design System | Brand document, then atoms, then molecules |
| 1.0 | 4. Home | Entry point to the modules, Hilt and settings. To be defined |
| 1.0 | 5. Trackers | Creating trackers (on/off, numeric, duration), then the habit tracker screen, then the yearly mood tracker. It may be split further |
| 1.1 | Encrypted backup | Save and restore the database as an encrypted file |
| 1.2 | Pets | Record card with photo, vaccines and parasite treatment; care log (water fountain, cleaning, filter); calendar of past and future events; possible notifications |
| 1.3 | Food and bathroom | What is eaten and when, and bathroom visits |
| 1.4 | Sport | Running and gym, kept apart. First an analysis of how to get, process and store the data, then the implementation with charts and statistics |
| 1.5 | Aggregated home | The home stops being only a launcher and shows data from several modules, for example in a shared calendar |
| 2.0 | AI inside the app | To be defined |
| 2.1 | Leisure backlog | Films, books, series, records, artists and video games to enjoy, with a calendar of what was finished. It may use external APIs |
| 2.2 | Board games | Collection, data from BoardGameGeek when possible, and links to other apps, such as the one used for Kill Team |
| 2.3 | Remaining ideas | To be defined |

## Acceptance criteria

```
AI-03.1 Understand the product
  GIVEN I have not read anything else about Aqelyth
  WHEN I read the vision
  THEN I know who it is for, what it should feel like and what it is not
```

```
AI-03.2 Know how modules are told apart
  GIVEN I am going to design a module
  WHEN I read the vision
  THEN I know that the open module must be easy to recognise
  AND I know that the way to do it is decided in the brand document
```

```
AI-03.3 Know what comes next
  GIVEN I am choosing the next piece of work
  WHEN I read the roadmap
  THEN I see every agreed block in order, with its version
```

```
AI-03.4 Know where the work stands
  GIVEN I start a new session
  WHEN I read the roadmap
  THEN I see which stories are done, in progress and pending
```

```
AI-03.5 Recognise what is not decided
  GIVEN a block that still needs grooming
  WHEN I read it in the roadmap
  THEN it is marked as to be defined
  AND no detail appears as if it had been decided
```

```
AI-03.6 Protect personal data
  GIVEN the repository will be public
  WHEN I read both documents
  THEN they contain no real personal, pet or health data
```
