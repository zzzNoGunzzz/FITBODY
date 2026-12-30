# Android testing

## Automated tests

Run all available repository checks:

```powershell
npm.cmd test
npm.cmd run build
npm.cmd run mobile:sync:android
.\android\gradlew.bat -p android lintDebug
.\android\gradlew.bat -p android testDebugUnitTest
```

Run on a connected emulator or device:

```powershell
adb devices -l
.\android\gradlew.bat -p android connectedDebugAndroidTest
```

## Manual acceptance matrix

| Area | Expected result |
|---|---|
| Startup | App opens without crash |
| Login | Firebase email/password sign-in succeeds and the ID token authorizes the API |
| Email verification | Unverified email is blocked and the verification link updates the account state |
| Google sign-in | Native Google account picker signs the Android WebView into Firebase |
| Password reset | Firebase sends a password reset email without exposing account existence |
| 2FA | Existing TOTP challenge is required after Firebase sign-in |
| Session | Firebase session restores after relaunch and sign-out clears local auth state |
| Dashboard | Real account data loads |
| Camera | Permission is requested only when camera is opened |
| Pose AI | Pose model loads; no fake rep result |
| Workout | Reps count from real movement and form checks |
| Music | Play/pause remains single-instance |
| FitWorld | Correct room/screen opens; no unwanted auto-join |
| Game | Existing room rules remain authoritative |
| Background | Camera/model, audio and 3D polling suspend |
| Resume | Only required systems restart |
| Back | Back closes overlays and navigates without loops |
| Network | Offline state appears and retry can recover |

Automated PASS is not a substitute for device acceptance. OAuth, camera, audio and FitWorld require real credentials, permissions and a supported device/emulator.
