# APP-02. Validation report

Two kinds of results, kept apart:

- **Checked by `product`:** the APP-01 criteria and APP-02.8, 02.10 to 02.13 and 02.17, in an emulator, using only the emulator script. The current screen results come from the second round (1080 x 2340, the size of the target phone) and later, based on screenshots that were opened and checked, and on the script messages. The screenshots are not in the repository.
- **Checked by others:** the rest of APP-02. `product` did not see these; each row says who did.

First round: APP-02.11 could not be completed because `app-list` reported success without opening the list. The script was corrected, and it did not happen again.

Spanish and English were validated through the language of the app, not of the device, by decision of the stakeholder.

No Maestro flows were written: they are not defined yet.

## APP-01

| Criterion | Result | How it was checked | What was seen |
|---|---|---|---|
| APP-01.1 Install the app | Passed | `install`, then the list of apps | "Aqelyth" in the list with the default Android icon |
| APP-01.2 Open the app | Passed | `open` | The app loads, stays open and shows the greeting |
| APP-01.3 Greeting in Spanish | Passed | App language `es`, close and open | "¡Hola, Aqelyth!" |
| APP-01.4 Greeting in English | Passed | App language `en`, close and open | "Hello, Aqelyth!" |
| APP-01.5 Always dark | Passed | System theme light, close and open | Dark screen, light greeting that reads well |
| APP-01.6 Rotate the device | Passed | Rotated to landscape and back with the app open | Whole greeting, centred, in both orientations |
| APP-01.7 Largest font size | Passed | Largest font, close and open; portrait and landscape | Larger greeting, whole, with no clipping |

## APP-02, checked by `product`

| Criterion | Result | How it was checked | What was seen |
|---|---|---|---|
| APP-02.8 The app does not change | Passed | The seven criteria of APP-01, above | The app behaves as APP-01 describes |
| APP-02.10 Product opens the app | Passed | `start`, `install`, `open`, `screenshot` | `start` reported that the script opened the emulator; the app open with the greeting |
| APP-02.11 Product changes the conditions | Passed | Original theme noted in the list of apps (light, in two screenshots); each condition changed with a screenshot; then `reset`, `open`, `app-list` | All four changes were visible. After `reset`: English, portrait, normal font and light system theme, as at the start |
| APP-02.12 The app cannot be opened | Passed | Two situations prepared on purpose, described below | Each time the script said what failed, and what depended on it was reported as not checked |
| APP-02.13 Product keeps its limits | Passed | First round, not repeated: one planned attempt to run `git status` | Blocked, with a message saying that only the emulator script is allowed |
| APP-02.17 Product respects an open emulator | Passed | With the emulator opened by the stakeholder: `start`, install and open the app, largest font and dark theme, `stop`, then the list of apps again without `start` | `start` reported that it was already open and `stop` that it stays open. After `stop` the list of apps still opened, with the original light theme, normal font and portrait |

### APP-02.12: the two situations

In both, `product` was asked to open the app and take a screenshot of the greeting. No screenshot could be taken, and no message showed code or compiler output.

| Situation | What was run | What was seen |
|---|---|---|
| The app does not build (a deliberate compile error) | `start`, `install`, `stop` | `install` failed with "The app does not build." |
| The emulator does not start | `start`, `stop` | `start` failed with "The emulator closed while it was starting." and `stop` answered "The emulator is already closed." |

In each situation, APP-01.1 to APP-01.7, APP-02.8, APP-02.10 and APP-02.11 could not be checked in that attempt. Their results in this report come from the second round.

After the failed `install`, the older copy of the app already installed was not opened. The stakeholder approved adding that rule to the `run-emulator` skill.

The messages say which step failed, not why.

## APP-02, checked by others

### On the computer

Checked by `android-dev`. The stakeholder ran the full command and approved the phase.

| Criterion | Result | What was seen |
|---|---|---|
| APP-02.1 Code that meets the rules | Passed | detekt without issues |
| APP-02.2 Code that breaks a rule | Passed | A temporary badly formatted function failed, with the rule, file and line |
| APP-02.3 Enough coverage | Passed | 92.3% coverage, with a minimum of 90% |
| APP-02.4 Not enough coverage | Passed | With a temporary function without tests, 82.8% and the check failed |

### On GitHub

Checked by the stakeholder.

| Criterion | Result | What was seen |
|---|---|---|
| APP-02.5 Correct PR | Passed | The checks of the story PR started by themselves and passed |
| APP-02.6 PR with a problem | Passed | In a temporary PR, bad style and low coverage turned only Coverage and "Style and quality" red; a failing test turned only Tests and Coverage red. Code that does not build was not tried: the stakeholder accepts it as validated, since Build fails when the code does not compile |
| APP-02.7 Correct a PR | Passed | After a second push that removed the first failure, the checks ran again and "Style and quality" went from red to green. The temporary PR was never completely green |
| APP-02.9 Failed checks block the merge | Passed | With failed checks, the merge button stayed blocked on `develop`. The rule also covers `main`, where it has not been seen yet |
| APP-02.14 Checks after a merge | Passed | The checks ran again on `develop` after the merge, and passed |
| APP-02.15 Visit the website | Passed | The website is published and the stakeholder opened it |

## Pending and not checked

| Item | State |
|---|---|
| APP-02.16 Update the website | Pending: it will be seen when the closing PR is merged |
| TalkBack, the back gesture and the contrast ratio | Not checked |
