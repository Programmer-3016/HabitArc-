package app.habitarc.tracker;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.res.Configuration;
import android.os.Bundle;
import android.view.View;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONObject;

/** Home-screen view of the same local day used by notification actions. */
public final class HabitArcWidget extends AppWidgetProvider {
    private static final String NEXT = "app.habitarc.tracker.widget.NEXT";
    private static final String PAGES = "habitarc_widget_pages";

    public static void refresh(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        int[] ids = manager.getAppWidgetIds(new ComponentName(context, HabitArcWidget.class));
        if (ids.length > 0) update(context, manager, ids);
    }

    private static void update(Context context, AppWidgetManager manager, int[] ids) {
        JSONObject snapshot = HabitArcDevice.widgetState(context);
        for (int id : ids) render(context, manager, id, snapshot, false);
    }

    @Override public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        update(context, manager, ids);
    }

    // Even without alarms, the first widget needs a midnight wake.
    @Override public void onEnabled(Context context) {
        HabitArcDevice.requestRefresh(context);
    }

    @Override public void onDisabled(Context context) {
        HabitArcDevice.requestRefresh(context);
    }

    @Override public void onAppWidgetOptionsChanged(Context context, AppWidgetManager manager,
                                                   int id, Bundle options) {
        render(context, manager, id, HabitArcDevice.widgetState(context), false);
    }

    @Override public void onReceive(Context context, Intent intent) {
        if (!NEXT.equals(intent.getAction())) {
            super.onReceive(context, intent);
            return;
        }
        int id = intent.getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID,
                AppWidgetManager.INVALID_APPWIDGET_ID);
        if (id != AppWidgetManager.INVALID_APPWIDGET_ID) {
            render(context, AppWidgetManager.getInstance(context), id,
                    HabitArcDevice.widgetState(context), true);
        }
    }

    @Override public void onDeleted(Context context, int[] ids) {
        SharedPreferences.Editor pages = context.getSharedPreferences(PAGES, Context.MODE_PRIVATE).edit();
        for (int id : ids) pages.remove("day:" + id).remove("page:" + id);
        pages.apply();
    }

    private static void render(Context context, AppWidgetManager manager, int id,
                               JSONObject snapshot, boolean advance) {
        boolean ready = snapshot.optBoolean("ready");
        String day = ready ? snapshot.optString("day") : "";
        int total = ready ? snapshot.optInt("total") : 0;
        int done = ready ? snapshot.optInt("done") : 0;
        JSONArray pending = ready ? snapshot.optJSONArray("pending") : null;
        int count = pending == null ? 0 : pending.length();
        PendingIntent open = HabitArcDevice.openIntent(context);
        RemoteViews view = new RemoteViews(context.getPackageName(), R.layout.habitarc_widget);
        view.setOnClickPendingIntent(R.id.widget_header, open);
        view.setViewVisibility(R.id.widget_count, total > 0 ? View.VISIBLE : View.GONE);
        view.setTextViewText(R.id.widget_count, context.getString(R.string.widget_count, done, total));
        view.setProgressBar(R.id.widget_progress, Math.max(1, total), done, false);
        view.setContentDescription(R.id.widget_header, total > 0
                ? context.getString(R.string.widget_progress_text, done, total)
                : context.getString(R.string.widget_open));

        // A 4x2 tile fits one 48dp action; give taller tiles more rows.
        boolean landscape = context.getResources().getConfiguration().orientation
                == Configuration.ORIENTATION_LANDSCAPE;
        int height = manager.getAppWidgetOptions(id).getInt(landscape
                ? AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT
                : AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT);
        int capacity = Math.max(1, Math.min(3, (height - 62) / 48));
        int pageCount = Math.max(1, (count + capacity - 1) / capacity);
        SharedPreferences pages = context.getSharedPreferences(PAGES, Context.MODE_PRIVATE);
        int page = day.equals(pages.getString("day:" + id, ""))
                ? Math.min(pages.getInt("page:" + id, 0), pageCount - 1) : 0;
        if (advance) page = (page + 1) % pageCount;
        pages.edit().putString("day:" + id, day).putInt("page:" + id, page).apply();

        view.setViewVisibility(R.id.widget_next, pageCount > 1 ? View.VISIBLE : View.GONE);
        if (pageCount > 1) {
            Intent next = new Intent(context, HabitArcWidget.class).setAction(NEXT)
                    .putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id);
            view.setOnClickPendingIntent(R.id.widget_next, PendingIntent.getBroadcast(
                    context, id, next, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));
            view.setContentDescription(R.id.widget_next,
                    context.getString(R.string.widget_next_page, page + 1, pageCount));
        }

        view.removeAllViews(R.id.widget_rows);
        view.setViewVisibility(R.id.widget_message, count == 0 ? View.VISIBLE : View.GONE);
        if (count == 0) {
            int message = !ready ? R.string.widget_start : total == 0 ? R.string.widget_rest
                    : done == total ? R.string.widget_clear : R.string.widget_open;
            view.setTextViewText(R.id.widget_message, context.getString(message));
            view.setOnClickPendingIntent(R.id.widget_message, open);
        }
        for (int i = page * capacity; i < Math.min(count, (page + 1) * capacity); i++) {
            JSONObject habit = pending.optJSONObject(i);
            if (habit == null) continue;
            String name = habit.optString("name");
            RemoteViews row = new RemoteViews(context.getPackageName(), R.layout.widget_habit);
            row.setTextViewText(R.id.widget_habit_name, name);
            row.setOnClickPendingIntent(R.id.widget_habit_name, open);
            row.setContentDescription(R.id.widget_done, context.getString(R.string.widget_mark, name));
            row.setOnClickPendingIntent(R.id.widget_done,
                    HabitArcDevice.doneIntent(context, habit.optString("id"), day));
            view.addView(R.id.widget_rows, row);
        }
        manager.updateAppWidget(id, view);
    }
}
