import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

import {
  DEFAULT_DURATIONS,
  FOCUS_ROUNDS_BEFORE_LONG,
  type Durations,
} from '../lib/constants';
import type { SessionMode } from '../theme/colors';

export type TimerStatus = 'idle' | 'running' | 'paused';

type PomodoroState = {
  mode: SessionMode;
  status: TimerStatus;
  remaining: number;
  durations: Durations;
  completedFocusRounds: number;
  totalFocusCompleted: number;
  justCompleted: boolean;
};

function nextModeAfter(
  mode: SessionMode,
  completedFocusRounds: number,
): SessionMode {
  if (mode === 'focus') {
    const nextCount = completedFocusRounds + 1;
    return nextCount % FOCUS_ROUNDS_BEFORE_LONG === 0
      ? 'longBreak'
      : 'shortBreak';
  }
  return 'focus';
}

async function pulseComplete() {
  if (Platform.OS === 'web') return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch {
    // Unavailable outside native builds.
  }
}

export function usePomodoro() {
  const [state, setState] = useState<PomodoroState>({
    mode: 'focus',
    status: 'idle',
    remaining: DEFAULT_DURATIONS.focus,
    durations: DEFAULT_DURATIONS,
    completedFocusRounds: 0,
    totalFocusCompleted: 0,
    justCompleted: false,
  });

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTick = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const advanceFrom = useCallback((prev: PomodoroState): PomodoroState => {
    const finishedFocus = prev.mode === 'focus';
    const completedFocusRounds = finishedFocus
      ? prev.completedFocusRounds + 1
      : prev.completedFocusRounds;
    const upcoming = nextModeAfter(prev.mode, prev.completedFocusRounds);
    return {
      ...prev,
      mode: upcoming,
      status: 'idle',
      remaining: prev.durations[upcoming],
      completedFocusRounds,
      totalFocusCompleted: finishedFocus
        ? prev.totalFocusCompleted + 1
        : prev.totalFocusCompleted,
      justCompleted: true,
    };
  }, []);

  useEffect(() => {
    if (state.status !== 'running') {
      clearTick();
      return;
    }

    intervalRef.current = setInterval(() => {
      setState((prev) => {
        if (prev.status !== 'running') return prev;
        if (prev.remaining <= 1) {
          void pulseComplete();
          return advanceFrom({ ...prev, remaining: 0 });
        }
        return { ...prev, remaining: prev.remaining - 1, justCompleted: false };
      });
    }, 1000);

    return clearTick;
  }, [state.status, clearTick, advanceFrom]);

  const start = useCallback(() => {
    setState((prev) => {
      const remaining =
        prev.status === 'paused' && prev.remaining > 0
          ? prev.remaining
          : prev.remaining > 0
            ? prev.remaining
            : prev.durations[prev.mode];
      return {
        ...prev,
        status: 'running',
        remaining,
        justCompleted: false,
      };
    });
  }, []);

  const pause = useCallback(() => {
    setState((prev) =>
      prev.status === 'running'
        ? { ...prev, status: 'paused', justCompleted: false }
        : prev,
    );
  }, []);

  const reset = useCallback(() => {
    clearTick();
    setState((prev) => ({
      ...prev,
      status: 'idle',
      remaining: prev.durations[prev.mode],
      justCompleted: false,
    }));
  }, [clearTick]);

  const selectMode = useCallback(
    (mode: SessionMode) => {
      clearTick();
      setState((prev) => ({
        ...prev,
        mode,
        status: 'idle',
        remaining: prev.durations[mode],
        justCompleted: false,
      }));
    },
    [clearTick],
  );

  const setDuration = useCallback((mode: SessionMode, seconds: number) => {
    setState((prev) => {
      const durations = { ...prev.durations, [mode]: seconds };
      const remaining =
        prev.mode === mode && prev.status !== 'running'
          ? seconds
          : prev.remaining;
      return { ...prev, durations, remaining };
    });
  }, []);

  const skip = useCallback(() => {
    clearTick();
    setState((prev) => advanceFrom(prev));
  }, [advanceFrom, clearTick]);

  const dismissComplete = useCallback(() => {
    setState((prev) => ({ ...prev, justCompleted: false }));
  }, []);

  const progress =
    state.durations[state.mode] > 0
      ? 1 - state.remaining / state.durations[state.mode]
      : 0;

  return {
    mode: state.mode,
    status: state.status,
    remaining: state.remaining,
    durations: state.durations,
    completedFocusRounds: state.completedFocusRounds,
    totalFocusCompleted: state.totalFocusCompleted,
    justCompleted: state.justCompleted,
    progress: Math.min(1, Math.max(0, progress)),
    start,
    pause,
    reset,
    skip,
    selectMode,
    setDuration,
    dismissComplete,
  };
}
