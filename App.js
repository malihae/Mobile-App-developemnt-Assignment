import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import LoginScreen from './src/screens/LoginScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import { colors } from './src/theme';

// Assignment 2 - React Native Task Manager & Profile App
// Sign Up + Login with conditional rendering (no navigation library, no Redux/Context).

export default function App() {
  // Every registered user is kept in this array of objects (useState only).
  const [users, setUsers] = useState([]);

  // Which screen to render - this replaces React Navigation.
  const [screen, setScreen] = useState('signup');

  const handleRegister = (user) => {
    setUsers((previousUsers) => [...previousUsers, user]);
    // After a successful sign up, show the Login screen automatically.
    setScreen('login');
  };

  const handleLogin = ({ email, password }) => {
    const match = users.find(
      (user) =>
        user.email.toLowerCase() === email.trim().toLowerCase() &&
        user.password === password
    );

    if (match) {
      Alert.alert('User login successfully');
    } else {
      Alert.alert('User not found');
    }
  };

  return (
    <View style={styles.app}>
      <StatusBar style="dark" />

      {screen === 'signup' ? (
        <SignUpScreen
          onRegister={handleRegister}
          onGoToLogin={() => setScreen('login')}
        />
      ) : (
        <LoginScreen
          onLogin={handleLogin}
          onGoToSignUp={() => setScreen('signup')}
          onForgotPassword={() =>
            Alert.alert('Forgot Password', 'A reset link has been sent to your email.')
          }
          onSocialPress={(provider) =>
            Alert.alert(`${provider} Sign In`, `${provider} sign in is not available in this demo.`)
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: colors.screen,
  },
});
