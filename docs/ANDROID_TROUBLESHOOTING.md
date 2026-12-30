# Android troubleshooting

## Gradle uses the wrong Java

Check:

```powershell
java -version
$env:JAVA_HOME
```

Set JDK 21 in the current PowerShell session:

```powershell
$env:JAVA_HOME="C:\Program Files\Eclipse Adoptium\jdk-21.0.13.10002-hotspot"
$env:Path="$env:JAVA_HOME\bin;$env:Path"
```

The project daemon toolchain is configured for Java 21.

## SDK location

If Gradle reports SDK missing, set `android/local.properties`:

```text
sdk.dir=C:\\Users\\<WindowsUser>\\AppData\\Local\\Android\\Sdk
```

Do not commit this file.

## ADB offline or missing

```powershell
adb kill-server
adb start-server
adb devices -l
```

If only an offline emulator remains, stop that emulator instance, start it again, and wait for `sys.boot_completed=1`.

## Emulator has low graphics compatibility

Use:

```powershell
emulator.exe -avd <AVD_NAME> -gpu swiftshader_indirect
```

Only use `-read-only` when another instance of the same AVD is not active.

## Camera permission

The app declares camera as optional hardware. Emulator/device camera settings must allow camera access for the app. Revoked permissions are handled at the camera entry point rather than by requesting permission at startup.

## Firebase Google sign-in fails

Verify all of the following:

- Email/Password and Google providers are enabled in Firebase Authentication.
- `com.fitbody.app` and the current Firebase project match the Android registration.
- Debug, release, and Play App Signing SHA-1 and SHA-256 fingerprints are registered.
- `android/app/google-services.json` was downloaded after the fingerprint changes.
- The Web app config values are present in `.env.local` before building.
- `FirebaseAuthentication` is configured with the Google provider in Capacitor.

If the error says the OAuth client is missing, refresh the Android Firebase configuration after registering the signing fingerprints.
