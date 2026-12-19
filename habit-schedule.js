// Calendar keys are local civil dates, not instants in the user's timezone.
const days = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const weekday = date => days[new Date(date + 'T12:00:00Z').getUTCDay()];

export function isScheduledOn(habit, date, adoptedOn = habit.starterAdoptedOn) {
    if (habit.createdAt > date || (habit.starterHabit && (!adoptedOn || adoptedOn > date))) return false;
    const history = Array.isArray(habit.scheduleHistory) ? habit.scheduleHistory : [];
    const period = history.findLast(p => p?.from <= date && Array.isArray(p.days));
    const repeat = period?.days ?? habit.repeat;
    return !Array.isArray(repeat) || repeat.includes(weekday(date));
}

export function isLoggedOn(habit, date) {
    return Boolean(habit.completions?.[date]);
}
