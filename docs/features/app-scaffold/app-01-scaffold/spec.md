# APP-01. App scaffold

- **Status:** approved
- **Branch:** `feat/app-01-scaffold`

## Goal

Have the standard starting point of an Android project: an app that installs, opens and shows a greeting. Every later story builds on it.

## Scope

- One screen with a greeting, like the one in the default Android Studio project with Compose.
- The default Android icon.
- Texts in English and Spanish.
- A single Gradle module: `app`.

Out of scope:

- The `core`, `feature` and `catalog` modules. Each one is created by the first story that needs it.
- Hilt, Room and navigation.
- The look of Aqelyth: colors, fonts, its own icon and components. They come with the Design System.
- CI, which is `APP-02`.
- detekt and the coverage check. They were the second phase of the plan, and the stakeholder moved them to `APP-02` after this story was merged.

## Decisions of the stakeholder

- The package and the application ID are `com.devalr.aqelyth`.
- The minimum version is Android 17 (`minSdk` 37).
- Dependencies and versions are declared in the Gradle version catalog.
- Shared build configuration goes in Gradle convention plugins, in `build-logic/`.
- Android's automatic backup to Google Drive is turned off. The encrypted backup of version 1.1 will replace it. The direct transfer to a new phone is not blocked.
- Stable versions come before the newest ones.

## Content

| Text | English | Spanish |
|---|---|---|
| App name | Aqelyth | Aqelyth |
| Greeting | Hello, Aqelyth! | ¡Hola, Aqelyth! |

English is the default language. Only English and Spanish are tested.

The app has a single dark theme and ignores the theme of the system. It uses the default dark colors of Material until the Design System exists.

## Acceptance criteria

```
APP-01.1 Install the app
  GIVEN a device or emulator with Android 17
  WHEN I install the app
  THEN "Aqelyth" appears in the list of apps with the default Android icon
```

```
APP-01.2 Open the app
  GIVEN the app is installed
  WHEN I open it
  THEN it loads without closing
  AND I see the greeting
```

```
APP-01.3 Greeting in Spanish
  GIVEN the device is in Spanish
  WHEN I open the app
  THEN I read "¡Hola, Aqelyth!"
```

```
APP-01.4 Greeting in English
  GIVEN the device is in English
  WHEN I open the app
  THEN I read "Hello, Aqelyth!"
```

```
APP-01.5 Always dark
  GIVEN the device uses the light theme
  WHEN I open the app
  THEN the screen is dark
  AND the greeting can be read well
```

```
APP-01.6 Rotate the device
  GIVEN the app is open
  WHEN I rotate the device
  THEN I still see the whole greeting
```

```
APP-01.7 Largest font size
  GIVEN the device uses the largest font size
  WHEN I open the app
  THEN I see the whole greeting
```

## Process

- There is no design phase: the screen is the default Android placeholder and will be replaced.
- `product` cannot run the app until the `run-emulator` skill is defined. The stakeholder checks the criteria in the emulator.
