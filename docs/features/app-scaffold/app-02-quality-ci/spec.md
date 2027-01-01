# APP-02. Quality checks and CI

- **Status:** approved
- **Branch:** `feat/app-02-quality-ci`

## Goal

Know that every change builds, passes its tests and meets the quality rules before it is merged, without depending on someone remembering to check it.

## Scope

- **Quality checks:** detekt with its ktlint rules, and a minimum test coverage of 90%. They come from the second phase of `APP-01`.
- **Corrections** that those checks ask for in the code of `APP-01`.
- **CI on GitHub:** the build, the tests, the coverage and detekt run on every PR to `develop` or `main`.
- **Blocked merges:** a PR whose checks failed cannot be merged into `develop` or `main`. A failed CI does not block by itself, so the stakeholder adds a rule on GitHub.
- **Emulator:** a script and the `run-emulator` skill, so that `product` can open the app, take screenshots and validate it.
- **Website:** `site/` is published on GitHub Pages with GitHub Actions from `develop`, and the README links to it. The stakeholder has already made the repository public and configured Pages.
- **Commands:** the real build, test, coverage and quality commands are added to the `android-conventions` skill, where they are still pending. `android-testing` points to them and explains how to read the coverage report.

Out of scope:

- Any change in what the app shows or does.
- An example module. `DS-02` is expected to create `core/designsystem` and `catalog` with real content.
- Maestro flows, and an emulator in CI.
- Signing, release builds and publishing the app.

## Decisions of the stakeholder

- The quality checks and the CI are built together in this story.
- detekt 2.0.0-alpha.8, with its version fixed ([decision 002](../../../decisions/002-detekt-alpha-version.md)).
- The two changes to the default detekt rules for Compose, approved as D5 in the [plan of `APP-01`](../app-01-scaffold/plan.md).
- A PR with failed checks cannot be merged.
- A PR must be up to date with `develop` before merging. The stakeholder works on one branch at a time, always from an updated `develop`.
- The CI uses the basic Gradle cache.
- `android-dev` writes in `.github/`. `CLAUDE.md` and the hook that limits the agents change to allow it.
- Launching the emulator is part of this story.
- No example module.
- `product` can run only the emulator script. Every other command stays blocked.
- The checks also run after each merge into `develop`, to check the merged result.
- Previews count towards the coverage as they do now. It is reviewed in `DS-02`.
- Spanish is validated in the emulator by changing the language of the app. The automatic test covers the language of the device.

## Acceptance criteria

```
APP-02.1 Code that meets the rules
  GIVEN the code of the project
  WHEN I run the quality check on my computer
  THEN it passes without issues
```

```
APP-02.2 Code that breaks a rule
  GIVEN a change that breaks a style or quality rule
  WHEN I run the quality check on my computer
  THEN it fails
  AND it says which rule is broken and where
```

```
APP-02.3 Enough coverage
  GIVEN the tests cover at least 90% of the code
  WHEN I run the coverage check on my computer
  THEN it passes
  AND I can see the coverage figure
```

```
APP-02.4 Not enough coverage
  GIVEN the tests cover less than 90% of the code
  WHEN I run the coverage check on my computer
  THEN it fails
```

```
APP-02.5 Correct PR
  GIVEN a change that builds, passes its tests and meets the rules
  WHEN I open a PR to develop or main
  THEN the checks start by themselves
  AND the PR shows that they passed
```

```
APP-02.6 PR with a problem
  GIVEN a change that does not build, fails a test, breaks a rule or lowers the coverage below 90%
  WHEN I open a PR to develop or main
  THEN the PR shows that the checks failed
  AND I can find out which one failed
```

```
APP-02.7 Correct a PR
  GIVEN an open PR whose checks failed
  WHEN I push a correction
  THEN the checks run again with the new change
```

```
APP-02.8 The app does not change
  GIVEN the app of APP-01
  WHEN I open the app of this story
  THEN it looks and works the same
```

```
APP-02.9 Failed checks block the merge
  GIVEN an open PR to develop or main whose checks failed
  WHEN I try to merge it
  THEN GitHub does not let me
```

```
APP-02.10 Product opens the app
  GIVEN the emulator is closed
  WHEN I ask product to open the app
  THEN the emulator starts with the app installed and open
  AND product gives me a screenshot of it
```

```
APP-02.11 Product changes the conditions
  GIVEN product has the app open in the emulator
  WHEN it changes the language of the app, the system theme, the rotation or the font size
  THEN it gets a screenshot of the app in that condition
  AND it can restore the original settings
```

```
APP-02.12 The app cannot be opened
  GIVEN the emulator does not start or the app does not build
  WHEN I ask product to open the app
  THEN it tells me what failed
  AND it reports the criteria that depend on it as not checked
```

```
APP-02.13 Product keeps its limits
  GIVEN product can use the emulator
  WHEN it tries to run any other command
  THEN the command is blocked
```

```
APP-02.14 Checks after a merge
  GIVEN a PR to develop with its checks passed
  WHEN I merge it
  THEN the checks run again on develop
```

```
APP-02.15 Visit the website
  GIVEN this story is merged into develop
  WHEN I open the link to the website in the README
  THEN I see the website with the same content as in develop
```

```
APP-02.16 Update the website
  GIVEN the website is published
  WHEN a change to the website is merged into develop
  THEN the published website shows it without any manual step
```

```
APP-02.17 Product respects an open emulator
  GIVEN I already have the emulator open
  WHEN product finishes its validation
  THEN the emulator stays open
```

## Process

- There is no design phase: the story defines no screens.
- The checks of a PR can only be seen on GitHub, so the stakeholder validates APP-02.5, APP-02.6, APP-02.7, APP-02.9 and APP-02.14 there. APP-02.14, APP-02.15 and APP-02.16 are checked after merging the story.
- The failures of APP-02.6 and APP-02.9 are shown with a temporary PR that is closed without merging.
- `product` validates APP-02.8 with the new emulator script, and with it the criteria of `APP-01`, whose manual check was not recorded.
