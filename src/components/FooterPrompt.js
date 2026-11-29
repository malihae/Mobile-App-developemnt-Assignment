import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

/** Reusable bottom prompt: "Already have an account?  Login". */
export default function FooterPrompt({ question, actionLabel, onPressAction, style }) {
  return (
    <View style={[styles.row, style]}>
      <Text style={styles.question}>{question} </Text>
      <Pressable
        onPress={onPressAction}
        hitSlop={8}
        accessibilityRole="link"
        accessibilityLabel={actionLabel}
      >
        {({ pressed }) => (
          <Text style={[styles.action, pressed && styles.actionPressed]}>{actionLabel}</Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 24,
  },
  question: {
    fontSize: 13,
    color: colors.muted,
  },
  action: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.primary,
  },
  actionPressed: {
    opacity: 0.7,
  },
});
