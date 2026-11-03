import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette } from '../theme/colors';
import type { TimerStatus } from '../hooks/usePomodoro';

type Props = {
  status: TimerStatus;
  accent: string;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onSkip: () => void;
};

export function Controls({
  status,
  accent,
  onStart,
  onPause,
  onReset,
  onSkip,
}: Props) {
  const primaryLabel =
    status === 'running' ? 'Pause' : status === 'paused' ? 'Resume' : 'Start';

  return (
    <View style={styles.wrap}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={primaryLabel}
        onPress={status === 'running' ? onPause : onStart}
        style={({ pressed }) => [
          styles.primary,
          { backgroundColor: accent },
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.primaryText}>{primaryLabel}</Text>
      </Pressable>

      <View style={styles.secondaryRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Reset timer"
          onPress={onReset}
          style={({ pressed }) => [styles.secondary, pressed && styles.pressed]}
        >
          <Text style={styles.secondaryText}>Reset</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Skip to next session"
          onPress={onSkip}
          style={({ pressed }) => [styles.secondary, pressed && styles.pressed]}
        >
          <Text style={styles.secondaryText}>Skip</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
    gap: 14,
  },
  primary: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 18,
    cursor: 'pointer',
  },
  primaryText: {
    fontFamily: 'Syne_700Bold',
    fontSize: 18,
    color: palette.ink,
    letterSpacing: 0.3,
  },
  secondaryRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  secondary: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: palette.line,
    cursor: 'pointer',
  },
  secondaryText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 14,
    color: palette.mistMuted,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.985 }],
  },
});
