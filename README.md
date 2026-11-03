# Cadence

A calm Pomodoro focus timer built with **Expo + React Native Web** — one codebase for web and mobile. Portfolio-ready demo of cross-platform UI, session state, and motion.

## Features

- Focus, short break, and long break modes (4 focus rounds → long break)
- Start / pause / resume / reset / skip
- Adjustable durations
- Animated progress ring and soft atmosphere that shifts by mode
- Session track for completed focus rounds
- Completion banner between sessions

## Run locally

```bash
npm install
npm run web
```

Web opens at [http://localhost:43127](http://localhost:43127).

Other targets:

```bash
npm start          # Expo dev server
npm run ios        # iOS simulator / Expo Go
npm run android    # Android emulator / Expo Go
npm run typecheck  # TypeScript
```

## Stack

- Expo SDK 58, Expo Router
- React Native Web
- Reanimated + SVG for the timer ring
- Syne + DM Sans via Expo Google Fonts

## Project layout

```
src/
  app/           # Expo Router screens
  components/    # Timer UI
  hooks/         # Pomodoro state
  lib/           # Durations + formatting
  theme/         # Color tokens by mode
```
