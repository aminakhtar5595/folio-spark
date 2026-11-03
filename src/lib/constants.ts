import type { SessionMode } from '../theme/colors';

export type Durations = Record<SessionMode, number>;

export const DEFAULT_DURATIONS: Durations = {
  focus: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

export const FOCUS_ROUNDS_BEFORE_LONG = 4;

export const DURATION_PRESETS: { label: string; value: number }[] = [
  { label: '15', value: 15 * 60 },
  { label: '25', value: 25 * 60 },
  { label: '45', value: 45 * 60 },
  { label: '60', value: 60 * 60 },
];

export const BREAK_PRESETS: { label: string; value: number }[] = [
  { label: '3', value: 3 * 60 },
  { label: '5', value: 5 * 60 },
  { label: '10', value: 10 * 60 },
  { label: '15', value: 15 * 60 },
];

export function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
