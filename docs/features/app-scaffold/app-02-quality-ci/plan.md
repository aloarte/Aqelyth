# APP-02. Quality checks and CI: technical plan

- **Status:** approved
- **Spec:** [spec.md](spec.md)
- **Branch:** `feat/app-02-quality-ci`

It continues the [plan of `APP-01`](../app-01-scaffold/plan.md), which has the rest of the versions, D5 and the limits that still apply. Versions were checked in the official repositories on 2027-01-01. Where it says *tried*, it was run on a copy of the code outside the repository, or in the emulator.

## Approach

- **Quality:** a convention plugin, `aqelyth.quality`, applies detekt and Kover to `app`. Later modules will apply the same plugin.
- **Emulator:** one Node script with fixed subcommands. `product` can run that script and nothing else. Node is already needed by the hook.
- **CI:** one workflow that runs the same commands as the computer, without an emulator.
- **Blocked merges:** GitHub rulesets that require the CI check. The stakeholder creates them.

The only module affected is `app`, and its source code is not expected to change: with D5 applied, detekt reported no issues *(tried)*.

## Files

| File | Purpose | Phase |
|---|---|---|
| `.github/workflows/pages.yml` | Publishes `site/` from `develop` | 1 |
| `CLAUDE.md`, `.claude/hooks/agent-limits.mjs` and its test | `android-dev` can write in `.github/` | 1 |
| `README.md`, `site/index.html` | Link to the website and its updated content, written by `po` | 1 |
| `gradle/libs.versions.toml`, `build-logic/build.gradle.kts` | detekt and Kover | 2 |
| `build-logic/src/main/kotlin/aqelyth.quality.gradle.kts` | Convention plugin: detekt with the ktlint rules, and Kover with its 90% minimum | 2 |
| `config/detekt/detekt.yml` | The two changes of D5 over the default rules | 2 |
| `app/build.gradle.kts` | Applies the plugin | 2 |
| `.claude/skills/android-conventions/SKILL.md`, `.claude/skills/android-testing/SKILL.md` | Commands, and how to read the coverage report | 2 |
| `.claude/skills/run-emulator/scripts/emulator.mjs` and its test | Emulator script | 3 |
| `.claude/skills/run-emulator/SKILL.md` | How to use the script, instead of the current TBD | 3 |
| `.claude/hooks/agent-limits.mjs` and its test | `product` can run the script | 3 |
| `.github/workflows/checks.yml` | Build, tests, coverage and detekt | 4 |

## Versions

| Tool or action | Version | Source |
|---|---|---|
| detekt and `detekt-rules-ktlint-wrapper` | 2.0.0-alpha.8 | [Maven Central](https://repo1.maven.org/maven2/dev/detekt/detekt-gradle-plugin/maven-metadata.xml), [decision 002](../../../decisions/002-detekt-alpha-version.md) |
| Kover | 0.9.11 | [releases](https://github.com/Kotlin/kotlinx-kover/releases) |
| `actions/checkout` | v7 | [releases](https://github.com/actions/checkout/releases) |
| `actions/setup-java`, with Temurin 25 | v6 | [releases](https://github.com/actions/setup-java/releases) |
| `gradle/actions/setup-gradle` | v6 | [releases](https://github.com/gradle/actions/releases) |
| `actions/cache` | v6 | [releases](https://github.com/actions/cache/releases) |
| `actions/configure-pages`, `upload-pages-artifact`, `deploy-pages` | v6, v5, v5 | [configure](https://github.com/actions/configure-pages/releases), [upload](https://github.com/actions/upload-pages-artifact/releases), [deploy](https://github.com/actions/deploy-pages/releases) |
| CI machine | `ubuntu-24.04` | [Its list](https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md) includes Android 37.2 and Java 25 |

Kover works with the JDK 25 of this computer, which was an open risk in `APP-01` *(tried)*.

## Quality checks

- **Coverage:** debug variant, 90% of lines. The current code has **92.3%** *(tried)*. The only uncovered line is code that Compose generates for the content of the preview, which the exclusion of `@Preview` does not reach. It is reviewed in `DS-02`.
- **detekt:** the tasks `detektDebug` and `detektDebugUnitTest`, not the plain `detekt` that the plan of `APP-01` proposed. The plain task skips the rules that need type information: it missed an unnecessary `!!` that the other two found *(tried)*.
- **Not analysed:** `build-logic`, as in `APP-01`.

Text for the *Commands* section of `android-conventions`:

```markdown
## Commands

Run them from the root of the repository. In a terminal, `ANDROID_HOME` must point to the Android SDK.

- Build: `./gradlew assembleDebug`
- Tests: `./gradlew testDebugUnitTest`
- Coverage figure: `./gradlew koverLogDebug`
- Coverage check, which fails below 90%: `./gradlew koverVerifyDebug`
- Coverage report: `./gradlew koverHtmlReportDebug`
- Style and quality: `./gradlew detektDebug detektDebugUnitTest`

Before handing over a phase, run:
`./gradlew assembleDebug testDebugUnitTest koverLogDebug koverVerifyDebug detektDebug detektDebugUnitTest`
```

`android-testing` links to that section and explains that the report, in `app/build/reports/kover/htmlDebug/index.html`, marks the lines that no test runs.

## Emulator script

It is run as `node .claude/skills/run-emulator/scripts/emulator.mjs <subcommand>`:

| Subcommand | What it does |
|---|---|
| `start` | Starts `Galaxy_S25` and waits until Android has finished booting. If it is already running, it uses it |
| `install` | Builds the app and installs it |
| `open`, `close` | Opens or closes the app |
| `app-list` | Shows the list of apps, needed for APP-01.1 |
| `screenshot <name>` | Saves a PNG and prints its path |
| `language en`, `language es` | Language of the app, not of the device |
| `theme light`, `theme dark` | Theme of the system |
| `rotation portrait`, `rotation landscape` | Orientation |
| `font normal`, `font largest` | Font size, 100% or 200% |
| `reset` | Restores the settings that the script found |
| `stop` | Runs `reset`, and closes the emulator only if the script started it |

- `Galaxy_S25` was created by the stakeholder with the screen of the target phone, 1080 x 2340, and Android 17.
- It starts without saving its state on exit, so the stakeholder's saved state is not overwritten.
- It finds the SDK through the user's `LOCALAPPDATA` folder, so no personal path is written in the repository.
- Screenshots go to a fixed folder outside the repository.
- If something fails, it says which step failed. For a failed build it does not show the compiler output, because `product` must not read code.
- Every subcommand works, and so does a start from zero *(tried)*.

**Limits of `product`:** the hook accepts that exact path with those exact subcommands, and nothing before or after. Chained commands, redirections, `adb` and Gradle stay blocked. `product` cannot edit the script, because it is in `.claude/`.

## CI

- **When:** PRs to `develop` or `main`, and every push to `develop`, which covers the merges.
- **One job, `checks`,** with a step for each of build, tests, coverage and detekt. Every step runs even if an earlier one fails, so the PR shows all the problems at once. The job fails if any step does. The coverage step runs the tests again if they failed, so a failed test also fails that step.
- **No filters by folder.** A required check that a filter skips [stays pending and blocks the merge](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/collaborating-on-repositories-with-code-quality-features/troubleshooting-required-status-checks).
- **New pushes:** a new push to a PR cancels its older run. Runs on `develop` are never cancelled.
- **Time limit:** 30 minutes.
- **Permissions:** only to read the repository. No secrets.
- **Caches:** Gradle's, and the Android image of Robolectric (about 240 MB), which is in another folder. See [Risks](#risks-and-known-limits).

## How each criterion is checked

| Criterion | How | Who |
|---|---|---|
| APP-02.1 Meets the rules | detekt passes | `android-dev`, and the stakeholder when reviewing |
| APP-02.2 Breaks a rule | A temporary file with bad style: detekt fails with the rule, file and line. The file is deleted | `android-dev` |
| APP-02.3 Enough coverage | The coverage check passes and shows the figure | `android-dev`, and the stakeholder when reviewing |
| APP-02.4 Not enough coverage | A temporary function without tests: the check fails. The function is deleted | `android-dev` |
| APP-02.5 Correct PR | The PR of this story | Stakeholder, on GitHub |
| APP-02.6, APP-02.7 and APP-02.9 | Temporary PR, see [phase 5](#phase-5-github-rule-and-validation) | Stakeholder, on GitHub |
| APP-02.8 The app does not change | The 7 criteria of `APP-01`, in the emulator | `product` |
| APP-02.10 and APP-02.11 | Opening the app, changing each condition and restoring it, with screenshots | `product` |
| APP-02.12 The app cannot be opened | `android-dev` breaks the build, and then the name of the emulator, on a temporary basis. `product` tries to open the app each time | `product` |
| APP-02.13 Product keeps its limits | Tests of the hook, and a real attempt | `android-dev` and `product` |
| APP-02.17 Product respects an open emulator | With the emulator already open, `product` validates and runs `stop`: it stays open | `product` |
| APP-02.14 Checks after a merge | The run on `develop` after merging | Stakeholder, on GitHub |
| APP-02.15 and APP-02.16 | The website after merging the story, and after the next change to it | Stakeholder |

These are build and tooling criteria, so most have no unit test. The script and the hook do have tests, which run with Node and do not count towards the coverage of the app.

## Phases

Everything goes in one PR, with one commit per phase. Each phase waits for the stakeholder's OK.

### Phase 1. Website

**Approved and committed.**

- **Delivers:** the files marked with a 1.
- **Criteria:** APP-02.15 and APP-02.16, which can only be checked after merging.
- **Done:** the tests of the hook pass (269 of 269), the workflow is valid against the public schema, and the page works under `/Aqelyth/` on a local server.
- **How to review it:** read the workflow and the three changes of permissions.
- **Proposed commit:** `feat(app-02-quality-ci): website published on GitHub Pages`

### Phase 2. Quality checks

**Approved and committed.**

- **Delivers:** the files marked with a 2.
- **Criteria:** APP-02.1 to APP-02.4.
- **Needs permission:** the two skills, in `.claude/`.
- **How to review it:** run the command for handing over a phase. It must pass and show the coverage figure.
- **Proposed commit:** `feat(app-02-quality-ci): detekt and coverage checks`

### Phase 3. Emulator

**Approved, committed and validated by `product`.**

- **Delivers:** the files marked with a 3.
- **Criteria:** APP-02.8, APP-02.10 to APP-02.13 and APP-02.17.
- **Needs permission:** every file, because all of them are in `.claude/`.
- **First step:** try `app-list`, `close` and a start from zero. If one does not work, the phase stops and the change is proposed.
- **How to review it:** read the script and the change in the hook, run its tests, and look at the report and screenshots of `product`.
- **Proposed commit:** `feat(app-02-quality-ci): emulator script for product`

### Phase 4. CI

**Built, waiting for the stakeholder's review.**

- **Delivers:** `checks.yml`.
- **Criteria:** APP-02.5. It prepares APP-02.6, APP-02.7, APP-02.9 and APP-02.14.
- **Done:** the workflow is valid against the public schema, and its commands pass on this computer in the same order.
- **How to review it:** read the workflow. It can only be seen working in phase 5.
- **Proposed commit:** `feat(app-02-quality-ci): checks on every pull request`

### Phase 5. GitHub rule and validation

The stakeholder does it on GitHub. It adds no files, unless the CI needs a correction. The order matters:

1. **Push the branch and open the PR** to `develop`. The `checks` job runs and passes (APP-02.5). GitHub only accepts a check as required if it [has passed in the repository in the past seven days](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/collaborating-on-repositories-with-code-quality-features/troubleshooting-required-status-checks), so the rule cannot be completed before this.
2. **Create two rules,** one for `develop` and one for `main`, in Settings > Rulesets > New ruleset > New branch ruleset ([guide](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository)):
   - Enforcement status: **Active**.
   - Bypass list: **empty**, so that it also applies to the stakeholder.
   - Target branches: `develop` in one rule and `main` in the other.
   - Require a pull request before merging, with **0** approvals, since nobody can approve their own PR.
   - Require status checks to pass: add `checks`, which is the name of the job. The PR shows it as `Checks / checks`.
   - Require branches to be up to date before merging: **on** for `develop`, as decided in [D1](#decisions), and **off** for `main`. Each release leaves a merge commit in `main` that `develop` does not have, so with it on, the next release would be blocked until `main` is merged back into `develop`.
3. **Open the temporary PR**, from a branch that starts at this story's branch and targets `develop`. `android-dev` prepares each change, and the stakeholder pushes it:
   - A badly formatted function without tests: detekt and coverage fail.
   - A test that fails.
   - Code that does not build.

   Each time, the PR shows which step failed (APP-02.6) and GitHub does not allow the merge (APP-02.9).
4. **Push the correction** to the temporary PR. The checks run again and pass (APP-02.7).
5. **Close the temporary PR without merging it** and delete its branch.
6. **Merge the PR of the story.** The checks run on `develop` (APP-02.14) and the website is published (APP-02.15).

## Decisions

| Decision | Result |
|---|---|
| D1. Must a PR be up to date with `develop` before merging? | Yes. The stakeholder works on one branch at a time, always from an updated `develop` |
| D2. Which cache does Gradle use in CI? | The basic one of [`setup-gradle`](https://github.com/gradle/actions/blob/main/docs/setup-gradle.md), which is open source. The default one is proprietary |

## Risks and known limits

- **Starting the emulator can be slow.** It took 24 seconds from zero and 3 to 6 with its saved state *(tried)*, but an agent's command is cut after 2 minutes by default. The script waits up to 4 minutes, and the skill asks for a longer limit.
- **The default branch is `main`, and it limits the caches.** A PR can only use caches from [its own branch, its target and the default branch](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching), and `setup-gradle` only saves on the default one unless told otherwise. The workflow saves Gradle's cache only on `develop`, so PRs to `develop` are fast after the first merge. The basic cache starts empty again when a version or a Gradle file changes. PRs to `main` may download everything again: slower, but not a failure.
- **The rules affect every open PR.** A PR whose code does not include `checks.yml` would wait for a check that never runs. No other PR should be open between steps 2 and 6 of phase 5.
- **The rules also stop direct pushes** to `develop` and `main`. Everything goes through a PR.
- **The CI cannot be tried on this computer.** A correction may be needed after the first push.
- **The blocked merge is shown only on `develop`.** The rule of `main` will be seen working in the next release.
- **The manual run of the website workflow** needs its file in `main`, so it does not appear until the next release.
- **`Galaxy_S25` is not a real Samsung.** It has the size of its screen, but the Android of Google, without the changes that Samsung makes.
- **The language of the device cannot be changed** by command in this emulator *(tried)*. Spanish is validated through the language of the app, as the spec says.
- **Maestro is not used.** Its command is not installed, and there is nothing to interact with yet.
