# DS-02. Validation report

The product under validation is the website before the merge: the "Design System" tab, the process page ([mockups/index.html](../ds-01-brand-document/mockups/index.html)) and the change to its publication. There is no Android app in this story.

**Result: of the 9 criteria, 4 are passed, 4 are passed with notes and 1 is pending (DS-02.8), which does not block the story. None failed.**

`product` did not run or render anything, and did not read `site/` or `.github/`. The evidence comes from these sources, named in "How it was checked":

- **Stakeholder:** used the preview of [plan.md](plan.md), a local copy of the complete website. They said that the process page looks great and approved it. For the tab they were given five things to check: the tab with its introduction, two links and the document in a frame with its own scroll; the link to the process and the way back; the document on its own page; Overview, Stories and Backlog as before; and the phone, with the device toolbar of Chrome. They answered that they had tried everything and that all is well, with no detail for each point.
- **android-dev:** before the tab existed, tried the workflow steps on copies outside the repository, and a prototype of the tab in headless Chrome.
- **po:** read the code of the website.
- **product:** read `spec.md`, `plan.md`, the process page and the `DS-01` documents.

## Results

| Criterion | Result | How it was checked | What was found |
|---|---|---|---|
| DS-02.1 See the brand document | Passed | Stakeholder in the preview. po by reading the code. android-dev with the prototype | The tab's frame loads the same `v8.html`, lazily and with a title, so it is the approved file. The stakeholder reported the tab as correct |
| DS-02.2 Open the document on its own page | Passed | Stakeholder in the preview. po by reading the code | The tab links to `design-system/mockups/v8.html` |
| DS-02.3 Understand the process | Passed, with notes | product compared the page with the spec and the `DS-01` documents. Stakeholder approved the page. po read the link from the tab | Five steps in order; `v1` to `v3` and `v4` to `v6` are each in a row of three, one column under 720 px. The link from the tab points to the page. Step 2 says what the round was for but has no decision or reason of its own: they are in step 3. See "Mismatches" |
| DS-02.4 Open a version | Passed, with notes | product read the links and listed the files. android-dev loaded the versions with the prototype | The page links to the eight files, and all exist. They loaded without errors. The versions were not changed. The stakeholder had the eight links in their list but did not mention opening each one |
| DS-02.5 Go back to the website | Passed | Stakeholder in the preview. product read the link | `../../index.html` with `target="_top"`. The stakeholder tried the way to the process and back. They did not say whether they also tried it from the page inside the frame |
| DS-02.6 Use it on a phone | Passed, with notes | Stakeholder with the device toolbar of Chrome. android-dev emulated 360 x 780 with the prototype | Only emulated: no real phone was used. In the prototype, the example screens of the document needed sideways scrolling, as on its own page |
| DS-02.7 Keep the rest of the website | Passed | Stakeholder in the preview. po by reading the code | Overview, Stories and Backlog as before. The pages of the website have no JavaScript or external fonts |
| DS-02.8 Update the mockups | Pending | - | Confirmed with the next real change to the mockups, by decision of the stakeholder. It does not block the story |
| DS-02.9 Never publish broken links | Passed, with notes | android-dev ran the workflow steps on copies | They pass with the current files, and fail without the folder or without any of seven linked files. Not every linked file was removed. This was before the process page linked the website's style sheet and before the tab existed. That the previous website stays was not observed |

## DS-02.3: content of the process page

| Requirement of the spec | Found |
|---|---|
| Short introduction and five steps | Yes |
| Step 1: three boxes and the decision (structure of `v3`, daily report, dock, one day axis) | Yes. The page says "bottom bar" for the dock |
| Step 2: three boxes built on that structure | Yes |
| Step 3: colors of `v4`, components of `v5`, tabs and lit line of `v6` | Yes |
| Step 4: data palette, limit states, dock, tabs, time picker and accessibility symbols, each with reason and what was not chosen | All present. The tabs have no "not chosen": none is recorded |
| Step 5: fonts with their reason, animated text, font of the notes, link to `v8` | Yes |
| Each box: name, what made it different, sample of colors and link | Yes |
| Same style sheet as the website, no JavaScript, no external fonts | Yes: it links `../../style.css`, and has no script or external link |

**Reasons.** No reason on the page contradicts the `DS-01` documents, and none was found without support in them. Three rest on a requirement or a comparison rather than on a stated reason of the decision:

- Limit states, "the shape tells the three apart": from DS-01.6.
- Mood colors, "each mood gets a hue with its own name": the advantage recorded for the chosen palette.
- Accessibility symbols, "color is not the only clue": the rule about color in the `DS-01` spec.

## Mismatches

None of these fails a criterion.

| Subject | Detail |
|---|---|
| "Each step says what was chosen and why" (DS-02.3) | Step 2 has no choice of its own. The "Content of the process" of the spec does not ask for one |
| "Each with its reason and what was not chosen" (step 4) | Nothing not chosen is recorded for the tabs |
| Parts of the mix without a reason | The lit line of `v6` and the continuous line of the top bar of `v5`: none is recorded |
| Fonts | The page says the dotted zero "could not be removed". `DS-01` records that one setting, `ss04`, did not remove it |
| Step 1 | "All showing the same kind of content: a home screen, habit trackers and a mood calendar" is a description that the `DS-01` documents do not state |
| Versions `v4` to `v6` | Their own introductions still say "Tentative, nothing is approved". Changing the versions is out of scope |
| Link back from the versions | It is still labelled "Index" or "Mockup index" and now opens the process page |
| `plan.md` | It does not mention that the process page uses the website's style sheet, so that it has no styles when opened from the repository. The spec does |

## After the merge

These can only be seen then:

| Item | Criteria |
|---|---|
| The run of *Publish website* on GitHub is green | DS-02.9 |
| The published website: tab, document on its own page, process page with its styles, way back | DS-02.1, 02.2, 02.3, 02.5, 02.7 |
| The eight links of the published process page, one by one | DS-02.4 |
| A real phone | DS-02.6 |
| The next real change to the mockups publishes by itself | DS-02.8 |

## Not checked

| Item | State |
|---|---|
| Anything running, by `product` | Not checked |
| Contrast of the website's colors on the screen | Only calculated from the values given by `po` |
| TalkBack, keyboard focus and largest font on the new pages | Not checked |
| Light and dark mode, each on its own | Not reported |
