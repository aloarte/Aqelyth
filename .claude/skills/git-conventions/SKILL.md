---
name: git-conventions
description: Branch, commit, pull request and release conventions for Aqelyth. Use when naming a branch or story, or when preparing the text of a commit, PR or release.
---

# Git conventions

Prepare the branch name, commit message and PR text for the stakeholder, who runs every Git operation that changes the repository.

## Stories and branches

- One story = one branch = one PR.
- Branches start from `develop` and follow `type/code-number-description`, for example `feat/ds-01-atoms`.
  - `ds-01` is the story: its code and number, as listed in `docs/roadmap.md`.
  - `atoms` is a short description of what the story defines.
  - The names in these examples only show the format. Take the real number and content from the roadmap.
- Types: `feat`, `fix`, `refactor`, `docs`, `chore`.
- Codes:
  - `ai`: AI harness
  - `app`: app scaffold
  - `ds`: Design System
  - `home`: Home
  - `set`: Settings
  - `trk`: Trackers
  - `web`: project website
- Acceptance criteria are numbered within their story: `DS-01.3` is the third criterion of `DS-01`.

## Commits

- Messages follow `type(code-number-description): summary`, for example `feat(ai-01-harness): agents definition and initial skills`.
- The part in brackets matches the branch name.

## Pull requests

- PRs target `develop`.
- Titles use the same format as commits, for example `feat(ds-01-atoms): buttons, text and icons`.
- The description links the spec and lists the acceptance criteria that the PR covers.

## Releases

- A release goes from `develop` to `main` through a PR and is tagged.
- Not every merge into `main` is a release.
