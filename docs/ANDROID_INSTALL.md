# Install FITBODY on Android

## On an emulator

```powershell
$adb="C:\Users\admin\AppData\Local\Android\Sdk\platform-tools\adb.exe"
& $adb devices -l
& $adb install -r C:\Users\admin\Documents\GitHub\FITBODY\artifacts\android\fitbodyapp-debug.apk
& $adb shell monkey -p com.fitbody.app -c android.intent.category.LAUNCHER 1
```

## On a physical phone

1. Enable Developer options.
2. Enable USB debugging.
3. Connect the phone and accept the RSA fingerprint prompt.
4. Verify:

```powershell
adb devices -l
```

5. Install:

```powershell
adb install -r C:\Users\admin\Documents\GitHub\FITBODY\artifacts\android\fitbodyapp-debug.apk
```

Alternatively, copy the APK to the phone and open it with Files. Allow installation from that app only when the APK came from the verified FITBODY build artifact.

## App updates

Sync the web project and rebuild. Reinstall with `adb install -r`. Debug signing does not match release signing, so Play Store users must receive the signed release or AAB.
