package app.habitarc.tracker;

import android.Manifest;
import android.appwidget.AppWidgetManager;
import android.content.*;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import com.getcapacitor.*;
import com.getcapacitor.annotation.*;

@CapacitorPlugin(name = "HabitArcTicketNotifications", permissions = {
    @Permission(alias = "display", strings = { Manifest.permission.POST_NOTIFICATIONS })
})
public class HabitArcTicketPlugin extends Plugin {
    private final SharedPreferences.OnSharedPreferenceChangeListener changes = (p, key) -> {
        if ("action".equals(key)) bridge.triggerWindowJSEvent("habitarc:device-action");
    };

    @Override public void load() {
        HabitArcDevice.channel(getContext());
        HabitArcDevice.prefs(getContext()).registerOnSharedPreferenceChangeListener(changes);
    }

    @Override protected void handleOnResume() {
        bridge.triggerWindowJSEvent("habitarc:device-action");
    }

    @Override protected void handleOnDestroy() {
        HabitArcDevice.prefs(getContext()).unregisterOnSharedPreferenceChangeListener(changes);
    }

    @PluginMethod public void devicePermission(PluginCall call) {
        boolean granted = HabitArcDevice.allowed(getContext());
        String status = granted ? "granted" : "denied";
        if (!granted && Build.VERSION.SDK_INT >= 33) {
            PermissionState permission = getPermissionState("display");
            if (permission == PermissionState.PROMPT || permission == PermissionState.PROMPT_WITH_RATIONALE)
                status = "prompt";
        }
        JSObject response = new JSObject();
        response.put("display", status);
        response.put("exact", HabitArcDevice.exact(getContext()));
        call.resolve(response);
    }

    @PluginMethod public void allowReminders(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 33 && getPermissionState("display") != PermissionState.GRANTED)
            requestPermissionForAlias("display", call, "afterRequest");
        else devicePermission(call);
    }

    @PermissionCallback private void afterRequest(PluginCall call) {
        devicePermission(call);
    }

    @PluginMethod public void openNotificationSettings(PluginCall call) {
        try {
            getActivity().startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS)
                .putExtra(Settings.EXTRA_APP_PACKAGE, getContext().getPackageName()));
            call.resolve();
        } catch (RuntimeException e) {
            call.reject("Open HabitArc notifications in Android settings.", e);
        }
    }

    @PluginMethod public void openAlarmSettings(PluginCall call) {
        try {
            if (Build.VERSION.SDK_INT >= 31 && !HabitArcDevice.exact(getContext())) {
                getActivity().startActivity(new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM,
                    Uri.parse("package:" + getContext().getPackageName())));
            }
            call.resolve();
        } catch (RuntimeException e) {
            call.reject("Open Alarms & reminders in Android settings.", e);
        }
    }

    @PluginMethod public void pinWidget(PluginCall call) {
        AppWidgetManager manager = AppWidgetManager.getInstance(getContext());
        try {
            boolean requested = manager.isRequestPinAppWidgetSupported() &&
                manager.requestPinAppWidget(new ComponentName(getContext(), HabitArcWidget.class), null, null);
            JSObject result = new JSObject();
            result.put("requested", requested);
            call.resolve(result);
        } catch (RuntimeException e) {
            call.reject("Add HabitArc from the home screen widget picker.", e);
        }
    }

    @PluginMethod public void readActions(PluginCall call) {
        JSObject result = new JSObject();
        result.put("actions", HabitArcDevice.actions(getContext(), call.getString("owner", "")));
        call.resolve(result);
    }

    @PluginMethod public void clearDevice(PluginCall call) {
        HabitArcDevice.clear(getContext());
        call.resolve();
    }

    @PluginMethod public void syncTickets(PluginCall call) {
        try {
            int count = HabitArcDevice.sync(getContext(), call.getString("owner", ""),
                call.getString("aiName", "ARC"), call.getBoolean("enabled", false),
                call.getArray("habits", new JSArray()), call.getArray("ack", new JSArray()));
            JSObject result = new JSObject();
            result.put("count", count);
            call.resolve(result);
        } catch (Exception e) {
            call.reject("Unable to refresh device reminders and widget", e);
        }
    }

    @PluginMethod public void showSummary(PluginCall call) {
        try {
            JSObject response = new JSObject();
            response.put("sent", HabitArcDevice.summary(getContext(), call.getString("owner", ""),
                call.getString("day", ""), call.getString("kind", ""),
                call.getString("title", ""), call.getString("body", "")));
            call.resolve(response);
        } catch (RuntimeException e) {
            call.reject("Could not show reminder.", e);
        }
    }

    @PluginMethod public void sendTestTicket(PluginCall call) {
        if (!HabitArcDevice.allowed(getContext())) {
            call.reject("Allow notifications in Android settings.");
            return;
        }
        try {
            HabitArcDevice.test(getContext(), call.getString("aiName", "ARC"));
            call.resolve();
        } catch (RuntimeException e) {
            call.reject("Could not send the test reminder.", e);
        }
    }
}
