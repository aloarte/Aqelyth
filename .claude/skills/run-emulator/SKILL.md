---
name: run-emulator
description: How to start the Android emulator, install and open Aqelyth, change its conditions and take screenshots. Load before running the app.
---

# Run the emulator

Everything is done with one script, from the root of the repository:

`node .claude/skills/run-emulator/scripts/emulator.mjs <subcommand>`

| Subcommand | What it does |
|---|---|
| `start` | Opens the emulator and waits until Android is ready. If it is already open, uses it |
| `install` | Builds the app and installs it |
| `open`, `close` | Opens or closes the app |
| `app-list` | Shows the list of installed apps |
| `screenshot <name>` | Takes a screenshot and prints the path of the image. The name has only lowercase letters, numbers and hyphens |
| `language en`, `language es` | Changes the language of the app |
| `theme light`, `theme dark` | Changes the theme of the system |
| `rotation portrait`, `rotation landscape` | Rotates the device |
| `font normal`, `font largest` | Changes the font size |
| `reset` | Restores the settings that the emulator had before the script changed them |
| `stop` | Runs `reset`, and closes the emulator only if the script opened it |

## Steps

1. Run `start`, `install` and `open`, in that order.
2. For each condition, change it, run `screenshot` and open the image with Read.
3. Run `stop` when you finish, also if something failed.

## Rules

- Run `start` and `install` with a timeout of 600000 ms. They can take several minutes.
- Run one subcommand per command, written exactly as above. `product` can run nothing else: the script cannot be chained, redirected or called with another path.
- If a subcommand fails, it prints the step that failed. Do not look for another way to do it: tell `po` what failed, and report every criterion that depends on it as not checked.
- If `install` fails, do not run `open`: an older copy of the app may still be installed.
- If a screenshot is completely black, without the status bar, take it again once. If it is still black, report it as a failure.
- A screenshot with the same name replaces the previous one.
- Maestro flows are not defined yet. Do not run them.
