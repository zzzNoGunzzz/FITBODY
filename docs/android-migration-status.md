# FITBODY Android migration status

The Android app uses Capacitor with application ID `com.fitbody.app`. React runs inside the Capacitor WebView and the native shell remains Java.

## Authentication implementation

- Firebase Email/Password registration and login are implemented in the shared client.
- Email verification and password reset use Firebase Auth email actions.
- Android Google sign-in uses the Capacitor Firebase Authentication plugin and then signs the WebView SDK into the same Firebase account.
- Firebase Auth persistence uses IndexedDB in the Capacitor WebView.
- Android sign-in and profile hydration do not call Express. Firebase Authentication identifies users directly.
- Android stores profile and membership at `users/{uid}` and workout state/history under `users/{uid}/accountData/**` in Firestore.
- Firestore Security Rules protect each user's documents and keep membership fields read-only to clients.
- FitWorld, legacy Express TOTP and server-side session controls are unavailable in the standalone Android app. Web/API routes remain separate.

## Build and runtime configuration still required

The ignored Google services file already in this checkout targets Firebase project `fitbody-3fdc6` and Android package `com.fitbody.app`; it contains two OAuth client entries. The separate file in the user's Downloads folder targets the same project and package but contains no OAuth clients. Keep the checkout file for local builds; verify its SHA-1/SHA-256 entries and enabled providers in Firebase Console before accepting Google sign-in on a device.

Android does not need an API host, Firebase Admin credentials, PostgreSQL, or `VITE_API_BASE_URL`. It does need Firebase Auth provider configuration and Firestore enabled with the reviewed rules from `firestore.rules`. Live Firebase sign-in, active Firestore rules, and physical-device acceptance still need to be verified in the target Firebase project.

## Data safety

Database migration `004_firebase_identity_and_realtime.sql` remains relevant to the separate web/API path. Android direct Firebase accounts do not link to legacy PostgreSQL records. Existing TOTP settings and records are not migrated into Firebase MFA by this client change.

## Validation

The Android client build verifies the bundled app compiles. Firebase project rules, account migration behavior, sign-in, Firestore sync, and sign-out still require a configured Firebase project and a real Android device to validate. On 2026-12-31, `npm test`, `npm run build`, `npm run mobile:sync:android`, `gradlew lintDebug`, `gradlew testDebugUnitTest`, and `gradlew assembleDebug` passed. No Android device or emulator was attached for instrumentation or live sign-in checks.
