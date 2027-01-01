# 002. detekt alpha version

- **Status:** accepted
- **Date:** 2027-01-01

## Context

The project prefers stable versions. The only stable version of detekt, 1.23.8, was tested up to Kotlin 2.0.21, Gradle 8.12.1 and AGP 8.8.1, far from the versions chosen in `APP-01`. This is the open decision D2 of its [technical plan](../features/app-scaffold/app-01-scaffold/plan.md).

## Decision

Use detekt 2.0.0-alpha.8, with its ktlint rules plugin `detekt-rules-ktlint-wrapper`, and keep the version fixed.

It is an exception to the preference for stable versions, for this tool only. detekt is a build tool and is not included in the app.

## Alternatives

- **1.23.8:** out of its tested range, with a high chance of not working.
- **No detekt until 2.0 is stable:** the rule of zero issues would not be met.

## Consequences

Rules and configuration may change between versions, so an update may need corrections.
