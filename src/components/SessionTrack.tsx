import { StyleSheet, Text, View } from 'react-native';

import { FOCUS_ROUNDS_BEFORE_LONG } from '../lib/constants';
import { palette } from '../theme/colors';

type Props = {
  completedFocusRounds: number;
  totalFocusCompleted: number;
  accent: string;
};

export function SessionTrack({
  completedFocusRounds,
  totalFocusCompleted,
  accent,
}: Props) {
  const filled = completedFocusRounds % FOCUS_ROUNDS_BEFORE_LONG;

  return (
    <View style={styles.wrap}>
      <View style={styles.dots} accessibilityLabel={`${filled} of ${FOCUS_ROUNDS_BEFORE_LONG} focus rounds`}>
        {Array.from({ length: FOCUS_ROUNDS_BEFORE_LONG }).map((_, index) => {
          const on = index < filled;
          return (
            <View
              key={index}
              style={[
                styles.dot,
                on
                  ? { backgroundColor: accent }
                  : { borderColor: palette.mistFaint, borderWidth: 1 },
              ]}
            />
          );
        })}
      </View>
      <Text style={styles.caption}>
        {totalFocusCompleted === 0
          ? 'No focus sessions yet today'
          : `${totalFocusCompleted} focus session${totalFocusCompleted === 1 ? '' : 's'} completed`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    gap: 10,
  },
  dots: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 999,
  },
  caption: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: palette.mistFaint,
  },
});
