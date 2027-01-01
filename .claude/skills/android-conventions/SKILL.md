---
name: android-conventions
description: Stack, module structure, architecture, MVI and code style for Aqelyth. Use when planning, writing or reviewing Android code or Gradle configuration.
---

# Android conventions

## Stack

- Kotlin, Jetpack Compose, Coroutines and Flow, Hilt, Room, Navigation 3.
- Gradle with a version catalog: declare every dependency and version in `gradle/libs.versions.toml`.
- Gradle convention plugins in `build-logic/`: put build configuration shared by several modules there, never copied between modules.
- Retrofit, only when a feature needs to consume an API.
- `minSdk` is 37 (Android 17). Do not add compatibility code for older versions.
- There is no custom backend. Do not introduce one.
- Ask before adding any library that the project skills do not name.

## Modules

Follow SOLID and Clean Architecture through these rules.

- Each feature is three Gradle modules:
  - `feature/<name>/ui`: screens and ViewModels. Depends on `domain`, never on `data`.
  - `feature/<name>/domain`: models, use cases and repository interfaces. Pure Kotlin, with no Android dependencies.
  - `feature/<name>/data`: repository implementations, data sources and database. Depends on `domain`.
- Shared code lives in `core`:
  - `core/common`: errors and results. Pure Kotlin, with no Android dependencies.
  - `core/ui`: shared Compose utilities that draw nothing, such as `ObserveEvents`. Visual components go in `core/designsystem`.
  - `core/designsystem`: theme, tokens and shared components.
  - `core/insights`: contract for sharing data between features. Create it only when a feature first needs it.
- A feature never depends on another feature.
- Each feature owns its database. No other module reads it.
- A feature shares data only by publishing it through the `core/insights` contract.

## Data flow

- The dependency chain is always ViewModel > UseCase > Repository > DataSource > Room or API. Never skip a step.
- Every operation has a use case, even if it only forwards the call to a repository.
- Each data type has its own repository and its own data source, both behind an interface.
- Repository interfaces live in `domain`; their implementations live in `data`.

## Presentation

- Every screen follows MVI. Do not add an MVI library.
- The UI only sends actions through `onAction`; it never changes state directly.
- Each screen has a single immutable state.
- State changes only in the ViewModel, with `_state.update` and in response to an action.
- The `compose-screen` skill defines the files of a screen and what each one does.

## Code style

- Import the members of sealed types, enums and objects, and use their short name: `LoadScreen`, not `TrackersAction.LoadScreen`. If two names clash in a file, qualify only those.
- Do not write comments, KDoc included. Clean code is understood by reading it: improve the names or the structure instead.
- The only exceptions are a rare edge case, logic that is unavoidably convoluted, or a problem that took several attempts to solve. There, explain the reason in detail.
- The GIVEN, WHEN and THEN markers in tests are required and do not count as comments.
- detekt, with its ktlint rules plugin, is the only style and quality tool. It must report no issues.
- Fix the cause of a finding. Do not suppress it or relax the configuration without the stakeholder's approval.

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
