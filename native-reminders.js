/* Android owns local alarms, widget snapshots and a durable check-in queue.
 * Older Capacitor shells keep the LocalNotifications fallback. */

export const CHANNEL_ID = 'habitarc_exact_reminders';

const DAY_TO_CAPACITOR_WEEKDAY = Object.freeze({
    sun: 1,
    mon: 2,
    tue: 3,
    wed: 4,
    thu: 5,
    fri: 6,
    sat: 7,
});
const ALL_DAYS = Object.freeze(['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']);

function getLocalNotificationsPlugin(win = typeof window !== 'undefined' ? window : null) {
    if (!win) return null;
    const cap = win.Capacitor;
    if (!cap) return null;
    const isNative = typeof cap.isNativePlatform === 'function'
        ? Boolean(cap.isNativePlatform())
        : (typeof cap.getPlatform === 'function' && cap.getPlatform() !== 'web');
    if (!isNative) return null;
    const plugin = cap.Plugins?.LocalNotifications || null;
    return plugin && typeof plugin.schedule === 'function' ? plugin : null;
}

function getCustomTicketPlugin(win = typeof window !== 'undefined' ? window : null) {
    if (!win?.Capacitor) return null;
    const cap = win.Capacitor;
    const isNative = typeof cap.isNativePlatform === 'function'
        ? Boolean(cap.isNativePlatform())
        : (typeof cap.getPlatform === 'function' && cap.getPlatform() !== 'web');
    if (!isNative) return null;
    const plugin = cap.Plugins?.HabitArcTicketNotifications || null;
    return plugin && typeof plugin.syncTickets === 'function' ? plugin : null;
}

export function isNativeRemindersSupported(win = typeof window !== 'undefined' ? window : null) {
    return Boolean(getCustomTicketPlugin(win) || getLocalNotificationsPlugin(win));
}

// Deterministic positive 31-bit integer ID for Android NotificationManager / AlarmManager.
export function computeNativeNotificationId(scope, habitId, slotKey) {
    const input = `${scope || 'local'}|${habitId}|${slotKey}`;
    let hash = 2166136261;
    for (let i = 0; i < input.length; i++) {
        hash ^= input.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    const positive = (hash >>> 1) & 0x3fffffff;
    return positive === 0 ? 1001 : positive;
}

function parseReminderTime(value) {
    const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(value || '').trim());
    if (!match) return null;
    return { hour: Number(match[1]), minute: Number(match[2]) };
}

function nextOccurrenceForWeekday(weekday, hour, minute, completedToday, now = new Date()) {
    const targetJsDay = weekday - 1;
    const candidate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute, 0, 0);
    let deltaDays = (targetJsDay - now.getDay() + 7) % 7;
    if (deltaDays === 0 && (completedToday || candidate.getTime() <= now.getTime())) {
        deltaDays = 7;
    }
    candidate.setDate(candidate.getDate() + deltaDays);
    return candidate;
}

function format12HourParts(hour, minute) {
    const period = hour >= 12 ? 'PM' : 'AM';
    const h12 = String(hour % 12 || 12);
    const mm = String(minute).padStart(2, '0');
    return {
        timeText: `${h12}:${mm}`,
        periodText: period,
        full: `${h12}:${mm} ${period}`,
    };
}

export function buildNativeNotificationSpecs({
    habits = [],
    dailyReminder = false,
    todayKey = '',
    scope = 'local',
    aiName = 'ARC',
    now = new Date(),
} = {}) {
    if (!dailyReminder) return [];
    const safeAi = String(aiName || 'ARC').trim().slice(0, 16) || 'ARC';
    const specs = [];

    for (const habit of habits) {
        if (!habit?.id || (habit.starterHabit && !habit.starterAdoptedOn)) continue;
        const parsed = parseReminderTime(habit.reminder);
        const rawDays = Array.isArray(habit.repeat) ? habit.repeat : ALL_DAYS;
        const days = rawDays.filter((d) => d in DAY_TO_CAPACITOR_WEEKDAY);
        const completedToday = Boolean(todayKey && habit.completions?.[todayKey]);

        if (parsed && days.length > 0) {
            const parts = format12HourParts(parsed.hour, parsed.minute);
            const cleanHabitName = String(habit.name || 'your habit').slice(0, 80);
            const messageText = `Hey, time for ${cleanHabitName}`;

            for (const day of days) {
                const weekday = DAY_TO_CAPACITOR_WEEKDAY[day];
                const id = computeNativeNotificationId(scope, habit.id, `wk_${weekday}`);
                const nextAt = nextOccurrenceForWeekday(weekday, parsed.hour, parsed.minute, completedToday, now);
                const isDeferredToday = completedToday && (weekday - 1) === now.getDay();
                specs.push({
                    id,
                    title: `${safeAi.toUpperCase()} · ${parts.full}`,
                    body: messageText,
                    summaryText: safeAi.toUpperCase(),
                    channelId: CHANNEL_ID,
                    schedule: isDeferredToday
                        ? { at: nextAt, allowWhileIdle: true }
                        : { on: { weekday, hour: parsed.hour, minute: parsed.minute }, allowWhileIdle: true },
                    ticket: {
                        id,
                        triggerAtMs: nextAt.getTime(),
                        aiName: safeAi.toUpperCase(),
                        timeLabel: parts.full,
                        messageText,
                        repeatWeekly: true,
                    },
                    extra: {
                        habitArcManaged: true,
                        scope,
                        habitId: habit.id,
                        url: '/Dashboard.html',
                    },
                });
            }
        }
    }

    return specs;
}

let channelInitialised = false;
let syncChain = Promise.resolve();
let deviceGeneration = 0;
function invalidateDevice() {
    deviceGeneration++;
}

async function ensureNativeChannel(plugin) {
    if (!plugin || channelInitialised) return;
    try {
        if (typeof plugin.createChannel === 'function') {
            await plugin.createChannel({
                id: CHANNEL_ID,
                name: 'Habit Reminders',
                description: 'Scheduled exact-time reminders for your daily HabitArc routines',
                importance: 4,
                visibility: 1,
                vibration: true,
            });
        }
        channelInitialised = true;
    } catch (error) {
        console.warn('HabitArc: native notification channel setup warning:', error);
    }
}

export async function checkNativePermission(win = typeof window !== 'undefined' ? window : null) {
    const device = getCustomTicketPlugin(win);
    if (device?.devicePermission) {
        const { display, exact } = await device.devicePermission().catch(() => ({}));
        return { supported: true, exact: Boolean(exact),
            permission: ['granted', 'denied'].includes(display) ? display : 'default' };
    }
    const plugin = getLocalNotificationsPlugin(win);
    if (!plugin) return { supported: false, permission: 'unsupported' };
    try {
        const res = await plugin.checkPermissions?.();
        const display = res?.display || 'prompt';
        const mapped = display === 'granted' ? 'granted' : display === 'denied' ? 'denied' : 'default';
        return { supported: true, permission: mapped };
    } catch {
        return { supported: true, permission: 'default' };
    }
}

export async function requestNativePermission(win = typeof window !== 'undefined' ? window : null) {
    const device = getCustomTicketPlugin(win);
    if (device?.allowReminders) {
        const { display, exact } = await device.allowReminders().catch(() => ({}));
        const granted = display === 'granted';
        return { supported: true, granted, exact: Boolean(exact),
            permission: granted ? 'granted' : display === 'denied' ? 'denied' : 'default',
            message: granted ? 'Android notifications allowed.' : 'Allow notifications in Android settings.' };
    }
    const plugin = getLocalNotificationsPlugin(win);
    if (!plugin) return { supported: false, granted: false, permission: 'unsupported' };
    try {
        const res = await plugin.requestPermissions?.();
        const display = res?.display || 'denied';
        const granted = display === 'granted';
        if (granted) await ensureNativeChannel(plugin);
        return {
            supported: true,
            granted,
            permission: granted ? 'granted' : display === 'denied' ? 'denied' : 'default',
            message: granted
                ? 'Exact device reminders are enabled (even when HabitArc is closed).'
                : 'Device notification permission was not granted.',
        };
    } catch (error) {
        return {
            supported: true,
            granted: false,
            permission: 'error',
            message: error?.message || 'Could not request device notification permission.',
        };
    }
}

function deviceOwner(app) {
    const account = app.getCloudSyncStatus().userId;
    return account && account === app.getAuthUser()?.uid && app.isOnboardingComplete() ? account : null;
}

// Minimal, device-private snapshot. Notes, auth tokens and historic data stay out.
function deviceHabits(app) {
    const today = app.today();
    const yesterday = new Date(today + 'T12:00:00Z');
    yesterday.setUTCDate(yesterday.getUTCDate() - 1);
    const prev = yesterday.toISOString().slice(0, 10);
    return app.getHabits().filter(h => h.id && (!h.starterHabit || h.starterAdoptedOn)).map(h => {
        const current = h.scheduleHistory?.findLast?.(p => p.from <= today && Array.isArray(p.days));
        const days = current?.days ?? h.repeat ?? ALL_DAYS;
        return {
            id: h.id, name: String(h.name || 'Habit').slice(0, 80),
            days: ALL_DAYS.reduce((mask, d, i) => days.includes(d) ? mask | (1 << i) : mask, 0),
            from: h.starterAdoptedOn || h.createdAt || '',
            time: parseReminderTime(h.reminder) ? h.reminder.trim() : '',
            completed: { [today]: !!h.completions?.[today], [prev]: !!h.completions?.[prev] }
        };
    });
}

async function syncDevice(app, device, generation) {
    if (generation !== deviceGeneration) return { synced: false, reason: 'account-changed' };
    const owner = deviceOwner(app);
    if (!owner) return { synced: false, reason: 'waiting-for-account' };
    const { actions = [] } = await device.readActions({ owner });
    if (generation !== deviceGeneration) return { synced: false, reason: 'account-changed' };
    const ack = [];
    let applied = 0;
    for (const { key, id, day, at } of actions) {
        if (deviceOwner(app) !== owner) return { synced: false, reason: 'account-changed' };
        const habit = app.getHabitById(id);
        if (!habit) {
            // An account cache may not yet have hydrated. Do not lose an offline tap.
            if (app.getCloudSyncStatus().connected) ack.push(key);
            continue;
        }
        const record = app.getCompletionHistory(id).find(r => r.date === day);
        if (!Number.isSafeInteger(at) || at <= 0 || !app.isScheduledOn(habit, day)
                || habit.completions?.[day] || Date.parse(record?.updatedAt) >= at) {
            ack.push(key); // Already applied, ineligible, or a newer explicit undo.
            continue;
        }
        // Preserve the local action date across midnight, not the date the app opened.
        app.completeHabit(id, day, { deviceTime: at });
        if (app.isCompletedOn(id, day)) {
            ack.push(key);
            applied++;
        }
    }
    if (deviceOwner(app) !== owner) return { synced: false, reason: 'account-changed' };
    const result = await device.syncTickets({
        owner, ack, habits: deviceHabits(app),
        enabled: !!app.getReminderPreferences().dailyReminder,
        aiName: (app.normaliseAiName(app.getSettings().aiName) || 'ARC').toUpperCase()
    });
    if (generation !== deviceGeneration || deviceOwner(app) !== owner)
        return { synced: false, reason: 'account-changed' };
    return { synced: true, mode: 'android', count: result.count, applied };
}

export function syncFromHabitArc(app, win = typeof window !== 'undefined' ? window : null) {
    const generation = deviceGeneration;
    const ticketPlugin = getCustomTicketPlugin(win);
    const plugin = getLocalNotificationsPlugin(win);
    if ((!ticketPlugin && !plugin) || !app) return Promise.resolve({ synced: false, count: 0 });

    syncChain = syncChain
        .catch(() => undefined)
        .then(async () => {
            // Check-ins and the widget must work even if notifications are off.
            if (ticketPlugin?.readActions) return syncDevice(app, ticketPlugin, generation);
            if (plugin) {
                const perm = await checkNativePermission(win);
                if (perm.permission !== 'granted') {
                    return { synced: false, count: 0, reason: 'permission-required' };
                }
                await ensureNativeChannel(plugin);
            }

            const prefs = app.getReminderPreferences?.() || {};
            const scope = app.getAuthUser?.()?.uid || 'local';
            const todayKey = app.today?.() || '';
            const rawAi = app.getSettings?.()?.aiName;
            const aiName = app.normaliseAiName?.(rawAi) || String(rawAi || 'ARC').trim() || 'ARC';
            const specs = prefs.dailyReminder
                ? buildNativeNotificationSpecs({
                    habits: app.getHabits?.() || [],
                    dailyReminder: true,
                    todayKey,
                    scope,
                    aiName,
                })
                : [];

            // Prefer custom Option 3 RemoteViews Split Time-Ticket plugin on Android
            // so the Phone Lockscreen card matches the in-app Time-Ticket 1:1.
            if (ticketPlugin) {
                const res = await ticketPlugin.syncTickets({
                    tickets: specs.map((s) => s.ticket),
                });
                return { synced: true, count: Number(res?.count ?? specs.length), mode: 'custom-ticket' };
            }

            const pendingRes = await plugin.getPending?.().catch(() => ({ notifications: [] }));
            const existingIds = (pendingRes?.notifications || [])
                .filter((n) => n && Number.isInteger(Number(n.id)))
                .map((n) => ({ id: Number(n.id) }));
            if (existingIds.length > 0 && typeof plugin.cancel === 'function') {
                await plugin.cancel({ notifications: existingIds });
            }

            if (specs.length > 0) {
                await plugin.schedule({
                    notifications: specs.map(({ ticket, ...rest }) => rest),
                });
            }
            return { synced: true, count: specs.length, mode: 'local-notifications' };
        })
        .catch((error) => {
            console.warn('HabitArc: native reminder sync failed:', error);
            return { synced: false, count: 0, error: error?.message || 'sync-failed' };
        });

    return syncChain;
}

export async function sendNativeTestNotification(win = typeof window !== 'undefined' ? window : null, aiName = 'ARC') {
    const safeAi = String(aiName || 'ARC').trim().toUpperCase().slice(0, 16) || 'ARC';
    const ticketPlugin = getCustomTicketPlugin(win);
    const plugin = getLocalNotificationsPlugin(win);
    if (!ticketPlugin && !plugin) return { sent: false, supported: false };
    if (plugin || ticketPlugin?.devicePermission) {
        const perm = await checkNativePermission(win);
        if (perm.permission !== 'granted') {
            const req = await requestNativePermission(win);
            if (!req.granted) return { sent: false, supported: true, message: req.message };
        }
        if (plugin) await ensureNativeChannel(plugin);
    }
    if (ticketPlugin && typeof ticketPlugin.sendTestTicket === 'function') {
        await ticketPlugin.sendTestTicket({
            aiName: safeAi,
            messageText: `Hey, your ${safeAi} reminders are active`,
        });
        return { sent: true, supported: true, mode: 'custom-ticket', message: `Test reminder sent from ${safeAi}!` };
    }
    const id = computeNativeNotificationId('test', 'habitarc_test', String(Date.now() % 100000));
    await plugin.schedule({
        notifications: [
            {
                id,
                title: `${safeAi} · Test Reminder`,
                body: `Hey, your ${safeAi} reminders are active`,
                channelId: CHANNEL_ID,
                schedule: { at: new Date(Date.now() + 1200), allowWhileIdle: true },
                extra: { habitArcManaged: true, test: true, url: '/Dashboard.html' },
            },
        ],
    });
    return { sent: true, supported: true, message: `Test reminder from ${safeAi} scheduled — arriving in ~1 second.` };
}

const HabitArcNativeReminders = Object.freeze({
    CHANNEL_ID,
    isNativeRemindersSupported,
    computeNativeNotificationId,
    buildNativeNotificationSpecs,
    checkNativePermission,
    invalidateDevice,
    requestNativePermission,
    syncFromHabitArc,
    sendNativeTestNotification,
});

if (typeof window !== 'undefined') {
    window.HabitArcNativeReminders = HabitArcNativeReminders;
}

export default HabitArcNativeReminders;
