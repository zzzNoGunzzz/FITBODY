# Android build

## Install and sync

```powershell
cd C:\Users\admin\Documents\GitHub\FITBODY
npm install
npm run mobile:sync:android
```

This builds Vite production assets and copies them into `android/app/src/main/assets/public`.

## Debug APK

Use JDK 21:

```powershell
$env:JAVA_HOME="C:\Program Files\Eclipse Adoptium\jdk-21.0.13.10002-hotspot"
$env:Path="$env:JAVA_HOME\bin;$env:Path"
cd C:\Users\admin\Documents\GitHub\FITBODY\android
.\gradlew.bat assembleDebug
```

Expected output:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

Copy to the distribution folder:

```powershell
Copy-Item android\app\build\outputs\apk\debug\app-debug.apk artifacts\android\fitbodyapp-debug.apk -Force
```

## Android checks

```powershell
cd C:\Users\admin\Documents\GitHub\FITBODY\android
.\gradlew.bat lintDebug
.\gradlew.bat testDebugUnitTest
.\gradlew.bat connectedDebugAndroidTest
```

Use `-r` when reinstalling a newer APK build.
