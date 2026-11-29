import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

/** Thin "Or" divider between the primary action and social buttons. */
export default function OrDivider({ label = 'Or', style }) {
  return (
    <View style={[styles.row, style]}>
      <View style={styles.line} />
      <Text style={styles.label}>{label}</Text>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.divider,
  },
  label: {
    marginHorizontal: 12,
    fontSize: 12,
    color: colors.muted,
  },
});
