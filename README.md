ASIGNMENT 2 PROOFS :


<img width="645" height="1312" alt="02-login" src="https://github.com/user-attachments/assets/cfdcf8c6-0df0-4078-9962-cb8b6e76f94b" /># Assignment 2 — React Native Sign Up & Login App
![Uploading 02-login.png<img width="645" height="1312" alt="01-signup" src="https://github.com/user-attachments/assets/e8467bb9-5988-4958-acc4-ca1f2199344b" />

<img width="867" height="1156" alt="structure-proof" src="https://github.com/user-attachments/assets/ec74f0f8-da7a-455f-b969-8acdffa168a7" />
<img width="720" height="1600" alt="emulator-proof" src="https://github.com/user-attachments/assets/2074d811-267b-45cb-a1f0-c02fc43af876" />

A React Native (Expo) app with **two screens only**: Sign Up and Login. Screen
switching is done with **conditional rendering** — there is no navigation library.


















## How to run

```bash
npm install
npx expo start
```

Then press `a` for an Android emulator, `i` for the iOS simulator, or scan the QR
code with the Expo Go app on a phone.

## Project structure

```
App.js                        # screen state + users array (useState) + auth logic
src/theme.js                  # colors, spacing, radius tokens
src/components/
  AppInput.js                 # reusable input: label, placeholder, secure, icons
  PrimaryButton.js            # reusable filled button (Register / Log In)
  SocialButton.js             # reusable outlined button (Google / Facebook)
  FooterPrompt.js             # reusable "Already have an account? Login" prompt
  OrDivider.js                # reusable "Or" divider
  icons.js                    # eye / calendar / arrow / logo icons (core Views only)
src/screens/
  SignUpScreen.js             # Screen 1
  LoginScreen.js              # Screen 2
```

## How each requirement is met

| Requirement | Where |
| --- | --- |
| App opens on the Sign Up screen | `App.js` — `useState('signup')` |
| Screen switching without React Navigation | `App.js` — `screen === 'signup' ? <SignUpScreen/> : <LoginScreen/>` |
| Reusable inputs / buttons | `src/components/AppInput.js`, `PrimaryButton.js`, `SocialButton.js` |
| Differences handled with props | `label`, `placeholder`, `secure`, `keyboardType`, `leftSlot`, `rightIcon`, `maxLength` |
| Save user data in an array of objects | `App.js` — `users` state, each object has `fullName`, `email`, `password`, `dateOfBirth`, `phone` |
| Multiple users supported | `setUsers(prev => [...prev, user])` |
| Show Login automatically after signup | `handleRegister` sets the screen to `login` |
| Login matches stored email + password | `handleLogin` uses `Array.find` on `users` |
| Success alert | `Alert.alert('User login successfully')` |
| Failure alert | `Alert.alert('User not found')` |
| No React Navigation / Redux / Context / UI libraries | Only core `react`, `react-native` and `expo-status-bar` are used |

## Notes

- Users live in memory (as the assignment requires); restarting the app clears the array.
- `Full Name`, `Email` and `Password` are required. `Birth of date` and `Phone Number`
  are optional extras shown in the reference design.
- The back arrow on the Sign Up screen and the footer links switch between the two screens.
- `Forgot Password`, Google and Facebook buttons are pressable and show an informational
  alert because only email/password login is part of this assignment.

## Submitting to GitHub

```bash
git add .
git commit -m "Completed Assignment 2: Added Sign Up and Login screens"
git push origin main
```
