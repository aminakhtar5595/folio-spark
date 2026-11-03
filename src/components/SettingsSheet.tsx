import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { BREAK_PRESETS, DURATION_PRESETS } from '../lib/constants';
import type { Durations } from '../lib/constants';
import { modeTheme, palette, type SessionMode } from '../theme/colors';

type Props = {
  visible: boolean;
  durations: Durations;
  onClose: () => void;
  onChange: (mode: SessionMode, seconds: number) => void;
};

function PresetRow({
  title,
  mode,
  value,
  presets,
  onChange,
}: {
  title: string;
  mode: SessionMode;
  value: number;
  presets: { label: string; value: number }[];
  onChange: (mode: SessionMode, seconds: number) => void;
}) {
  return (
    <View style={styles.block}>
      <Text style={styles.blockTitle}>{title}</Text>
      <View style={styles.presets}>
        {presets.map((preset) => {
          const active = value === preset.value;
          return (
            <Pressable
              key={preset.label}
              onPress={() => onChange(mode, preset.value)}
              style={({ pressed }) => [
                styles.preset,
                active && {
                  borderColor: modeTheme[mode].accent,
                  backgroundColor: modeTheme[mode].glow,
                },
                pressed && styles.pressed,
              ]}
            >
              <Text
                style={[
                  styles.presetText,
                  active && { color: modeTheme[mode].accentSoft },
                ]}
              >
                {preset.label}m
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export function SettingsSheet({
  visible,
  durations,
  onClose,
  onChange,
}: Props) {
  if (!visible) {
    return null;
  }

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
          <Text style={styles.title}>Durations</Text>
          <Text style={styles.subtitle}>
            Tune the cadence. Changes apply to the next idle session.
          </Text>

          <PresetRow
            title="Focus"
            mode="focus"
            value={durations.focus}
            presets={DURATION_PRESETS}
            onChange={onChange}
          />
          <PresetRow
            title="Short break"
            mode="shortBreak"
            value={durations.shortBreak}
            presets={BREAK_PRESETS}
            onChange={onChange}
          />
          <PresetRow
            title="Long break"
            mode="longBreak"
            value={durations.longBreak}
            presets={BREAK_PRESETS}
            onChange={onChange}
          />

          <Pressable
            onPress={onClose}
            style={({ pressed }) => [
              styles.close,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.closeText}>Done</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(5, 8, 7, 0.72)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: palette.inkElevated,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 34,
    borderColor: palette.line,
    borderWidth: 1,
    gap: 18,
  },
  title: {
    fontFamily: 'Syne_700Bold',
    fontSize: 28,
    color: palette.mist,
  },
  subtitle: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    lineHeight: 20,
    color: palette.mistMuted,
    marginTop: -8,
  },
  block: {
    gap: 10,
  },
  blockTitle: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 13,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: palette.mistFaint,
  },
  presets: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  preset: {
    minWidth: 64,
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: palette.line,
  },
  presetText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 14,
    color: palette.mistMuted,
  },
  close: {
    marginTop: 4,
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: palette.mist,
  },
  closeText: {
    fontFamily: 'Syne_700Bold',
    fontSize: 16,
    color: palette.ink,
  },
  pressed: {
    opacity: 0.8,
  },
});
