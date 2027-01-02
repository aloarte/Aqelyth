# DS-02. Design System on the website: technical plan

- **Status:** approved
- **Spec:** [spec.md](spec.md)
- **Branch:** `docs/ds-02-documentation`

Where it says *tried*, it was run on 2027-01-02 on a copy outside the repository, with a prototype of the tab in Chrome 159 on Windows. The phone was emulated at 360 x 780, with touch.

## Approach

- **Publication:** the workflow copies the mockups into its own copy of `site/` and publishes the result. Nothing is duplicated in the repository.
- **Tab:** a fourth radio button, and `v8.html` in an `iframe`.
- **Process page:** `mockups/index.html`, in the folder of `DS-01`, is rewritten as the story of the design. The eight versions already link to it, so they do not change.

There is no Android code, and no module is affected.

## Files

| File | Change | Who | Phase |
|---|---|---|---|
| `.github/workflows/pages.yml` | Copies the mockups, checks the links and watches the mockups folder | `android-dev` | 1 |
| `docs/features/design-system/ds-01-brand-document/mockups/index.html` | Rewritten as the process page | `product` | 2 |
| `site/index.html`, `site/style.css` | The "Design System" tab and its styles | `po` | 3 |

## Published paths

The website is at `https://aloarte.github.io/Aqelyth/`. Links must be relative and end in the file name, so that they also work in the [preview](#preview-before-merging).

| Page | From `site/index.html` | From the process page |
|---|---|---|
| Website | - | `../../index.html` |
| Process | `design-system/mockups/index.html` | - |
| `v1` | - | `v1-graphite.html` |
| `v2` | - | `v2-teal.html` |
| `v3` | - | `v3-amber-log.html` |
| `v4` | - | `v4-slate.html` |
| `v5` | - | `v5-tide.html` |
| `v6` | - | `v6-iris.html` |
| `v7` | - | `v7.html` |
| `v8` | `design-system/mockups/v8.html` | `v8.html` |

### Link back to the website

```html
<a href="../../index.html" target="_top">Back to the website</a>
```

- **Inside the tab:** the "Mockup index" link of `v8` opens the process page in the frame. `target="_top"` makes this link leave the frame, so the website is not shown inside itself.
- **From the repository:** the process page opens and its versions work, but this link does not, because the website is not at that path. It works in the preview and on the published website.
- A full address, `https://...`, was discarded: the preview would jump to the published website, and the link check would skip it.

## Workflow

Two steps are added before *Set up Pages*:

```yaml
      - name: Copy the mockups into the site
        run: |
          mkdir -p site/design-system
          cp -r docs/features/design-system/ds-01-brand-document/mockups site/design-system/

      - name: Check that every local link has its file
        shell: bash
        run: |
          find site -name '*.html' | while read -r page; do
            grep -oE '(href|src)="[^"#:]+"' "$page" | cut -d '"' -f 2 | while read -r link; do
              test -e "$(dirname "$page")/$link" || { echo "$page: $link does not exist"; exit 1; }
            done
          done
```

- **If something is missing, nothing is published** and the previous website stays. The first step fails without the folder. The second fails if a page links to a file that is not there, including the styles and scripts of the mockups. Both pass with the current files, and fail without the folder, `v8.html`, `v8.js`, `v3-amber-log.html` or `round2.css`. The link back to the website passes too *(tried)*.
- **Limits of the check:** it runs after the merge, and it skips external links and links with an anchor.

One path is added to the filter, `docs/features/design-system/ds-01-brand-document/mockups/**`:

| Change merged into `develop` | Website |
|---|---|
| Only the mockups | It is published (DS-02.8) |
| Other files in `docs/`, such as a spec or the roadmap | It is not published |
| Both | It is published |

If the folder is moved or renamed, the workflow runs, fails and shows the old path.

## The brand document in the tab

The `iframe` works for DS-02.1 and DS-02.6:

| Point | Result *(tried)* |
|---|---|
| Hidden tab | With `loading="lazy"`, `v8` is not requested until the tab is opened |
| Animation of Pets | It starts when that screen becomes visible inside the frame, not before |
| Internal links of `v8` | They move the document inside the frame, and the page may also move a little. Each one adds a step to the Back button |
| Scrolling on a phone | The frame scrolls first. At its end, the page continues |
| Width on a phone | The text fits. The example screens, 360 wide, and the landscape ones, 780, need sideways scrolling, as on the document's own page |
| Height | It must be fixed: the document is between 21,000 and 25,000 px tall on a computer, depending on the width, and about 42,000 on a phone |

What `po` needs for the tab:

```html
<iframe class="document" src="design-system/mockups/v8.html" title="Brand document" loading="lazy"></iframe>
```

```css
.document {
  display: block;
  width: 100%;
  height: 80vh;
  border: 1px solid var(--border);
}
```

- `80vh` leaves part of the page visible on a phone, so the visitor can also scroll outside the frame.
- On a phone, the four tabs take two lines with the current padding. They work, but `po` may prefer less padding there.

## Preview before merging

In PowerShell, from the root of the repository:

```powershell
$preview = "$env:TEMP\aqelyth-site"
Remove-Item $preview -Recurse -Force -ErrorAction SilentlyContinue
Copy-Item site $preview -Recurse
New-Item $preview\design-system -ItemType Directory -Force | Out-Null
Copy-Item docs\features\design-system\ds-01-brand-document\mockups $preview\design-system -Recurse
Start-Process $preview\index.html
```

It opens the complete website in the browser, without a server. The copy is in the temporary folder of Windows, and repeating the commands replaces it. To see it as on a phone, press F12 in Chrome and use the device toolbar.

The copy works in PowerShell, and the tab and the eight versions load from files *(tried)*.

## How each criterion is checked

`android-dev` checks the workflow, and `product` validates the criteria. The stakeholder can repeat everything in the preview.

| Criterion | Before the merge, in the preview | After the merge, on the website |
|---|---|---|
| DS-02.1 Document in the tab | Whole document, compared with `v8.html` | Quick look |
| DS-02.2 Own page | Link | Quick look |
| DS-02.3 Process | The five steps, in order, and their decisions against the records of `DS-01` | Quick look |
| DS-02.4 Versions | The eight links | The eight links |
| DS-02.5 Go back | Link, on its own page and inside the tab | Quick look |
| DS-02.6 Phone | Device toolbar of Chrome | A real phone |
| DS-02.7 Rest of the website | The three tabs | Quick look |
| DS-02.8 Update the mockups | Only reading the filter | With the next real change to the mockups, see [D3](#decisions) |

## Decisions

Taken by the stakeholder on 2027-01-02.

| Decision | Result | Discarded |
|---|---|---|
| D1. How the tab shows the document | Frame with a fixed height | A frame as tall as the document, which only Chrome and Edge support, and only a link, which does not meet DS-02.1 |
| D2. The index of the mockups | It becomes the process page, the only one | A separate page in `site/`, which would repeat the list of versions |
| D3. When DS-02.8 is closed | It does not block the story. It is confirmed with the next real change to the mockups, because merging this story publishes the website even if the new filter is wrong | A PR only to try it |

## Phases

Everything goes in one PR, with one commit per phase. Each phase waits for the stakeholder's OK.

### Phase 1. Publication

- **Who:** `android-dev`.
- **Delivers:** `pages.yml`.
- **Criteria:** prepares DS-02.1, DS-02.2, DS-02.4 and DS-02.8.
- **Check:** both steps run on a copy, with all the files, with some missing and with the link back to the website.
- **How to review it:** read the two steps and the new path.
- **Proposed commit:** `docs(ds-02-documentation): mockups published with the website`

### Phase 2. Process page

- **Who:** `product`.
- **Delivers:** `mockups/index.html`.
- **Criteria:** DS-02.4 and DS-02.5, and the content of DS-02.3.
- **How to review it:** in the preview, open `design-system\mockups\index.html`.
- **Proposed commit:** `docs(ds-02-documentation): process page`

### Phase 3. Design System tab

- **Who:** `po`. Then `product` validates the whole story in the preview.
- **Delivers:** the tab in `site/index.html` and its styles.
- **Criteria:** DS-02.1, DS-02.2, DS-02.6 and DS-02.7, and the link of DS-02.3.
- **How to review it:** in the preview, on a computer and with the device toolbar.
- **Proposed commit:** `docs(ds-02-documentation): design system tab`

### Phase 4. Check after the merge

- **Who:** the stakeholder, with no commit.
- **Check:** the run of *Publish website* is green, and the right column of the [table of criteria](#how-each-criterion-is-checked).
