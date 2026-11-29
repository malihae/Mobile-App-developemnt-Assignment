import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, spacing } from '../theme';
import { EyeIcon } from './icons';

/**
 * Reusable text field used by every input on both screens.
 *
 * Differences between fields (label, placeholder, keyboard type, masking,
 * optional left/right adornments) are all driven by props, not by copies.
 */
export default function AppInput({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  secure = false,
  autoCapitalize = 'none',
  autoCorrect = false,
  leftSlot = null,
  rightIcon = null,
  maxLength,
  returnKeyType,
  onSubmitEditing,
  style,
}) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(true);

  const toggle = () => setHidden((prev) => !prev);
  const showToggle = secure;

  return (
    <View style={[styles.wrapper, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <View style={[styles.field, focused && styles.fieldFocused]}>
        {leftSlot}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.placeholder}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          secureTextEntry={secure ? hidden : false}
          maxLength={maxLength}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[styles.input, Platform.OS === 'web' && styles.inputWeb]}
        />

        {rightIcon ? <View style={styles.rightIcon}>{rightIcon}</View> : null}

        {showToggle ? (
          <Pressable
            onPress={toggle}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
            style={styles.rightIcon}
          >
            <EyeIcon hidden={hidden} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.fieldGap,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.label,
    marginBottom: 8,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.input,
    backgroundColor: colors.white,
  },
  fieldFocused: {
    borderColor: colors.primary,
  },
  input: {
    flex: 1,
    paddingVertical: 11,
    fontSize: 14,
    color: colors.text,
  },
  inputWeb: {
    outlineStyle: 'none',
  },
  rightIcon: {
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
