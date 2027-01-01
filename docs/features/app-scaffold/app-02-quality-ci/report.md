# APP-02. Validation report

Current result: second round, in an emulator with the screen size of the target phone (1080 x 2340), by `product`, using only the emulator script. Every result comes from screenshots that were opened and checked. The screenshots are not in the repository.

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

## APP-02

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

## Not checked

| Criterion | Reason |
|---|---|
| APP-02.1 to APP-02.4 | Checked by `android-dev` and the stakeholder |
| APP-02.5, 02.6, 02.7, 02.9, 02.14, 02.15, 02.16 | Checked on GitHub |
TalkBack, the back gesture and the contrast ratio were not checked either.
