# Stillroom

Stillroom is a whisky inventory app with two separate front ends:

- A native Android app in `android/`, implemented primarily in Kotlin with a small Java inventory model.
- A web app in the repository root, implemented with Expo, React Native, and TypeScript.

The Android project uses the package name `com.stillroom.inventory` and requires JDK 17, Gradle 8.11.1, and Android SDK Platform 35. Open the `android/` directory in Android Studio with those tools configured, let Gradle sync, then run the `app` configuration on an emulator or device. Alternatively, from this directory run `gradle -p android installDebug` with Gradle and an Android SDK configured.

## Web app

Install Node.js `22.13+` (or `24.3+`) and npm, then run:

```sh
npm install
npm run web
```

Use `npm run typecheck` to check the TypeScript source and `npm run build:web` to make a static web export.

## Features

- Search by whisky, distillery, region, or style
- Filter by Scotch, Bourbon, Rye, and Japanese whisky
- Add expressions and adjust bottle counts
- Record distillery, bottle name, release year, distillation year, age, ABV, and bottle quantity
- View bottle, expression, and low-stock totals

Both apps start with sample inventory. Changes are held in memory and reset when the app is restarted; persistence, authentication, and syncing are not included.
