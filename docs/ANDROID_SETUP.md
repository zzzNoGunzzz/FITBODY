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

## Backend setup

Android API requests use Firebase ID tokens. Set `VITE_API_BASE_URL` to the HTTPS origin of the running Express API before building. On the server configure `FIREBASE_PROJECT_ID`, `DATABASE_URL`, `AUTH_ENCRYPTION_KEY`, and `APP_ORIGIN`.

Firebase Admin credentials must be provided with Application Default Credentials or Workload Identity. For a server outside Google Cloud, set `GOOGLE_APPLICATION_CREDENTIALS` to a service-account file stored outside this repository. Never put service-account keys in Android assets, `local.properties`, or source control.

The application keeps workout and FitWorld records in PostgreSQL. Firebase UID is linked to an existing user record only after Firebase confirms the email. Existing database rows are preserved by migration `004_firebase_identity_and_realtime.sql`.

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
- Confirm a Firebase bearer token reaches the API and a missing token is rejected.
- Test Firestore Rules with the emulator or Rules Playground before deployment.
- A release build also needs release-key and Play App Signing fingerprints.
