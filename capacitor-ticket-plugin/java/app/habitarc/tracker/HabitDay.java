package app.habitarc.tracker;

import java.time.*;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

// Pure device-local rules. The WebView may be gone when an alarm or a tap arrives.
final class HabitDay {
    static final long SNOOZE_MS = 10 * 60_000L;
    static final long CATCH_UP_MS = 3 * 60 * 60_000L;

    static JSONObject find(JSONObject state, String id) {
        JSONArray habits = state.optJSONArray("habits");
        if (habits != null) for (int i = 0; i < habits.length(); i++) {
            JSONObject h = habits.optJSONObject(i);
            if (h != null && id.equals(h.optString("id"))) return h;
        }
        return null;
    }

    static boolean scheduled(JSONObject h, LocalDate date) {
        if (h == null || date.toString().compareTo(h.optString("from")) < 0) return false;
        int bit = 1 << (date.getDayOfWeek().getValue() % 7);
        return (h.optInt("days") & bit) != 0;
    }

    static boolean complete(JSONObject state, JSONObject h, String day) {
        if (h.optJSONObject("completed") != null && h.optJSONObject("completed").optBoolean(day)) return true;
        JSONArray queue = state.optJSONArray("queue");
        if (queue != null) for (int i = 0; i < queue.length(); i++) {
            JSONObject event = queue.optJSONObject(i);
            if (event != null && h.optString("id").equals(event.optString("id"))
                    && day.equals(event.optString("day"))) return true;
        }
        return false;
    }

    static JSONObject widget(JSONObject state, LocalDate today) throws JSONException {
        JSONArray pending = new JSONArray();
        JSONArray habits = state.optJSONArray("habits");
        int done = 0;
        if (habits != null) for (int i = 0; i < habits.length(); i++) {
            JSONObject h = habits.getJSONObject(i);
            if (!scheduled(h, today)) continue;
            if (complete(state, h, today.toString())) done++;
            else pending.put(new JSONObject().put("id", h.getString("id")).put("name", h.getString("name")));
        }
        return new JSONObject().put("ready", state.optBoolean("ready")).put("day", today.toString())
            .put("done", done).put("total", done + pending.length()).put("pending", pending);
    }

    // Keep a delivered or snoozed alert across WebView syncs. Ordinary alarms use
    // local wall time (not a fixed 24h/7d interval), including after a DST change.
    static JSONObject plan(JSONObject state, JSONObject h, JSONObject previous,
                           ZonedDateTime now) throws JSONException {
        String time = h.optString("time");
        if (!state.optBoolean("enabled") || !time.matches("([01][0-9]|2[0-3]):[0-5][0-9]")) return null;
        LocalDate today = now.toLocalDate();
        LocalTime local = LocalTime.parse(time);
        long ms = now.toInstant().toEpochMilli();
        for (int offset = 0; offset <= 7; offset++) {
            LocalDate date = today.plusDays(offset);
            String day = date.toString();
            if (!scheduled(h, date) || complete(state, h, day)) continue;
            long at = date.atTime(local).atZone(now.getZone()).toInstant().toEpochMilli();
            if (previous != null && day.equals(previous.optString("day")) && time.equals(previous.optString("time"))) {
                if (previous.optBoolean("shown")) return previous;
                if (previous.optBoolean("snoozed")) at = previous.optLong("at");
                if (ms - at > CATCH_UP_MS) continue;
                return previous.put("at", at);
            }
            // Yesterday's notification occupies this habit's only alarm slot until
            // midnight. The rollover wake can arrive at or just after today's time.
            // Never reuse yesterday's token or apply catch-up to a new/edited alarm.
            boolean rollover = offset == 0 && previous != null && time.equals(previous.optString("time"))
                && today.minusDays(1).toString().equals(previous.optString("day"));
            if (at > ms || (rollover && ms - at <= CATCH_UP_MS))
                return new JSONObject().put("day", day).put("time", time).put("at", at);
        }
        return null;
    }

    static boolean tap(JSONObject state, String id, String day, String token,
                       boolean snooze, ZonedDateTime now) throws JSONException {
        JSONObject h = find(state, id);
        if (!state.optBoolean("ready") || !now.toLocalDate().toString().equals(day)
                || !scheduled(h, now.toLocalDate()) || complete(state, h, day)) return false;
        JSONObject alerts = state.optJSONObject("alerts");
        JSONObject alert = alerts == null ? null : alerts.optJSONObject(id);
        long ms = now.toInstant().toEpochMilli();
        if (snooze || !token.isEmpty()) {
            if (alert == null || !alert.optBoolean("shown") || !day.equals(alert.optString("day"))
                    || !token.equals(alert.optString("token"))) return false;
        }
        if (snooze) {
            if (!now.plusMinutes(10).toLocalDate().equals(now.toLocalDate())) return false;
            alert.put("shown", false).put("snoozed", true).put("at", ms + SNOOZE_MS);
        } else {
            state.getJSONArray("queue").put(new JSONObject().put("id", id).put("day", day)
                .put("at", ms).put("key", java.util.UUID.randomUUID().toString()));
        }
        return true;
    }
}
