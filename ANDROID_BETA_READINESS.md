# HabitArc — Android / Play Store Release Gate

Status: **PWA plus Android development host, NOT a Play Store-ready Android package.**
Owner must review this checklist before publishing.

## Implemented in this update
- Existing five-tab PWA remains intact; new features live inside current pages.
- Full JSON archive export, validation preview, and same-account **merge-only** restore; existing IDs skip conflicts rather than overwrite. Backups are unencrypted.
- Universal Search (habits, tasks, local notes) + Ctrl/⌘+K shortcut and explicit Quick Capture.
- Collapsible monthly calendar in Plan → My Day.
- Deterministic ARC Consistency Shield in Insights, with approved two-minute reset tasks.
- Opt-in Task Deadline Digest and Morning Plan notifications **only while the app runs**. Tasks have a due *date* (not time); this is a digest, not a timed alarm.
- Device diagnostics in Settings (permissions, service worker, storage state).
- PWA manifest shortcuts for Dashboard, My Day, New Task and ARC AI; existing service-worker offline shell updated.

## Must complete before public Android release
1. **Firebase configuration**: Deploy and audit owner-scoped Firestore/Storage rules; enable Cloud Storage billing and media CORS only after cost and security review. Test two accounts and two Android devices. Confirm no cross-account data leakage.
2. **Data recovery**: Export, compare and restore photos/voice, focus, tasks, habits and completion history; exercise offline/signed-in transitions, account changes, quota exceeded and partially completed imports. Never clear real device data during a test.
3. **Native build**: [Android build and test instructions](android/README.md). Validate the debug build, sign-in, server-backed features and offline launch before configuring release signing or publishing.
4. **API policy**: New Play Store apps and updates must target Android 16 **API 36** or higher as of Nov 2026 (except stated platform-specific exemptions). Check current policy before release:
   https://support.google.com/googleplay/android-developer/answer/11926878
5. **Privacy & deletion**: Self-service in-app **Delete Account & Cloud Data** (`Settings.html` + `/api/account-delete`) and the structured [Privacy & Data Deletion Policy](privacy.html) are now implemented across Auth, Firestore, Storage, League/Squads, and local storage. Before public Play Store submission, add the final publisher contact email/address to `privacy.html` and submit the Play Console Data Safety form:
   https://support.google.com/googleplay/android-developer/answer/10144311
   https://support.google.com/googleplay/android-developer/answer/13327111
6. **Reliable background reminders**: An opt-in daily Android Web Push digest is now wired through a browser subscription, VAPID, secure Vercel cron and Firebase Admin backend. **Actual delivery is not active until the Firebase service account is configured in Vercel**, and Hobby cron timing is approximate (08:30–09:30 IST). Precise per-deadline alarms and multi-time-zone retries still require a stronger scheduler/native Android setup. See `PUSH_SETUP.md`.
7. **Native widget and alarms**: Android has an AppWidgetProvider and local habit reminders with Done and 10-minute snooze. These are independent of the Web Push digest. Verify on-device delivery, widget updates, account isolation, time changes and reboot recovery before release.
8. **Test matrix**: Check 320/360/390/412px portrait, landscape, light/dark, low-memory Android WebView/Chrome, keyboard open, slow/offline links, permission denial, service-worker upgrade, and screen reader.
9. **Publication**: Product screenshots, app store text, age/content declarations, signing, crash monitoring, Android 16KB-page-size if native libraries are used, and Play Console review are pending.

## Safe revert
This feature bundle lives in **PR #16** (or the assigned feature PR), branched from commit \`cc4ad8c3a1d4a54a77ef14ce309aa47eff3974c3\`.
A reverse commit/PR can revert the source changes without deleting user-stored data. **Do not automatically delete imported local notes or tasks during a code revert.** After any revert, verify the Vercel deployment and wait for the PWA service worker to update before judging live UI.
