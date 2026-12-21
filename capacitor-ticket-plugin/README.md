# HabitArc Android plugin

The [Android host](../android/README.md) links these Java sources and resources directly. Do not copy them to a second location or register a duplicate notification plugin.

- HabitArcTicketPlugin handles notification access, device snapshot sync and launcher pin requests.
- HabitArcDevice persists the active user's snapshot, owns alarms and dispatches immutable Done/Snooze actions to a private receiver.
- HabitDay calculates the local schedule, pending rows and snooze eligibility. Tests live in android/app/src/test.
- HabitArcWidget renders Today from that snapshot. No cloud credentials, notes or WebView execution are required for taps.

The web bridge in native-reminders.js reads queued actions before each snapshot update. It only acknowledges successfully persisted, superseded or definitively obsolete actions. Reboot and time changes rebuild alarms from local wall times.
