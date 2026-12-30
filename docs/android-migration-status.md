# FITBODY Android migration status

The Android app uses Capacitor with application ID `com.fitbody.app`. React runs inside the Capacitor WebView and the native shell remains Java.

## Authentication implementation

- Firebase Email/Password registration and login are implemented in the shared client.
- Email verification and password reset use Firebase Auth email actions.
- Android Google sign-in uses the Capacitor Firebase Authentication plugin and then signs the WebView SDK into the same Firebase account.
- Firebase Auth persistence uses IndexedDB in the Capacitor WebView.
- API requests carry Firebase ID tokens. A backend Firebase Admin SDK verifier links verified Firebase UIDs with existing PostgreSQL records.
- Existing PostgreSQL workout, FitWorld and TOTP records remain in place.
- Firestore Security Rules protect `users/{uid}` and keep membership fields read-only to clients.

## Build and runtime configuration still required

The repository has the Android app registration for Firebase project `fitbody-3fdc6`. The local Google services file reports no OAuth clients. Firebase Console setup is still needed for the Web app configuration, enabled providers, Android SHA-1/SHA-256 fingerprints and a refreshed `google-services.json`.

The API host must supply Firebase Admin Application Default Credentials and a PostgreSQL database. Android release builds must set `VITE_API_BASE_URL` to that HTTPS backend before bundling. These external cloud settings are not available in this checkout, so live authentication and production backend access have not been verified here.

## Data safety

Database migration `004_firebase_identity_and_realtime.sql` adds the Firebase UID mapping and one-time WebSocket tickets. It does not delete or rewrite existing account data. A Firebase account with the same verified email can be linked to its legacy PostgreSQL profile. Existing Argon2 hashes are kept but are not imported into Firebase, so legacy users must create a Firebase password.

## Validation

Node tests verify Firebase UID linking, duplicate rejection, token-based API request construction, membership expiry behavior, and rejection of API calls without Firebase credentials. A cloud sign-in, Firestore Rules emulator run, Android device test, and production database migration require the Firebase project and signing configuration described above.
