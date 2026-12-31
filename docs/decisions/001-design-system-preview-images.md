# 001. Design System preview images

- **Status:** accepted
- **Date:** 2026-12-31

## Context

`product` checks that the Design System matches the approved design, but it must not read code. A Compose `@Preview` is code and does not leave an image in the repository.

## Decision

Render the previews of `core/designsystem` to PNG with Roborazzi. `product` opens only those images.

- It is set up in `DS-02`, the first Design System story with code, not before.
- It applies only to `core/designsystem`. The previews of screens and of components that belong to a feature are not rendered.

## To confirm in the technical plan

- That Roborazzi and Robolectric support the project's `minSdk`.
- Where the images are stored and whether they are committed.
