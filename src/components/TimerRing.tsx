import { createElement, useId, useEffect } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, {
  Circle as NativeCircle,
  Defs,
  LinearGradient,
  Stop,
} from 'react-native-svg';

import { formatTime } from '../lib/constants';
import { palette } from '../theme/colors';

type Props = {
  size: number;
  progress: number;
  remaining: number;
  accent: string;
  accentSoft: string;
  running: boolean;
  label: string;
};

type RingProps = {
  size: number;
  progress: number;
  accent: string;
  accentSoft: string;
  stroke: number;
};

function DomProgressRing({
  size,
  progress,
  accent,
  accentSoft,
  stroke,
}: RingProps) {
  const rawId = useId().replace(/:/g, '');
  const gradientId = `cadence-ring-${rawId}`;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - Math.min(1, Math.max(0, progress)));

  return createElement(
    'svg',
    {
      width: size,
      height: size,
      viewBox: `0 0 ${size} ${size}`,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        pointerEvents: 'none',
      },
      'aria-hidden': true,
    },
    createElement(
      'defs',
      null,
      createElement(
        'linearGradient',
        { id: gradientId, x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
        createElement('stop', { offset: '0%', stopColor: accentSoft }),
        createElement('stop', { offset: '100%', stopColor: accent }),
      ),
    ),
    createElement('circle', {
      cx: size / 2,
      cy: size / 2,
      r: radius,
      stroke: palette.line,
      strokeWidth: stroke,
      fill: 'none',
    }),
    createElement('circle', {
      cx: size / 2,
      cy: size / 2,
      r: radius,
      stroke: `url(#${gradientId})`,
      strokeWidth: stroke,
      fill: 'none',
      strokeLinecap: 'round',
      strokeDasharray: `${circumference} ${circumference}`,
      strokeDashoffset: dashOffset,
      transform: `rotate(-90 ${size / 2} ${size / 2})`,
    }),
  );
}

function NativeProgressRing({
  size,
  progress,
  accent,
  accentSoft,
  stroke,
}: RingProps) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - Math.min(1, Math.max(0, progress)));

  return (
    <Svg width={size} height={size}>
      <Defs>
        <LinearGradient id="ring" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor={accentSoft} />
          <Stop offset="100%" stopColor={accent} />
        </LinearGradient>
      </Defs>
      <NativeCircle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke={palette.line}
        strokeWidth={stroke}
        fill="none"
      />
      <NativeCircle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="url(#ring)"
        strokeWidth={stroke}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={dashOffset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </Svg>
  );
}

export function TimerRing({
  size,
  progress,
  remaining,
  accent,
  accentSoft,
  running,
  label,
}: Props) {
  const stroke = 10;
  const pulse = useSharedValue(1);

  useEffect(() => {
    if (!running) {
      pulse.value = withTiming(1, { duration: 400 });
      return;
    }
    pulse.value = withRepeat(
      withTiming(1.04, {
        duration: 1600,
        easing: Easing.inOut(Easing.sin),
      }),
      -1,
      true,
    );
  }, [running, pulse]);

  const glowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
    opacity: running ? 0.18 : 0.08,
  }));

  const Ring = Platform.OS === 'web' ? DomProgressRing : NativeProgressRing;

  return (
    <View style={[styles.wrap, { width: size, height: size }]}>
      <Animated.View
        style={[
          styles.glow,
          {
            width: size * 0.72,
            height: size * 0.72,
            borderRadius: size,
            backgroundColor: accent,
          },
          glowStyle,
        ]}
      />
      <Ring
        size={size}
        progress={progress}
        accent={accent}
        accentSoft={accentSoft}
        stroke={stroke}
      />
      <View style={styles.center} pointerEvents="none">
        <Text style={styles.mode}>{label}</Text>
        <Text style={styles.time}>{formatTime(remaining)}</Text>
        <Text style={styles.hint}>
          {running ? 'In session' : remaining === 0 ? 'Ready' : 'Waiting'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
  },
  center: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  mode: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 13,
    letterSpacing: 2.4,
    textTransform: 'uppercase',
    color: palette.mistMuted,
  },
  time: {
    fontFamily: 'Syne_700Bold',
    fontSize: 64,
    lineHeight: 68,
    color: palette.mist,
    letterSpacing: -1.5,
  },
  hint: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    color: palette.mistFaint,
  },
});
