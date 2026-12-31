# WEB-01. First version of the project website

- **Status:** approved
- **Branch:** `feat/web-01-first-version`

## Goal

Show what Aqelyth is and how the project is going. It works as a simple, read-only Jira and as a development diary: what is done and when, what is in progress and what comes next.

It closes the first block, the AI harness. When it is merged into `develop`, the four stories of the block go to `main` together.

## Who it is for

- Someone from outside who arrives from GitHub or from the stakeholder's portfolio and knows nothing about the project.
- The stakeholder, to see the state of the project at a glance.

## Scope

A website in `site/`, in English, with three tabs:

| Tab | Content |
|---|---|
| **Overview** | A dashboard with the number of stories done, in progress and pending, the progress of each block, the latest closed stories, what comes next, what the app is and how it is built |
| **Stories** | A table with the blocks as epics that open and close. Each epic sums up its stories, and each story shows its description, status, closing date and where it is merged |
| **Backlog** | The blocks that have no stories yet, in a simple list like the Jira backlog, grouped by version |

- **Look:** sober and simple, a dashboard with the style of GitHub and Jira. It does not use the style of the app. The stakeholder chose it among four mockups.
- **Themes:** light and dark, following the setting of the visitor's device.
- **Technology:** plain HTML and CSS, without JavaScript, external libraries, external fonts or trackers.
- **Source of the data:** `docs/roadmap.md`. The website never shows a story, status or date that is not there. The roadmap gets new columns with the closing date of each story and whether it is in `main`.
- **Updates:** `po` updates the roadmap and the website by hand, little by little. They may be slightly behind the repository, for example until the next story starts.

Out of scope:

- Publishing the website, and linking it from the README and the portfolio. It waits until the repository is public.
- A button to change the theme, filters, search or moving stories.
- A page for each story.

## Rules for the content

- A story is pending, in progress or done. It is done when it is merged into `develop`, and that day is its closing date.
- Each story has two dots, one for `develop` and one for `main`: green when it is there and red when it is not. A story that is not in `develop` yet shows both dots in grey, because it is not late. Each dot has a text that says the same.
- Each epic has two rings, one for `develop` and one for `main`, that add up the dots of its stories with the same colors. With three of four stories in `develop` and none in `main`, the first ring is three quarters green and one quarter grey, and the second is three quarters red and one quarter grey. Each ring has its count, such as "develop 3/4". They are visible whether the epic is open or closed.
- The progress counts only stories that have a code. The page says that some blocks have no stories yet, so that the figure is not read as the progress of the whole version.
- Blocks without stories show only their name, version and one sentence.
- The food and bathroom block appears as "Food".
- There is no personal data, and no links that need access to the private repository.

## Acceptance criteria

```
WEB-01.1 Understand the project
  GIVEN I know nothing about Aqelyth
  WHEN I open the website
  THEN I read what the app is and who it is for
```

```
WEB-01.2 See the progress at a glance
  GIVEN I am on the website
  WHEN I look at the progress
  THEN I see how many stories are done, in progress and pending
  AND I see that some blocks have no stories yet
```

```
WEB-01.3 See every story
  GIVEN I am on the website
  WHEN I go through the stories
  THEN I see the code, description and status of each one, grouped by block
```

```
WEB-01.4 See what was done and when
  GIVEN a story is done
  WHEN I see it in the list
  THEN I read what was done and its closing date
```

```
WEB-01.5 Story without a closing date
  GIVEN a story is pending or in progress
  WHEN I see it in the list
  THEN it is clear that it has no closing date yet
```

```
WEB-01.6 See where a story is
  GIVEN a story is merged into develop but not into main
  WHEN I see it in the list
  THEN the develop dot is green and the main dot is red
```

```
WEB-01.7 Story that is not merged yet
  GIVEN a story is pending or in progress
  WHEN I see it in the list
  THEN both dots are grey
```

```
WEB-01.8 Know how the project is built
  GIVEN I am on the website
  WHEN I read how it is built
  THEN I know what each AI agent does
  AND I know that a person makes the decisions and reviews the work
```

```
WEB-01.9 See what comes later
  GIVEN I am on the website
  WHEN I open Backlog
  THEN I see the blocks without stories, grouped and ordered by version
  AND the ones of version 1.0 come first
```

```
WEB-01.10 Match the roadmap
  GIVEN the roadmap and the website
  WHEN I compare them
  THEN the stories, statuses, dates and versions are the same
```

```
WEB-01.11 Light and dark theme
  GIVEN my device uses the light or the dark theme
  WHEN I open the website
  THEN it uses the same theme
  AND every text can be read well
```

```
WEB-01.12 Use it on a phone
  GIVEN I open the website on a phone
  WHEN I go through the three tabs
  THEN I can read everything without moving the page sideways
```

```
WEB-01.13 Tell statuses apart without color
  GIVEN I cannot tell colors apart
  WHEN I look at a status, a dot or a ring
  THEN I know what it means by its text
```

```
WEB-01.14 Move between tabs
  GIVEN I am on any tab
  WHEN I choose another one
  THEN it opens
  AND I can tell which tab is open
```

```
WEB-01.15 Open and close an epic
  GIVEN I am on Stories
  WHEN I choose an epic
  THEN its stories are shown or hidden
```

```
WEB-01.16 See how much of an epic is merged
  GIVEN an epic with three of its four stories in develop and none in main
  WHEN I look at its row, open or closed
  THEN its develop ring is three quarters green and says 3/4
  AND its main ring has no green and says 0/4
```

## Process

- There is no design phase, because the look is already decided and it is not part of the app.
- `product` does not validate this story, by decision of the stakeholder, who checks the criteria in the browser.
