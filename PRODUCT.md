# Product

<!-- impeccable:product-schema 1 -->

## Platform

android

## Users

Home exercisers at all fitness levels, people motivated by game-like progression, and people who want to work out or play with friends. The user confirmed that all three audiences are important.

## Product Purpose

FITBODY combines at-home workout planning and tracking with camera-based movement analysis and a social 3D game world. Success means users can plan and record real workouts, understand camera-based rep feedback, and join FitWorld activities without losing their account data.

## Positioning

FITBODY pairs on-device MediaPipe pose analysis with a persistent workout account and a multiplayer virtual world that includes fitness challenges and mini-games.

## Operating Context

The primary requested experience is an Android phone app, used for workouts and social play. Account synchronization and FitWorld multiplayer require a network connection. Camera analysis requires camera permission and a supported device. The repository also contains an iOS Capacitor project.

## Capabilities and Constraints

- The client is React 18 and Vite, wrapped with Capacitor 9; the server is Node.js/Express with PostgreSQL.
- Account flows include email/password registration and login, email verification, Google OAuth, TOTP two-factor authentication, profile/account data, and server-side sessions.
- Workout features include plans, exercise history, camera-based MediaPipe pose analysis, supported-exercise analyzers, and manual/timed tracking when an analyzer is unavailable.
- FitWorld uses Three.js, online rooms, multiplayer clients, and mini-games. Hosted native clients currently use REST fallback unless a dedicated WebSocket endpoint is configured.
- The UnityAvatar project is a separate WebGL build; Unity as a native library is not integrated.
- Android Google OAuth opens in a system Custom Tab and returns through a short-lived, single-use deep-link handoff; email/password and iOS continue to use their existing web session flows.
- Android Back is handled across open overlays and app sections. Camera inference, FitWorld rendering/presence polling, and background audio respond to native app lifecycle events.
- Android application ID is `com.fitbody.app`, version code is `1`, and version name is `1.0`. Production signing credentials and Play Store declarations must be supplied and verified by the owner.
- The project has no microphone or push-notification feature configured; do not request those permissions without a verified need.

## Brand Commitments

- Product name: FITBODY.
- The requested experience is modern, premium, youthful, and fitness-plus-gaming, while preserving existing product behavior and real backend data.

## Evidence on Hand

- Existing implementation: `src/App.jsx`, `src/WorkoutCamera.jsx`, `src/poseEngine.js`, `src/fitworld/`, `server/`, `android/`, `ios/`, and `README.md`.
- The repository includes workout, pose-analysis, music, planning, reminder, FitWorld, and backend test files. No user-provided privacy policy, production signing key, or Play Store declaration was verified.

## Product Principles

- Preserve existing accounts, backend contracts, and working features.
- Be honest about pose confidence and repetition tracking; never fabricate AI results.
- Make workout and FitWorld flows usable with touch on Android phones.
- Request only permissions required by a feature and explain their purpose.
- Keep camera, audio, and 3D resources bounded to the active experience.

## Accessibility & Inclusion

Use touch-first controls with sufficiently large targets, respect system safe areas and reduced-motion preferences, and keep camera setup guidance and workout feedback readable on phone screens.
