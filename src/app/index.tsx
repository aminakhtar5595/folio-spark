import { useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { CompleteBanner } from '../components/CompleteBanner';
import { Controls } from '../components/Controls';
import { ModeSwitcher } from '../components/ModeSwitcher';
import { SessionTrack } from '../components/SessionTrack';
import { SettingsSheet } from '../components/SettingsSheet';
import { TimerRing } from '../components/TimerRing';
import { usePomodoro } from '../hooks/usePomodoro';
import { modeTheme, palette } from '../theme/colors';

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const timer = usePomodoro();
  const theme = modeTheme[timer.mode];

  const ringSize = Math.min(320, Math.max(240, width - 72));
  const drift = useSharedValue(0);

  useEffect(() => {
    drift.value = withRepeat(
      withTiming(1, { duration: 9000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true,
    );
  }, [drift]);

  const orbStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: drift.value * 18 - 9 },
      { scale: 1 + drift.value * 0.04 },
    ],
    opacity: 0.35 + drift.value * 0.15,
  }));

  const subtitle = useMemo(() => {
    if (timer.status === 'running') {
      return timer.mode === 'focus'
        ? 'One clear block. Protect the silence.'
        : 'Step away. The next focus will wait.';
    }
    if (timer.status === 'paused') {
      return 'Paused. Resume when you are ready.';
    }
    if (timer.justCompleted) {
      return 'Nice work. Reset your eyes, then continue.';
    }
    return 'A calm Pomodoro for deep work on web and mobile.';
  }, [timer.status, timer.mode, timer.justCompleted]);

  return (
    <View style={styles.root} pointerEvents="box-none">
      <LinearGradient
        colors={theme.gradient}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={[StyleSheet.absoluteFill, styles.decor]}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          styles.orb,
          { backgroundColor: theme.accent },
          orbStyle,
        ]}
      />
      <View pointerEvents="none" style={styles.grain} />

      <SafeAreaView style={styles.safe} pointerEvents="box-none">
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>Cadence</Text>
            <Text style={styles.tagline}>{subtitle}</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open duration settings"
            onPress={() => setSettingsOpen(true)}
            style={({ pressed }) => [
              styles.settingsBtn,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.settingsText}>Durations</Text>
          </Pressable>
        </View>

        <View style={styles.stage}>
          <ModeSwitcher
            value={timer.mode}
            onChange={timer.selectMode}
            disabled={timer.status === 'running'}
          />

          <TimerRing
            size={ringSize}
            progress={timer.progress}
            remaining={timer.remaining}
            accent={theme.accent}
            accentSoft={theme.accentSoft}
            running={timer.status === 'running'}
            label={theme.label}
          />

          <SessionTrack
            completedFocusRounds={timer.completedFocusRounds}
            totalFocusCompleted={timer.totalFocusCompleted}
            accent={theme.accent}
          />

          <CompleteBanner
            visible={timer.justCompleted}
            nextMode={timer.mode}
            onDismiss={timer.dismissComplete}
          />

          <Controls
            status={timer.status}
            accent={theme.accent}
            onStart={timer.start}
            onPause={timer.pause}
            onReset={timer.reset}
            onSkip={timer.skip}
          />
        </View>
      </SafeAreaView>

      <SettingsSheet
        visible={settingsOpen}
        durations={timer.durations}
        onClose={() => setSettingsOpen(false)}
        onChange={timer.setDuration}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.ink,
    overflow: 'hidden',
  },
  decor: {
    pointerEvents: 'none',
    zIndex: 0,
  },
  orb: {
    position: 'absolute',
    width: 420,
    height: 420,
    borderRadius: 420,
    top: -80,
    right: -120,
    zIndex: 0,
  },
  grain: {
    ...StyleSheet.absoluteFill,
    opacity: 0.045,
    backgroundColor: 'transparent',
    zIndex: 0,
  },
  safe: {
    flex: 1,
    paddingHorizontal: 22,
    paddingBottom: 18,
    zIndex: 2,
    position: 'relative',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 16,
    paddingTop: 8,
    marginBottom: 18,
  },
  brand: {
    fontFamily: 'Syne_700Bold',
    fontSize: 42,
    lineHeight: 44,
    color: palette.mist,
    letterSpacing: -1.2,
  },
  tagline: {
    marginTop: 8,
    maxWidth: 280,
    fontFamily: 'DMSans_400Regular',
    fontSize: 15,
    lineHeight: 22,
    color: palette.mistMuted,
  },
  settingsBtn: {
    marginTop: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: palette.line,
    cursor: 'pointer',
  },
  settingsText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 13,
    color: palette.mistMuted,
  },
  stage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 22,
  },
  pressed: {
    opacity: 0.75,
  },
});
