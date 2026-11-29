import { useState } from 'react';
import {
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
import OrDivider from '../components/OrDivider';
import PrimaryButton from '../components/PrimaryButton';
import SocialButton from '../components/SocialButton';
import { FacebookIcon, GoogleIcon, LogoMark } from '../components/icons';
import { colors, spacing } from '../theme';

export default function LoginScreen({ onLogin, onGoToSignUp, onForgotPassword, onSocialPress }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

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
          <View style={styles.brand}>
            <LogoMark />
            <Text style={styles.brandText}>Logoipsum</Text>
          </View>

          <Text style={styles.title}>Sign in to your{'\n'}Account</Text>
          <Text style={styles.subtitle}>Enter your email and password to log in</Text>

          <AppInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            keyboardType="email-address"
            returnKeyType="next"
          />

          <AppInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            secure
            returnKeyType="done"
            onSubmitEditing={() => onLogin({ email, password })}
          />

          <Pressable
            onPress={onForgotPassword}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Forgot Password"
            style={styles.forgotWrap}
          >
            <Text style={styles.forgotText}>Forgot Password ?</Text>
          </Pressable>

          <PrimaryButton
            title="Log In"
            onPress={() => onLogin({ email, password })}
            style={styles.loginButton}
          />

          <OrDivider />

          <SocialButton
            title="Continue with Google"
            icon={<GoogleIcon />}
            onPress={() => onSocialPress('Google')}
          />
          <SocialButton
            title="Continue with Facebook"
            icon={<FacebookIcon />}
            onPress={() => onSocialPress('Facebook')}
          />

          <FooterPrompt
            question="Don't have an account?"
            actionLabel="Sign Up"
            onPressAction={onGoToSignUp}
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
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },
  brandText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  title: {
    fontSize: 30,
    lineHeight: 37,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 10,
    marginBottom: 24,
  },
  forgotWrap: {
    alignSelf: 'flex-end',
    marginTop: -4,
    marginBottom: 22,
  },
  forgotText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.primary,
  },
  loginButton: {
    marginBottom: 4,
  },
});
