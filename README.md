# folio-spark

**The next interruption can wait. Finish this block.**

`folio-spark` is Cadence, a React Native (Expo) Pomodoro timer. Focus, short break, and long break share one clock. The ring, atmosphere, and session track follow the active mode.

![Cadence idle on a 25-minute focus block](./assets/demo-focus.png)

In this demo, a 25-minute focus block is waiting. Start it, finish the round, and Cadence moves to a short break. After four focus rounds, the next break is long.

## See it in 30 seconds

```bash
git clone https://github.com/aminakhtar5595/folio-spark.git
cd folio-spark
npm install
npm run web
```

Open [http://localhost:43127](http://localhost:43127). Start the focus block. The ring begins to fill.

![Focus session running with 24:29 remaining and Pause ready](./assets/demo-session.png)

On a simulator, device, or Expo Go:

```bash
npx expo start
```

Other scripts:

```bash
npm start          # Expo dev server
npm run ios        # iOS simulator / Expo Go
npm run android    # Android emulator / Expo Go
npm run typecheck  # TypeScript
```

## What just completed

Skip the focus round. Cadence counts the session, fills one track dot, and queues a short break.

![Short break waiting after one completed focus session](./assets/demo-complete.png)

| Step | What Cadence did |
| --- | --- |
| Start | Focus ran. The ring filled. The primary control became Pause |
| Skip | Counted the focus round and moved to a short break |
| Banner | Showed Session complete. Next up: short break |

The session track now reads `1 focus session completed`. One of four dots is filled.

## Run a session

**Start** begins the current mode. **Pause** holds the remaining time. **Resume** continues from there. **Reset** restores the full duration for the active mode. **Skip** advances as if the session finished.

Mode tabs stay locked while the timer is running. After a finish or a skip:

- focus → short break, until the fourth focus round
- fourth focus round → long break
- any break → focus

Native builds also fire a success haptic when a session ends.

## Tune the durations

Open **Durations**. Pick a preset, then tap **Done**.

![Duration sheet with 25-minute focus, 5-minute short break, and 15-minute long break](./assets/demo-durations.png)

| Mode | Default | Presets |
| --- | --- | --- |
| Focus | 25 min | 15, 25, 45, 60 |
| Short break | 5 min | 3, 5, 10, 15 |
| Long break | 15 min | 3, 5, 10, 15 |

If the active mode is idle or paused, the ring updates to the new duration. A running session keeps its remaining time until the next idle stretch.

## What the timer tracks

| Mode | Atmosphere | Role |
| --- | --- | --- |
| `focus` | ember | The work block |
| `shortBreak` | sage | Recovery between focus rounds |
| `longBreak` | tide | Recovery after four focus rounds |

| Status | What it means |
| --- | --- |
| `idle` | The full duration is waiting |
| `running` | The clock is counting down |
| `paused` | Remaining time is held |

| Piece | Role |
| --- | --- |
| `src/hooks/usePomodoro.ts` | Mode, status, remaining time, rounds, skip |
| `src/components/TimerRing.tsx` | Progress ring and remaining time |
| `src/components/Controls.tsx` | Start, pause, resume, reset, skip |
| `src/components/ModeSwitcher.tsx` | Focus, short break, long break |
| `src/components/SessionTrack.tsx` | Four-dot round track and completed focus count |
| `src/components/CompleteBanner.tsx` | Between-session continue prompt |
| `src/components/SettingsSheet.tsx` | Duration presets |
| `src/theme/colors.ts` | Palette and mode tokens |
| `src/lib/constants.ts` | Defaults, presets, time formatting |
| `src/app/*` | Expo Router screen |

`FOCUS_ROUNDS_BEFORE_LONG` is `4`. Defaults live in `DEFAULT_DURATIONS`.

## Why it exists

Deep work slips when the next ping wins. Cadence gives you a small loop for that problem:

1. Hold one timed focus block
2. Shift the atmosphere for the break
3. Count four focus rounds, then take the long break

The same Expo Router screen runs on web and mobile. Web draws the ring with DOM SVG. Native uses `react-native-svg`. Reanimated drives the orb drift and the ring glow.

## Roadmap

- Persist durations and the session count
- Notify when a session ends
- Keep a short history of completed focus rounds

## License

MIT
