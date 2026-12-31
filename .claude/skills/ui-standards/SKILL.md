---
name: ui-standards
description: Design System, accessibility and text standards for Aqelyth. Use when proposing, building or validating any screen or component.
---

# UI standards

These standards apply to every design, implementation and validation.

## Design System

- The Design System, in `core/designsystem`, is the only source of colors, typography and dimensions. Never use a value that it does not define.
- `docs/designsystem/` records the approved decisions about fonts, sizes, colors and the rest of the Design System. `core/designsystem` implements them. If they differ, report it.
- If a design needs a new value or shared component, propose it as a change to the Design System.
- A component belongs to its feature until a second feature needs it; then it moves to the Design System.
- Every UI component and screen has a preview (`@Preview` in Compose), so it can be seen without running the app.

## Orientation

- Every screen is designed, built, tested and validated in portrait and landscape. Never lock the orientation.
- In landscape, all content and actions stay reachable, and rotating keeps what the user was doing.
- The target phone is a Samsung Galaxy S25. Foldables and tablets do not need their own designs.

## Accessibility

- Text and meaningful graphics meet WCAG AA contrast: 4.5:1 for normal text, 3:1 for large text and graphics.
- Touch targets are at least 48 x 48 dp.
- TalkBack, the Android screen reader, can read every interactive and informative element. It skips decorative ones.
- Layouts stay usable with the system font size at its maximum: no clipped or overlapping text.
- Color is never the only way to convey information.

## Text

- All user-facing text exists in English and Spanish, and both versions are added in the same change.
- This includes the descriptions that only TalkBack reads.
- Text lives in Android string resources. Never hardcode it.
