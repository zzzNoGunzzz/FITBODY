# Android release and signing

## Before release

Confirm the owner has:

- The final Google Play application package ID.
- A verified privacy policy URL.
- Firebase Authentication providers and production Web app config.
- Android release and Play App Signing SHA fingerprints in Firebase.
- Production API, Firebase Admin and PostgreSQL configuration.
- A release keystore owned and backed up by the release team.
- Data safety and account deletion declarations matching actual app behavior.

Do not create a privacy policy or signing credential on behalf of the owner. Never enter keystore passwords or Firebase service-account credentials into source files or chat.

## Keystore

Create or obtain the release keystore outside the repository. Keep backup copies in an access-controlled location.

Configure release signing through environment variables or the local Gradle properties, never with passwords committed to Git.

## Android App Bundle

After verifying the production configuration:

```powershell
$env:JAVA_HOME="C:\Program Files\Eclipse Adoptium\jdk-21.0.13.10002-hotspot"
$env:Path="$env:JAVA_HOME\bin;$env:Path"
cd C:\Users\admin\Documents\GitHub\FITBODY\android
.\gradlew.bat bundleRelease
```

The bundle is written below `android/app/build/outputs/bundle/release/`.

A release build must use:

- `com.fitbody.app` only after owner confirmation.
- `targetSdk 37` or the API level required by Google Play at submission time.
- Production HTTPS API endpoint.
- Firebase Google sign-in verified with the Play App Signing certificate.
- No debug endpoint or debug-only secret.

Google Play upload verification can then be completed by the owner from Play Console.
