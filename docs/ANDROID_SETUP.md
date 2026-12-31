# Android setup

FITBODY uses Capacitor 9 and the application ID `com.fitbody.app`. Firebase Authentication handles email/password and native Google sign-in. Firestore stores user profiles and membership. The Android package must be registered in the same Firebase project as the Web app.

## Firebase Console setup

1. Register or confirm the Android app with package `com.fitbody.app` in project `fitbody-3fdc6`.
2. Add SHA-1 and SHA-256 fingerprints for debug and release signing keys. Add the Play App Signing fingerprints before Play Store release.
3. Download the updated `google-services.json` and place it at `android/app/google-services.json`. This file is local configuration and is ignored by Git.
4. Enable Email/Password and Google in Firebase Authentication.
5. Register a Web app in the same project. Copy its public values into `.env.local` as `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID` and `VITE_FIREBASE_APP_ID`.
6. Create Cloud Firestore and deploy `firestore.rules` after reviewing the currently deployed rules.

Google Sign-In uses the native Firebase Authentication plugin. No Google Client Secret is stored in Android or in Vite variables. Missing SHA fingerprints or an outdated Google services file causes Google sign-in to fail at runtime.

## Standalone Android data

Android signs in with Firebase Authentication and stores the user profile and workout data in Firestore. It does not require `VITE_API_BASE_URL`, an Express server, Firebase Admin credentials, or PostgreSQL. FitWorld, legacy server TOTP, and cross-device session controls remain web/API features and are hidden in the standalone Android app.

Deploy the Firestore rules in `firestore.rules` after reviewing the currently active project rules. The app needs owner access to `users/{uid}/accountData/**`; membership remains read-only to clients. Do not replace active production rules without comparing the complete current rules first.

## Build

```powershell
npm install
npm run mobile:sync:android
npm run mobile:open:android
```

Use Android Studio with Android SDK Platform 37 and JDK 21. A local debug build can be produced with `android\gradlew.bat assembleDebug`.

## Emulator and device checks

- Register the debug signing fingerprints before testing Google sign-in.
- Confirm email verification, password reset, sign-out and app relaunch persistence.
- Confirm Firestore profile and workout records load and save for the signed-in user.
- Confirm one account cannot read or write another account's Firestore documents.
- Test Firestore Rules with the emulator or Rules Playground before deployment.
- A release build also needs release-key and Play App Signing fingerprints.
