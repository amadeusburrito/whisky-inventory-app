# Stillroom

A cross-platform whisky inventory starter built with Expo, React Native, and TypeScript. The same app runs on Android and the web.

## Getting started

Install Node.js `22.13+` (or `24.3+`) and npm, then from the project directory:

```sh
npm install
npm run web
```

For Android, start an Android emulator or connect a device with USB debugging enabled, then run:

```sh
npm run android
```

You can also run `npm start` and choose a platform from the Expo terminal menu. To check the TypeScript source, run `npm run typecheck`; to make a static web export, run `npm run build:web`.

## Starter features

- Responsive collection dashboard for mobile and larger screens
- Search by whisky, distillery, region, or style
- Filter by Scotch, Bourbon, Rye, and Japanese whisky
- Add expressions and adjust bottle counts
- Record distillery, bottle name, release year, distillation year, age, and ABV
- At-a-glance bottle, expression, and low-stock totals

The starter collection is sample data held in app state. It resets when the app reloads; persistence, authentication, and syncing are intentionally left for a later backend decision.
