import { Pressable, StyleSheet, Text, View } from 'react-native';

import { modeTheme, palette, type SessionMode } from '../theme/colors';

const MODES: SessionMode[] = ['focus', 'shortBreak', 'longBreak'];

type Props = {
  value: SessionMode;
  onChange: (mode: SessionMode) => void;
  disabled?: boolean;
};

export function ModeSwitcher({ value, onChange, disabled }: Props) {
  return (
    <View style={styles.row} accessibilityRole="tablist">
      {MODES.map((mode) => {
        const active = mode === value;
        const theme = modeTheme[mode];
        return (
          <Pressable
            key={mode}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            disabled={disabled}
            onPress={() => onChange(mode)}
            style={({ pressed }) => [
              styles.tab,
              active && {
                borderColor: theme.accent,
                backgroundColor: theme.glow,
              },
              pressed && styles.pressed,
              disabled && styles.disabled,
            ]}
          >
            <Text
              style={[
                styles.label,
                active && { color: theme.accentSoft },
              ]}
            >
              {theme.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  tab: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: palette.line,
    backgroundColor: 'transparent',
    cursor: 'pointer',
  },
  label: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 13,
    color: palette.mistMuted,
  },
  pressed: {
    opacity: 0.75,
  },
  disabled: {
    opacity: 0.45,
  },
});
