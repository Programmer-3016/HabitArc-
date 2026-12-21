package app.habitarc.tracker;

import android.app.*;
import android.appwidget.AppWidgetManager;
import android.content.*;
import android.net.Uri;
import android.os.Build;
import android.util.Log;
import android.widget.RemoteViews;
import java.time.*;
import java.util.*;
import java.util.concurrent.Executors;
import java.util.concurrent.Executor;
import org.json.*;

public final class HabitArcDevice {
    private static final String CHANNEL = "habitarc_exact_reminders";
    private static final String WAKE = "app.habitarc.tracker.REFRESH";
    private static final String DONE = "app.habitarc.tracker.DONE";
    private static final String LATER = "app.habitarc.tracker.SNOOZE";
    private static final int FLAGS = PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT;
    private static final Executor WORK = Executors.newSingleThreadExecutor();

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences("habitarc_device", Context.MODE_PRIVATE);
    }

    private static JSONObject load(Context c) {
        try {
            return new JSONObject(prefs(c).getString("data", "{}"));
        } catch (JSONException e) {
            return new JSONObject();
        }
    }

    static synchronized JSONObject widgetState(Context c) {
        try {
            return HabitDay.widget(load(c), LocalDate.now());
        } catch (JSONException e) {
            return new JSONObject();
        }
    }

    static PendingIntent openIntent(Context c) {
        Intent launch = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
        return PendingIntent.getActivity(c, 0, launch.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP
            | Intent.FLAG_ACTIVITY_CLEAR_TOP), FLAGS);
    }

    private static PendingIntent action(Context c, JSONObject state, String command,
                                        String id, String day, String token) {
        // A stale action must not be reused for a different day, user or habit.
        Uri uri = new Uri.Builder().scheme("habitarc").authority("device")
            .appendPath(state.optString("epoch")).appendPath(id).appendPath(day)
            .appendQueryParameter("token", token).build();
        Intent i = new Intent(c, Receiver.class).setAction(command).setData(uri);
        return PendingIntent.getBroadcast(c, 0, i, FLAGS);
    }

    static synchronized PendingIntent doneIntent(Context c, String id, String day) {
        return action(c, load(c), DONE, id, day, "");
    }

    static void channel(Context c) {
        NotificationChannel channel = new NotificationChannel(CHANNEL, "Habit reminders",
            NotificationManager.IMPORTANCE_HIGH);
        channel.setDescription("Check in or snooze a scheduled habit");
        channel.enableVibration(true);
        c.getSystemService(NotificationManager.class).createNotificationChannel(channel);
    }

    static boolean allowed(Context c) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        NotificationChannel channel = nm.getNotificationChannel(CHANNEL);
        return nm.areNotificationsEnabled() && (channel == null || channel.getImportance() != NotificationManager.IMPORTANCE_NONE);
    }

    static boolean exact(Context c) {
        return Build.VERSION.SDK_INT < 31 || c.getSystemService(AlarmManager.class).canScheduleExactAlarms();
    }

    private static Notification.Builder builder(Context c, String title, String message) {
        channel(c);
        return new Notification.Builder(c, CHANNEL)
            .setContentTitle(title).setContentText(message)
            .setSmallIcon(R.drawable.ic_stat_habitarc).setColor(0xFF0E8F63)
            .setCategory(Notification.CATEGORY_REMINDER)
            .setVisibility(Notification.VISIBILITY_PRIVATE)
            .setContentIntent(openIntent(c)).setAutoCancel(true);
    }

    private static Notification.Builder ticket(Context c, String name, String time, String message) {
        RemoteViews view = new RemoteViews(c.getPackageName(), R.layout.notification_time_ticket);
        view.setTextViewText(R.id.buddy_ai_name, name);
        view.setTextViewText(R.id.buddy_time, time);
        view.setTextViewText(R.id.buddy_message, message);
        return builder(c, name + " · " + time, message)
            .setStyle(new Notification.DecoratedCustomViewStyle()).setCustomBigContentView(view);
    }

    static void test(Context c, String name) {
        String time = LocalTime.now().withSecond(0).withNano(0).toString();
        c.getSystemService(NotificationManager.class).notify("test", 0,
            ticket(c, name, time, "Your HabitArc reminders are ready.").build());
    }

    // The WebView has no browser notification service for while-open summaries.
    static synchronized boolean summary(Context c, String owner, String day, String kind,
                                        String title, String body) {
        if (owner.isEmpty() || !owner.equals(load(c).optString("owner")) ||
            !LocalDate.now().toString().equals(day) || !allowed(c) ||
            !("planner".equals(kind) || "tasks".equals(kind) || "weekly".equals(kind))) return false;
        Notification n = builder(c, title, body).setOnlyAlertOnce(true)
            .setStyle(new Notification.BigTextStyle().bigText(body)).build();
        c.getSystemService(NotificationManager.class).notify(kind, 2, n);
        return true;
    }

    private static void show(Context c, JSONObject state, JSONObject h,
                             JSONObject alert, ZonedDateTime now) throws JSONException {
        String id = h.getString("id"), day = alert.getString("day");
        String token = UUID.randomUUID().toString();
        Notification.Builder b = ticket(c, state.optString("aiName", "ARC"),
            alert.getString("time"), "Time for " + h.getString("name"));
        b.addAction(new Notification.Action.Builder(null, "Done", action(c, state, DONE, id, day, token)).build());
        if (now.plusMinutes(10).toLocalDate().equals(now.toLocalDate())) {
            b.addAction(new Notification.Action.Builder(null, "Snooze 10 min",
                action(c, state, LATER, id, day, token)).build());
        }
        b.setTimeoutAfter(now.toLocalDate().plusDays(1).atStartOfDay(now.getZone()).toInstant().toEpochMilli()
            - now.toInstant().toEpochMilli());
        c.getSystemService(NotificationManager.class).notify(id, 1, b.build());
        alert.put("shown", true).put("token", token);
    }

    static void requestRefresh(Context c) {
        c.sendBroadcast(new Intent(c, Receiver.class).setAction(WAKE));
    }

    private static PendingIntent wake(Context c, int request) {
        return PendingIntent.getBroadcast(c, request,
            new Intent(c, Receiver.class).setAction(WAKE), FLAGS);
    }

    // One next wake-up for all habits. The inexact backup survives revocation
    // of the exact-alarm special access. Delivered alerts cannot fire twice.
    private static void schedule(Context c, long at, boolean precise) {
        AlarmManager alarms = c.getSystemService(AlarmManager.class);
        PendingIntent fallback = wake(c, 0), primary = wake(c, 1);
        if (at == 0) alarms.cancel(fallback);
        else alarms.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, fallback);
        if (at != 0 && precise && exact(c)) {
            try {
                alarms.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, primary);
                return;
            } catch (SecurityException ignored) { /* Access changed while scheduling. */ }
        }
        alarms.cancel(primary);
    }

    private static int refresh(Context c, JSONObject state, ZonedDateTime now, boolean signal) throws JSONException {
        JSONObject prior = state.optJSONObject("alerts");
        JSONObject alerts = new JSONObject();
        JSONArray habits = state.optJSONArray("habits");
        long next = Long.MAX_VALUE;
        if (allowed(c) && habits != null && state.optBoolean("enabled")) {
            for (int i = 0; i < habits.length(); i++) {
                JSONObject h = habits.getJSONObject(i);
                String id = h.getString("id");
                JSONObject alert = HabitDay.plan(state, h, prior == null ? null : prior.optJSONObject(id), now);
                if (alert == null) continue;
                if (!alert.optBoolean("shown")) {
                    long at = alert.getLong("at");
                    if (at <= now.toInstant().toEpochMilli()) {
                        try {
                            show(c, state, h, alert, now);
                        } catch (SecurityException ignored) { continue; }
                    } else next = Math.min(next, at);
                }
                alerts.put(id, alert);
            }
        }
        if (prior != null) {
            Iterator<String> ids = prior.keys();
            while (ids.hasNext()) {
                String id = ids.next();
                if (!alerts.has(id) || !alerts.getJSONObject(id).optBoolean("shown"))
                    c.getSystemService(NotificationManager.class).cancel(id, 1);
            }
        }
        state.put("alerts", alerts);
        SharedPreferences.Editor write = prefs(c).edit().putString("data", state.toString());
        if (signal) write.putString("action", UUID.randomUUID().toString());
        if (!write.commit()) throw new IllegalStateException("Could not save device state");
        boolean widget = AppWidgetManager.getInstance(c).getAppWidgetIds(
            new ComponentName(c, HabitArcWidget.class)).length > 0;
        long midnight = now.toLocalDate().plusDays(1).atStartOfDay(now.getZone()).toInstant().toEpochMilli();
        long at = alerts.length() > 0 || widget ? Math.min(midnight, next) : 0;
        schedule(c, at, alerts.length() > 0);
        HabitArcWidget.refresh(c);
        return alerts.length();
    }

    static synchronized JSONArray actions(Context c, String owner) {
        JSONObject state = load(c);
        JSONArray queue = state.optJSONArray("queue");
        return !owner.isEmpty() && owner.equals(state.optString("owner")) && queue != null
            ? queue : new JSONArray();
    }

    static synchronized void clear(Context c) {
        prefs(c).edit().clear().apply();
        schedule(c, 0, false);
        c.getSystemService(NotificationManager.class).cancelAll();
        HabitArcWidget.refresh(c);
    }

    static synchronized int sync(Context c, String owner, String name, boolean enabled,
                                 JSONArray habits, JSONArray acknowledged) throws JSONException {
        JSONObject state = load(c);
        if (owner.isEmpty()) throw new IllegalArgumentException("Missing account");
        if (!owner.equals(state.optString("owner"))) {
            clear(c);
            state = new JSONObject().put("epoch", UUID.randomUUID().toString()).put("owner", owner)
                .put("ready", true).put("queue", new JSONArray());
        }
        // A concurrent tap between readActions and syncTickets must survive.
        Set<String> ack = new HashSet<>();
        for (int i = 0; i < acknowledged.length(); i++) ack.add(acknowledged.getString(i));
        JSONArray queue = state.getJSONArray("queue");
        for (int i = queue.length() - 1; i >= 0; i--) {
            if (ack.contains(queue.getJSONObject(i).getString("key"))) queue.remove(i);
        }
        state.put("habits", habits).put("aiName", name).put("enabled", enabled);
        return refresh(c, state, ZonedDateTime.now(), false);
    }

    private static synchronized void receive(Context c, Intent intent) throws JSONException {
        JSONObject state = load(c);
        ZonedDateTime now = ZonedDateTime.now();
        String command = intent.getAction();
        boolean signal = false;
        if (DONE.equals(command) || LATER.equals(command)) {
            Uri uri = intent.getData();
            if (uri == null || uri.getPathSegments().size() != 3) return;
            List<String> path = uri.getPathSegments();
            if (!path.get(0).equals(state.optString("epoch"))) return;
            String token = uri.getQueryParameter("token");
            boolean later = LATER.equals(command);
            if (token == null || !HabitDay.tap(state, path.get(1), path.get(2), token, later, now)) {
                HabitArcWidget.refresh(c);
                return;
            }
            signal = !later;
        }
        refresh(c, state, now, signal);
    }

    public static final class Receiver extends BroadcastReceiver {
        @Override public void onReceive(Context context, Intent intent) {
            String action = intent.getAction();
            if (!WAKE.equals(action) && !DONE.equals(action) && !LATER.equals(action)
                    && !Intent.ACTION_BOOT_COMPLETED.equals(action)
                    && !Intent.ACTION_TIME_CHANGED.equals(action) && !Intent.ACTION_TIMEZONE_CHANGED.equals(action)
                    && !Intent.ACTION_DATE_CHANGED.equals(action) && !Intent.ACTION_MY_PACKAGE_REPLACED.equals(action)
                    && !AlarmManager.ACTION_SCHEDULE_EXACT_ALARM_PERMISSION_STATE_CHANGED.equals(action)) return;
            PendingResult result = goAsync();
            Context app = context.getApplicationContext();
            WORK.execute(() -> {
                try {
                    receive(app, intent);
                } catch (JSONException | RuntimeException error) {
                    Log.e("HabitArc", "Could not update reminders", error);
                } finally {
                    result.finish();
                }
            });
        }
    }
}
