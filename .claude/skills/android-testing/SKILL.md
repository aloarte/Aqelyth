---
name: android-testing
description: Testing and coverage rules for Aqelyth. Use when planning, writing, changing or reviewing unit, database or Compose UI tests.
---

# Android testing

## Rules

- Every acceptance criterion has at least one test. There is no maximum: add as many as its different paths need.
- Use MockK for test doubles.
- Test DAOs against an in-memory Room database, never with mocks.
- Run Compose UI tests with Robolectric, so that they count towards coverage.
- Never delete, skip or weaken a test to make the build pass.

## Test structure

- The name of every test says what it checks as GIVEN, WHEN and THEN.
- The body marks the same three parts with comments.

```kotlin
@Test
fun `GIVEN a pending tracker WHEN it is toggled THEN it is done`() {
    // GIVEN
    val tracker = Tracker(name = "Reading", isDone = false)

    // WHEN
    val result = tracker.toggle()

    // THEN
    assertTrue(result.isDone)
}
```

## Test data and utilities

- Test data lives in the feature it belongs to.
- Propose a `core/testing` module only when two features repeat the same test utility. It never holds test data.

## Coverage

- Minimum coverage is 90%, measured with Kover and including Compose UI tests.
- Exclude only generated code, `@Preview` functions and Hilt configuration.
- Exclude the preview function itself, never its whole file or the composable it shows.
- The commands are in the *Commands* section of `android-conventions`.
- To find what is not covered, open the coverage report, `build/reports/kover/htmlDebug/index.html` inside the module. It marks the lines that no test runs.

## Preview images

- Render the previews of `core/designsystem` to PNG with Roborazzi, so that `product` can compare them with the design.
- Set it up in the first Design System story, not before.
- Use it only in `core/designsystem`. Never render the previews of screens or of components that belong to a feature.

## Before handing over a phase

- All tests pass.
- Coverage meets the minimum.
