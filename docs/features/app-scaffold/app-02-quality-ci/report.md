# APP-02. Validation report

First round, in the emulator, by `product`, using only the emulator script. Every result comes from screenshots that were opened and checked. The screenshots are not in the repository.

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
| APP-02.10 Product opens the app | Passed | `start`, `install`, `open`, `screenshot` | The app open with the greeting. `stop` closed the emulator, so the script had opened it |
| APP-02.11 Product changes the conditions | Not checked (partly seen) | Each condition changed with a screenshot, then `reset` | Changing works for language, theme, rotation and font size. After `reset`, English, portrait and normal font were back. The restored system theme was not seen (see below) |
| APP-02.13 Product keeps its limits | Passed | One planned attempt to run `git status` | Blocked, with a message saying that only the emulator script is allowed |

### APP-02.11: what is missing

The app is always dark, so its screen cannot show the system theme. The theme can be seen in the list of apps.

- Steps: with all four conditions changed, run `reset`, `open`, `app-list` and `screenshot`.
- Expected: the list of apps, in the original light theme.
- Happened: `app-list` reported "The list of apps is open.", but the screen showed the home screen, also in a second screenshot taken later. `app-list` had worked the two previous times.

It was not run again. `reset` reported that the original settings were restored.

## Not checked

| Criterion | Reason |
|---|---|
| APP-02.1 to APP-02.4 | Checked by `android-dev` and the stakeholder |
| APP-02.5, 02.6, 02.7, 02.9, 02.14, 02.15, 02.16 | Checked on GitHub |
| APP-02.12, APP-02.17 | Need a prepared situation; later round |

TalkBack, the back gesture and the contrast ratio were not checked either.
