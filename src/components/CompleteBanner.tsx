import { useEffect } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { modeTheme, palette, type SessionMode } from '../theme/colors';

type Props = {
  visible: boolean;
  nextMode: SessionMode;
  onDismiss: () => void;
};

export function CompleteBanner({ visible, nextMode, onDismiss }: Props) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(12);

  useEffect(() => {
    opacity.value = withTiming(visible ? 1 : 0, {
      duration: 320,
      easing: Easing.out(Easing.cubic),
    });
    translateY.value = withTiming(visible ? 0 : 12, {
      duration: 320,
      easing: Easing.out(Easing.cubic),
    });
  }, [visible, opacity, translateY]);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  if (!visible) return null;

  const theme = modeTheme[nextMode];

  return (
    <Animated.View style={[styles.wrap, style]}>
      <Text style={styles.title}>Session complete</Text>
      <Text style={styles.body}>
        Next up: {theme.label.toLowerCase()}. Take a breath, then continue.
      </Text>
      <Pressable
        onPress={onDismiss}
        style={({ pressed }) => [
          styles.button,
          { borderColor: theme.accent },
          pressed && styles.pressed,
        ]}
      >
        <Text style={[styles.buttonText, { color: theme.accentSoft }]}>
          Continue
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: palette.line,
    backgroundColor: 'rgba(18, 26, 23, 0.92)',
    padding: 16,
    gap: 8,
  },
  title: {
    fontFamily: 'Syne_700Bold',
    fontSize: 18,
    color: palette.mist,
  },
  body: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
    lineHeight: 20,
    color: palette.mistMuted,
  },
  button: {
    alignSelf: 'flex-start',
    marginTop: 4,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
  },
  buttonText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 13,
  },
  pressed: {
    opacity: 0.8,
  },
});
