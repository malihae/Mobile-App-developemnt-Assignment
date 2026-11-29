import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AppInput from '../components/AppInput';
import FooterPrompt from '../components/FooterPrompt';
import PrimaryButton from '../components/PrimaryButton';
import { BackArrow, CalendarIcon, FlagAndChevron } from '../components/icons';
import { colors, spacing } from '../theme';

// --- Small phone/date helpers so the fields feel like the reference design ---

const onlyDigits = (text) => text.replace(/[^0-9]/g, '');

const formatDate = (text) => {
  const digits = onlyDigits(text).slice(0, 8);
  const day = digits.slice(0, 2);
  const month = digits.slice(2, 4);
  const year = digits.slice(4, 8);
  return [day, month, year].filter(Boolean).join('/');
};

const formatPhone = (text) => {
  const digits = onlyDigits(text).slice(0, 10);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
};

export default function SignUpScreen({ onRegister, onGoToLogin }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    if (!fullName.trim() || !email.trim() || !password) {
      Alert.alert('Missing details', 'Please enter your full name, email and password.');
      return;
    }

    onRegister({
      fullName: fullName.trim(),
      email: email.trim(),
      password,
      dateOfBirth: dob,
      phone,
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <Pressable
            onPress={onGoToLogin}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Back"
            style={styles.backButton}
          >
            <BackArrow />
          </Pressable>

          <Text style={styles.title}>Sign up</Text>
          <Text style={styles.subtitle}>Create an account to continue!</Text>

          <AppInput
            label="Full Name"
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter your full name"
            autoCapitalize="words"
            returnKeyType="next"
          />

          <AppInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            keyboardType="email-address"
            returnKeyType="next"
          />

          <AppInput
            label="Birth of date"
            value={dob}
            onChangeText={(text) => setDob(formatDate(text))}
            placeholder="DD/MM/YYYY"
            keyboardType="number-pad"
            maxLength={10}
            rightIcon={<CalendarIcon />}
          />

          <AppInput
            label="Phone Number"
            value={phone}
            onChangeText={(text) => setPhone(formatPhone(text))}
            placeholder="(555) 000-0000"
            keyboardType="phone-pad"
            maxLength={14}
            leftSlot={<FlagAndChevron />}
          />

          <AppInput
            label="Set Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            secure
            returnKeyType="done"
            onSubmitEditing={handleRegister}
          />

          <PrimaryButton title="Register" onPress={handleRegister} style={styles.registerButton} />

          <FooterPrompt
            question="Already have an account?"
            actionLabel="Login"
            onPressAction={onGoToLogin}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.screen,
  },
  scroll: {
    flexGrow: 1,
    paddingVertical: 28,
    paddingHorizontal: spacing.screenX,
  },
  container: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 8,
    marginBottom: 26,
  },
  registerButton: {
    marginTop: 4,
  },
});
