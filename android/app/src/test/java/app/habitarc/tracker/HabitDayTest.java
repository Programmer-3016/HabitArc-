package app.habitarc.tracker;
import org.json.JSONObject;
import org.json.JSONArray;
import java.time.*;
import static org.junit.Assert.*;

public final class HabitDayTest {
    @org.junit.Test public void weeklyCheckInAndSnooze() throws Exception {
        ZonedDateTime now = ZonedDateTime.of(2026,12,21,7,0,0,0,ZoneId.of("Asia/Kolkata"));
        LocalDate d=now.toLocalDate();
        String day=d.toString();
        JSONObject h=new JSONObject().put("id","r").put("days",2).put("from",day).put("name","Read").put("time","08:00");
        JSONObject s=new JSONObject().put("habits",new JSONArray().put(h)).put("ready",true).put("enabled",true)
                .put("queue",new JSONArray()).put("alerts",new JSONObject());
        assertTrue("widget today total", HabitDay.widget(s,d).getInt("total")==1);
        assertTrue("not until start date", HabitDay.widget(s,d.minusWeeks(1)).getInt("total")==0);
        assertTrue("rest date", HabitDay.widget(s,d.plusDays(1)).getInt("total")==0);
        assertTrue("widget pending", HabitDay.widget(s,d).getJSONArray("pending").length()==1);
        JSONObject alarm=HabitDay.plan(s,h,null,now);
        assertTrue("wall time", alarm.getLong("at")==now.plusHours(1).toInstant().toEpochMilli());
        assertTrue("no retroactive", HabitDay.plan(s,h,null,now.plusHours(2)).getString("day").equals(d.plusWeeks(1).toString()));
        assertTrue("within catchup", HabitDay.plan(s,h,alarm,now.plusHours(2)).getString("day").equals(day));
        assertTrue("stale catchup", HabitDay.plan(s,h,alarm,now.plusHours(5)).getString("day").equals(d.plusWeeks(1).toString()));
        alarm.put("shown",true).put("token","nonce");
        s.getJSONObject("alerts").put("r",alarm);
        ZonedDateTime tapped=now.plusHours(1);
        assertTrue("stale notification token", !HabitDay.tap(s,"r",day,"wrong",false,tapped));
        assertTrue("cross-midnight snooze", !HabitDay.tap(s,"r",day,"nonce",true,tapped.withHour(23).withMinute(56)));
        assertTrue("snooze", HabitDay.tap(s,"r",day,"nonce",true,tapped));
        assertTrue("duplicate snooze ignored", !HabitDay.tap(s,"r",day,"nonce",true,tapped));
        assertTrue("snooze persisted", HabitDay.plan(s,h,alarm,tapped.plusMinutes(2)).getLong("at")==tapped.plusMinutes(10).toInstant().toEpochMilli());
        assertTrue("stale widget", !HabitDay.tap(s,"r",day,"",false,tapped.plusDays(1)));
        assertTrue("widget done", HabitDay.tap(s,"r",day,"",false,tapped));
        assertTrue("duplicate done", !HabitDay.tap(s,"r",day,"",false,tapped));
        assertTrue("queued once", s.getJSONArray("queue").length()==1);
        assertTrue("widget progress", HabitDay.widget(s,d).getInt("done")==1);
        assertTrue("pending cleared", HabitDay.widget(s,d).getJSONArray("pending").length()==0);
        assertTrue("snooze cancelled", HabitDay.plan(s,h,alarm,tapped).getString("day").equals(d.plusWeeks(1).toString()));
        s.put("enabled",false);
        assertTrue("opt out", HabitDay.plan(s,h,null,tapped)==null);
        s.put("enabled",true).put("queue",new JSONArray());
        alarm.put("shown",true).put("token","new");
        assertTrue("notification done", HabitDay.tap(s,"r",day,"new",false,tapped));
        assertTrue("duplicate action", !HabitDay.tap(s,"r",day,"new",false,tapped));
        s.put("queue",new JSONArray());
    }

    @org.junit.Test public void midnightRolloverReplacesYesterdayOnlyOnce() throws Exception {
        ZonedDateTime midnight = ZonedDateTime.of(2026,12,22,0,0,0,0,ZoneId.of("Asia/Kolkata"));
        JSONObject habit = new JSONObject().put("id","r").put("days",127).put("time","00:00");
        JSONObject state = new JSONObject().put("enabled",true);
        JSONObject yesterday = HabitDay.plan(state,habit,null,midnight.minusHours(25))
                .put("shown",true).put("token","old");
        JSONObject due = HabitDay.plan(state,habit,yesterday,midnight);
        assertEquals("2026-12-22", due.getString("day"));
        assertEquals(midnight.toInstant().toEpochMilli(), due.getLong("at"));
        assertFalse(due.optBoolean("shown"));
        assertFalse(due.has("token"));
        due.put("shown",true).put("token","new");
        assertSame("second wake retains the delivered alert", due,
                HabitDay.plan(state,habit,due,midnight.plusSeconds(1)));
    }

    @org.junit.Test public void lateRolloverRespectsGraceScheduleAndOptIn() throws Exception {
        ZonedDateTime due = ZonedDateTime.of(2026,12,22,0,5,0,0,ZoneId.of("Asia/Kolkata"));
        JSONObject habit = new JSONObject().put("id","r").put("days",127).put("time","00:05");
        JSONObject state = new JSONObject().put("enabled",true);
        JSONObject prior = HabitDay.plan(state,habit,null,due.minusHours(25))
                .put("snoozed",true).put("at",due.minusDays(1).plusMinutes(10).toInstant().toEpochMilli());
        ZonedDateTime late = due.plusMinutes(2);
        JSONObject alarm = HabitDay.plan(state,habit,prior,late);
        assertEquals("2026-12-22", alarm.getString("day"));
        assertEquals("do not carry yesterday's snooze", due.toInstant().toEpochMilli(), alarm.getLong("at"));
        assertFalse(alarm.optBoolean("snoozed"));
        assertEquals("2026-12-22", HabitDay.plan(state,habit,prior,due.plusHours(3)).getString("day"));
        assertEquals("2026-12-23", HabitDay.plan(state,habit,prior,due.plusHours(3).plusSeconds(1)).getString("day"));
        assertEquals("new opt-in", "2026-12-23", HabitDay.plan(state,habit,null,late).getString("day"));
        habit.put("completed",new JSONObject().put("2026-12-22",true));
        assertEquals("already done", "2026-12-23", HabitDay.plan(state,habit,prior,late).getString("day"));
        habit.remove("completed");
        habit.put("time","00:01");
        assertEquals("changed time", "2026-12-23", HabitDay.plan(state,habit,prior,late).getString("day"));
    }

    @org.junit.Test public void localTimeAcrossDst() throws Exception {
        JSONObject h = new JSONObject().put("days",2).put("time","08:00").put("from","2026-01-01");
        JSONObject s = new JSONObject().put("enabled",true);
        ZonedDateTime usa = ZonedDateTime.of(2026,3,2,9,0,0,0,ZoneId.of("America/New_York"));
        assertTrue("DST weekly", HabitDay.plan(s,h,null,usa).getLong("at")==usa.plusWeeks(1).withHour(8).toInstant().toEpochMilli());
        h.put("days",1).put("time","02:30");
        assertTrue("DST gap", HabitDay.plan(s,h,null,usa).getLong("at")==usa.plusDays(6).withHour(3).withMinute(30).toInstant().toEpochMilli());
    }
}
