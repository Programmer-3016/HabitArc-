# HabitArc Android — local development build

This is a Capacitor host for the same HabitArc web screens plus the local reminder and home-screen widget plugin. A Vercel deploy does not install it. Chrome’s PWA and the APK have different storage and permissions. Guest data does not transfer between them.

## Build a debug APK

Use JDK 21, Node 22, Gradle 8.11.1, Android SDK Platform 36 and Build Tools 35.0.0 ([AGP compatibility](https://developer.android.com/build/releases/agp-8-10-0-release-notes)). Set `ANDROID_HOME` or point `sdk.dir` in `android/local.properties` at your SDK. From the repository root:

```sh
npm ci
node android/web-assets.mjs
gradle -p android :app:testDebugUnitTest
gradle -p android :app:assembleDebug
```

Gradle runs the web asset check automatically. Output: `android/app/build/outputs/apk/debug/app-debug.apk`. For a connected development device, use `gradle -p android :app:installDebug`. No release keys or publication are configured.

**Use Gradle, not `npx cap copy` or `npx cap sync`.** The repository root is not a safe public assets folder. Gradle copies only allowed web shell files and app artwork into its build directory. The Android-only files in `app/src/main/assets` set the local origin and keep PWA registration inactive. Plugin sources and resources come directly from `../capacitor-ticket-plugin`. To include a new front-end module, add its path to the service worker’s `SHELL_ASSETS` and verify the asset list.

## Using the Android features

1. Sign in on the Android build (including anonymous guest after online setup). Enable Scheduled Reminders in Settings and give a habit a reminder time. Only scheduled, unfinished habits with a time qualify. Android notification permission and optional exact-alarm access are independent. Without the latter Android may batch or delay alarms.
2. Expand the notification for **Done** and **Snooze 10 min**. Snooze is offered only when the retry falls on the same local day. A pending alert more than three hours late is skipped. No server cron is needed for these alarms. System force-stop is different from swiping away the app: reopen after a force-stop.
3. Use **Settings → App & Device Health → Add widget** or long-press the home screen and choose **Widgets → HabitArc Today**. Habit names are visible on the launcher. Resize for more rows; Next pages through remaining habits.
4. A Done tap updates the local device snapshot immediately. Reopening HabitArc imports queued check-ins into the same user's history, using the original tap date. Normal cloud sync runs from the app, not the widget. Changes from another device require opening and syncing the app. Signing out, deleting an account or resetting clears the device snapshot.

## Device checks before distribution

- Start in guest mode, add two habits scheduled for today, enable reminders and allow notifications. Swipe the app out of recents. Reopen the app after a system force-stop.
- Add HabitArc Today from the launcher's Widgets menu. Mark a habit done and verify progress inside the widget and app. Undo from Today and check the widget.
- Test Snooze and Done on the other reminder. Retest after a reboot, time-zone change, day boundary, account switch, offline and denied notification or exact alarm access. Android battery management may delay reminders.

- After editing or deleting a timed habit, check the widget immediately and confirm the old reminder no longer fires. Also test a midnight habit after leaving yesterday’s notification untouched.
- Morning Plan, Task Digest and Weekly Summary use Android notifications while the app is open. Only timed habit alerts run in the background.

Bundled pages use `https://localhost`. The APK uses CapacitorHttp for the three JSON POST endpoints (ARC, League and account deletion) on `https://habit-arc.vercel.app`. Browser builds keep same-origin fetch and streaming. Firebase modules and server features require connectivity. Native Google sign-in still needs configuration; verify sign-in, API access and alarm delivery on physical devices before release.
