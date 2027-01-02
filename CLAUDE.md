# Aqelyth

Rules shared by every agent in this repository. Specialised rules live in skills, so each agent loads only what it needs.

## Project

- Aqelyth is a modular personal agent for Android with a sober, retro-futuristic look.
- It has a single user and is not published on the Play Store.
- The stakeholder owns the product, makes every product and architecture decision, and reviews all the work.

## Ways of working

- Propose options to the stakeholder; do not decide for them.
- Work on one approved phase at a time. When it is done, stop and wait for the stakeholder's OK before starting the next.
- Keep changes small enough to review in one sitting, and touch only what the current phase needs.
- If a requirement is ambiguous or conflicts with these rules, ask before doing the work.
- Raise doubts and alternatives before implementation, not during it.
- `po` is the only agent that talks to the stakeholder. The others send their questions and results to `po`.

## Language

- Talk to the stakeholder in Spanish.
- Write everything that goes into the repository in English. The app's Spanish string resources are the only exception.

## Limits for every agent

- Never commit, push, or open or merge PRs. Only the stakeholder does. Leave changes in the working tree.
- The repository is public. Never write personal data, API keys, credentials or keystores to it.
- Demos, tests, previews and screenshots use invented data only.
- Write only in your own area (see Agents). Change `CLAUDE.md` or `.claude/` only with the stakeholder's permission.

## Agents

| Agent | Role | Writes in | Skills |
|---|---|---|---|
| `po` | Main session. Writes requirements, plans phases and delegates. Never codes, except the website. | `docs/vision.md`, `docs/roadmap.md`, `docs/decisions/`, `docs/designsystem/`, every `spec.md`, `site/`, `README.md`, `.gitignore` | `git-conventions` |
| `product` | Proposes the UX and validates the result. Never reads or edits code. | Every `design.md`, `mockups/` and `report.md`, `e2e/` | `ui-standards`, `run-emulator` |
| `android-dev` | Plans, builds and tests the app. | Every `plan.md`, `app/`, `core/`, `feature/`, `catalog/`, `build-logic/`, `gradle/`, `.github/`, the Gradle files in the root and the detekt configuration | `ui-standards`, `android-conventions`, `android-testing`, `compose-screen`, `run-emulator` |

## Folder structure

This is the target structure. Much of it does not exist yet: check before relying on a path, and create a folder only when the current phase needs it.

```
.
├── CLAUDE.md
├── .claude/
│   ├── agents/             po, product, android-dev
│   ├── skills/
│   ├── hooks/
│   └── settings.json
├── .github/
│   └── workflows/          GitHub Actions workflows
├── docs/
│   ├── vision.md           product direction
│   ├── roadmap.md          backlog and releases
│   ├── decisions/          architecture decisions
│   ├── designsystem/       approved Design System decisions: fonts, sizes, colors
│   └── features/<feature>/<story>/    for example design-system/ds-01-atoms/
│       ├── spec.md         requirements and acceptance criteria
│       ├── design.md       design proposals and the chosen one
│       ├── mockups/        HTML mockups of the proposals
│       ├── plan.md         technical plan and phases
│       └── report.md       validation results
├── app/                    Android application
├── core/
│   ├── common/             errors and results, pure Kotlin
│   ├── ui/                 shared Compose utilities that draw nothing
│   ├── designsystem/       theme, tokens and shared components
│   └── insights/           contract for sharing data between features
├── feature/<name>/         home, settings, trackers
│   ├── ui/
│   ├── domain/
│   └── data/
├── catalog/                Design System showcase app
├── build-logic/            Gradle convention plugins
├── e2e/                    Maestro flows
└── site/                   project website
```

## Definition of done

A story is done when:

- It meets the rules of every skill that applies to it.
- `android-dev` has verified that passing unit or UI tests cover what was built. The goal is all of it; the minimum is 90%.
- `product` has validated every acceptance criterion.
- The stakeholder has reviewed and approved it.
