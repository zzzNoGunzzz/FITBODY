# Android setup on Windows

## Required software

1. Install Android Studio with Android SDK, Android SDK Platform 37 and Android Emulator.
2. Install JDK 21. A compatible JDK is Eclipse Temurin 21 or Android Studio's compatible JBR.
3. Install Node.js 22 or newer and npm.
4. Use Git only for source control; it is not required to build the app.

Set `JAVA_HOME` for the current PowerShell session:

```powershell
$env:JAVA_HOME="C:\Program Files\Eclipse Adoptium\jdk-21.0.13.10002-hotspot"
$env:Path="$env:JAVA_HOME\bin;$env:Path"
java -version
```

The Android SDK is normally at:

```text
C:\Users\<WindowsUser>\AppData\Local\Android\Sdk
```

`android/local.properties` is local machine configuration and must not be committed.

## Open the project

```powershell
cd C:\Users\<WindowsUser>\Documents\GitHub\FITBODY
npm install
npm run mobile:open:android
```

In Android Studio, open the `android/` folder and allow Gradle sync. The project uses JDK 21 for compilation and Lint.

## Emulator

1. Android Studio -> Device Manager -> Create Device.
2. Choose a phone profile and API 37 system image.
3. Start the emulator.
4. Verify:

```powershell
C:\Users\<WindowsUser>\AppData\Local\Android\Sdk\platform-tools\adb.exe devices -l
```

The state must be `device`, not `offline`.

## Backend

Set `VITE_API_BASE_URL` to your deployed backend URL before building. Android has no default backend URL. Configure `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL`, `DATABASE_URL` and `AUTH_ENCRYPTION_KEY` on the server. Never place secrets in Android source or `local.properties`.
