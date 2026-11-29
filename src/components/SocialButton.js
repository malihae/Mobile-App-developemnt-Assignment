import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius } from '../theme';

/** Reusable outlined button with a leading icon (Google / Facebook). */
export default function SocialButton({ title, icon, onPress, style }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, style]}
    >
      {icon}
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.button,
    backgroundColor: colors.white,
    marginBottom: 12,
  },
  pressed: {
    backgroundColor: '#F6F8FC',
  },
  text: {
    marginLeft: 10,
    fontSize: 14,
    fontWeight: '500',
    color: colors.text,
  },
});
