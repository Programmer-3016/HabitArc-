import { taskStore, localDay, newTask, updateTask, toggleSubtask, sortedTasks } from './task-store.js';
import { mountDay, unmountDay, showDate } from './day-workspace.js';
import { mountRescueMode } from './rescue-mode.js';

const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, char => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]
));
const uid = (value) => encodeURIComponent(String(value ?? ''));
const labelDate = (date) => {
  if (!date) return 'No due date';
  const d = new Date(date + 'T12:00:00');
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', weekday: 'short' });
};
const priorityLabels = { high: 'High priority', medium: 'Medium', low: 'Low', none: 'No priority' };
const checkGlyph = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';

let active = null;

async function localNotesFor(owner) {
  if (typeof indexedDB === 'undefined') return [];
  try {
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open('habitarc-notes-studio', 1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains('notes')) {
          request.result.createObjectStore('notes', { keyPath: 'id' });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    return await new Promise((resolve, reject) => {
      const request = db.transaction('notes', 'readonly').objectStore('notes').getAll();
      request.onsuccess = () => { db.close(); resolve(request.result.filter(note => note.owner === owner).slice(0, 300)); };
      request.onerror = () => { db.close(); reject(request.error); };
    });
  } catch {
    return [];
  }
}

function taskCard(task, today, tomorrow, yesterday) {
  const completed = task.completed;
  const progress = task.subtasks.length
    ? task.subtasks.filter(step => step.completed).length + '/' + task.subtasks.length + ' subtasks'
    : '';
  const habit = task.habitId && window.HabitArc?.getHabitById?.(task.habitId);
  const due = !task.dueDate ? 'No due date' : 'Due ' + (
    task.dueDate === today ? 'today' : task.dueDate === tomorrow ? 'tomorrow' :
    task.dueDate === yesterday ? 'yesterday' : labelDate(task.dueDate));
  const completedDate = new Date(task.completedAt);
  const completionLabel = completed && !Number.isNaN(completedDate.getTime())
    ? localDay(completedDate) === today
      ? 'Done at ' + completedDate.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })
      : 'Done ' + labelDate(localDay(completedDate))
    : 'Done';
  const meta = [];
  if (habit) meta.push('<a href="Habit_Detail.html?id=' + uid(habit.id) + '" class="ha-task-linked" title="Open linked habit">' + escapeHTML(habit.category || habit.name) + '</a>');
  if (task.noteId) meta.push('<a href="Notes.html?note=' + uid(task.noteId) + '" class="ha-task-linked" title="Open linked note">Note</a>');
  if (task.priority !== 'none') meta.push('<span data-priority="' + escapeHTML(task.priority) + '">' + priorityLabels[task.priority] + '</span>');
  meta.push('<span>' + escapeHTML(completed ? completionLabel : due) + '</span>');
  const icon = habit?.icon || (task.noteId ? 'menu_book' : completed ? 'stars' : 'edit_note');
  const glyph = window.HabitArcIcons?.habitSvg?.(icon, 20) || checkGlyph;
  const steps = task.subtasks.length
    ? '<div class="ha-task-steps">' + task.subtasks.map(step => (
      '<label class="ha-task-step' + (step.completed ? ' is-done' : '') + '">' +
      '<input type="checkbox" data-task-action="subtask" data-task-id="' + escapeHTML(task.id) + '" data-step-id="' + escapeHTML(step.id) + '"' + (step.completed ? ' checked' : '') + '>' +
      '<span>' + escapeHTML(step.text) + '</span></label>'
    )).join('') + '</div>'
    : '';
  const id = escapeHTML(task.id);
  return '<article class="ha-task-card' + (completed ? ' is-complete' : '') + '" data-task-id="' + id + '">' +
    '<span class="ha-task-rail-icon" data-glyph="' + escapeHTML(icon) + '" aria-hidden="true">' + glyph + '</span>' +
    '<div class="ha-task-card-body"><h3><button type="button" class="ha-task-edit" data-task-action="edit" data-task-id="' + id +
      '" aria-label="Edit ' + escapeHTML(task.title) + '">' + escapeHTML(task.title) + '</button></h3>' +
      (task.description ? '<p class="ha-task-description">' + escapeHTML(task.description) + '</p>' : '') +
      (meta.length ? '<div class="ha-task-card-meta">' + meta.join('') + '</div>' : '') +
      steps +
      (progress ? '<span class="ha-task-step-summary">' + escapeHTML(progress) + '</span>' : '') +
    '</div>' +
    '<button type="button" class="ha-task-toggle" data-task-action="toggle" data-task-id="' + id + '" aria-label="' +
      (completed ? 'Mark incomplete' : 'Mark complete') + ': ' + escapeHTML(task.title) + '" aria-pressed="' + completed + '">' +
      '<span>' + checkGlyph + '</span></button>' +
  '</article>';
}

function adjacentDate(date, days) {
  const value = new Date(date + 'T12:00:00');
  value.setDate(value.getDate() + days);
  return localDay(value);
}

export function groupTaskRail(tasks, today = localDay()) {
  const tomorrow = adjacentDate(today, 1);
  const dated = new Map(), undated = [], completed = [];
  for (const task of sortedTasks(tasks)) {
    if (task.completed && (!task.dueDate || task.dueDate < today)) completed.push(task);
    else if (!task.dueDate) undated.push(task);
    else {
      if (!dated.has(task.dueDate)) dated.set(task.dueDate, []);
      dated.get(task.dueDate).push(task);
    }
  }
  const groups = [...dated.keys()].sort().map(date => {
    const type = date < today ? 'overdue' : date === today ? 'today' : 'upcoming';
    return { date, type, title: type === 'overdue' ? 'Overdue' : type === 'today' ? 'Today' :
      date === tomorrow ? 'Tomorrow' : labelDate(date), tasks: dated.get(date) };
  });
  if (undated.length) groups.push({ date: '', type: 'undated', title: 'No due date', tasks: undated });
  if (completed.length) groups.push({ date: '', type: 'completed', title: 'Completed', tasks: completed });
  return groups;
}

function renderTaskRail(tasks, today) {
  if (!tasks.length) {
    return '<div class="ha-task-empty">' +
      '<div class="ha-task-empty-top">' +
        '<span class="ha-task-empty-kicker">DUE-DATE RAIL &middot; CLEAR DESK</span>' +
        '<span class="ha-task-empty-pill">0 QUEUED</span>' +
      '</div>' +
      '<div class="ha-task-empty-art" aria-hidden="true">' +
        '<svg width="30" height="30" viewBox="0 0 24 24" shape-rendering="crispEdges">' +
          '<path fill="#161518" d="M7 2h10v2h3v18H4V4h3V2zm2 1v2h6V3H9zM6 6v14h12V6H6z"/>' +
          '<path fill="#ffffff" d="M6 6h12v14H6z"/>' +
          '<path fill="#ffda4b" d="M9 3h6v2H9z"/>' +
          '<path fill="#47e393" d="M7 8h3v3H7zm0 5h3v3H7z"/>' +
          '<path fill="#161518" d="M8 9h1v1H8zm4 0h5v1h-5zm-4 5h1v1H8zm4 0h4v1h-4z"/>' +
        '</svg>' +
      '</div>' +
      '<h3>Make room for what matters.</h3>' +
      '<p>Queue one-off deadlines alongside your recurring habits, or tap a quick starter to begin.</p>' +
      '<button type="button" class="ha-task-empty-cta" data-task-action="new">' +
        '<span class="material-symbols-outlined" aria-hidden="true">add</span> Add your first task' +
      '</button>' +
      '<div class="ha-task-empty-starters" role="group" aria-label="Quick starter tasks">' +
        '<button type="button" class="ha-task-starter-chip" data-task-action="starter" data-starter-title="Plan tomorrow\'s top 3" data-starter-priority="medium">+ Tomorrow\'s top 3</button>' +
        '<button type="button" class="ha-task-starter-chip" data-task-action="starter" data-starter-title="15-minute desk reset" data-starter-priority="low">+ 15m desk reset</button>' +
        '<button type="button" class="ha-task-starter-chip" data-task-action="starter" data-starter-title="Review weekly goals" data-starter-priority="medium">+ Weekly review</button>' +
      '</div>' +
    '</div>';
  }
  const tomorrow = adjacentDate(today, 1), yesterday = adjacentDate(today, -1);
  let hasReschedule = false;
  return '<div class="ha-task-rail">' + groupTaskRail(tasks, today).map(({date, type, title, tasks: list}) => {
    const overdue = type === 'overdue' && !hasReschedule;
    if (overdue) hasReschedule = true;
    const dateTile = date
      ? '<button type="button" class="ha-task-date-tile" data-task-action="open-day" data-due-date="' + date +
        '" aria-label="Open daily planner for ' + escapeHTML(labelDate(date)) + '">' +
        '<span>' + escapeHTML(new Date(date + 'T12:00:00').toLocaleDateString(undefined, { weekday:'short' })) +
        '</span><strong>' + date.slice(-2) + '</strong></button>'
      : '<span class="ha-task-date-tile" aria-hidden="true"><strong>' + (type === 'completed' ? '✓' : '—') + '</strong></span>';
    return '<section class="ha-task-rail-group" data-rail-type="' + type + '" aria-label="' + escapeHTML(title + (date ? ', ' + labelDate(date) : '')) +
      '"><div class="ha-task-rail-date">' + dateTile + '</div><div class="ha-task-rail-body">' +
      '<div class="ha-task-group-head"><h3>' + escapeHTML(title) + '</h3>' +
      (overdue ? '<div data-reschedule-slot></div>' : '<small>' + list.length + (list.length === 1 ? ' task' : ' tasks') + '</small>') +
      '</div><div class="ha-task-card-stack">' + list.map(task => taskCard(task, today, tomorrow, yesterday)).join('') +
      '</div></div></section>';
  }).join('') + '</div>';
}

function onStatus(statusEl, state) {
  const count = state.pending;
  const messages = {
    local: 'Saved locally · Sign in to sync across devices',
    offline: 'Offline · Changes queued on this device',
    syncing: count ? 'Saved on this device · ' + count + ' change' + (count === 1 ? '' : 's') + ' waiting to back up' : 'Saved on this device · Connecting backup…',
    synced: 'Saved · Backed up to your account',
    // Say where the tasks are, not how the backend is configured.
    error: 'Saved on this device · Cloud backup is paused, your tasks are safe here'
  };
  statusEl.textContent = messages[state.state] || messages.local;
  statusEl.dataset.syncState = state.state;
}

function readOption(key, fallback) {
  try { return sessionStorage.getItem(key) || fallback; } catch { return fallback; }
}
function writeOption(key, value) {
  try { sessionStorage.setItem(key, value); } catch { /* Optional preference. */ }
}

export function mount() {
  const root = document.getElementById('ha-plan-overview');
  const panelHabits = document.getElementById('ha-plan-habits');
  const panelTasks = document.getElementById('ha-plan-tasks');
  const panelDay = document.getElementById('ha-plan-day');
  const feed = document.getElementById('ha-task-feed');
  const form = document.getElementById('ha-task-form');
  const dialog = document.getElementById('ha-task-dialog');
  if (!root || !panelHabits || !panelTasks || !panelDay || !feed || !form || !dialog) return;
  if (active?.root === root) return;
  unmount();

  const controller = new AbortController();
  const signal = controller.signal;
  const $ = (selector) => document.querySelector(selector);
  let editing = null;
  const urlParams = new URLSearchParams(location.search);
  const sectionFromUrl = urlParams.get('section');
  let mode = urlParams.get('rescue') === '1' ? 'tasks'
    : ['habits','tasks','day'].includes(sectionFromUrl) ? sectionFromUrl : readOption('ha-plan-mode','habits');
  if (!['habits','tasks','day'].includes(mode)) mode='habits';
  let mounted = true;
  const statusEl = $('#ha-task-status');
  const reschedule = $('#ha-rescue-open');

  function syncCounts() {
    const habitsCntEl = $('#ha-plan-habits-cnt');
    if (habitsCntEl) habitsCntEl.textContent = '(' + (window.HabitArc?.getHabits?.()?.length || 0) + ')';
    const tasksCntEl = $('#ha-plan-tasks-cnt');
    if (tasksCntEl) tasksCntEl.textContent = '(' + taskStore.getTasks().length + ')';
  }

  function render() {
    if (!mounted || !root.isConnected) return;
    syncCounts();
    const tasks = taskStore.getTasks();
    const state = taskStore.getStatus();
    onStatus(statusEl, state);
    statusEl.classList.toggle('sr-only', !['offline','error'].includes(state.state));
    const focused = document.activeElement;
    const focusKey = feed.contains(focused) && focused.dataset.taskAction ? focused.dataset : null;
    const today = localDay();
    feed.innerHTML = renderTaskRail(tasks, today);
    const slot = feed.querySelector('[data-reschedule-slot]');
    reschedule.hidden = !slot;
    (slot || panelTasks).append(reschedule);
    if (focusKey) {
      [...feed.querySelectorAll('[data-task-action]')].find(({dataset}) =>
        ['taskAction','taskId','stepId','dueDate'].every(key => dataset[key] === focusKey[key]))?.focus({preventScroll:true});
    } else if (focused === reschedule && slot) reschedule.focus({preventScroll:true});
    const dueToday = tasks.filter(task => task.dueDate === today);
    const done = dueToday.filter(task => task.completed).length;
    const count = dueToday.length;
    const label = count ? done + ' of ' + count + ' done' : 'No tasks due';
    const segments = Math.min(count || 3, 12);
    const filled = count ? Math.floor(done * segments / count) : 0;
    $('.ha-tasks-meter').hidden = tasks.length === 0;
    $('#ha-task-focus-count').textContent = label;
    const track = $('#ha-task-progress-track');
    track.setAttribute('aria-valuenow', String(count ? Math.round(done * 100 / count) : 0));
    track.setAttribute('aria-valuetext', label);
    track.innerHTML = Array.from({length:segments}, (_, index) => '<i aria-hidden="true"' + (index < filled ? ' class="is-filled"' : '') + '></i>').join('');
  }

  function updateMode() {
    syncCounts();
    panelHabits.hidden = mode !== 'habits';
    panelTasks.hidden = mode !== 'tasks';
    panelDay.hidden = mode !== 'day';
    if(mode === 'day') mountDay(panelDay);
    else unmountDay();
    const quickAdd = $('#ha-plan-v1-add');
    if (quickAdd) {
      quickAdd.setAttribute('href', mode === 'tasks' ? '#ha-plan-tasks' : 'Add_Habit.html');
      quickAdd.textContent = mode === 'tasks' ? '+ Task' : '+ Habit';
      quickAdd.setAttribute('aria-label', mode === 'tasks' ? 'Create a new task' : 'Create a new habit');
    }
    root.querySelectorAll('[data-plan-mode]').forEach(button => {
      const chosen = button.dataset.planMode === mode;
      button.setAttribute('aria-selected', String(chosen));
      button.tabIndex = chosen ? 0 : -1;
    });
    if (mode === 'tasks') render();
  }

  async function populateLinkedOptions(noteId = '') {
    const habitSelect = $('#ha-task-habit');
    habitSelect.replaceChildren(new Option('None', ''));
    for (const habit of (window.HabitArc?.getHabits?.() || [])) habitSelect.add(new Option(habit.name, habit.id));
    const noteSelect = $('#ha-task-note');
    noteSelect.replaceChildren(new Option('None', ''));
    const owner = taskStore.getStatus().owner;
    const notes = await localNotesFor(owner);
    if (!mounted || !dialog.open) return;
    notes.forEach(note => noteSelect.add(new Option(String(note.title || 'Untitled note').slice(0, 100), note.id)));
    if (noteId && !notes.some(note => note.id === noteId)) {
      noteSelect.add(new Option('Linked note unavailable here', noteId));
    }
    noteSelect.value = noteId;
  }

  function openEditor(task = null, dueDate = '') {
    editing = task;
    form.reset();
    $('#ha-task-dialog-title').textContent = task ? 'Edit task' : 'New task';
    $('#ha-task-title').value = task?.title || '';
    $('#ha-task-description').value = task?.description || '';
    $('#ha-task-date').value = task?.dueDate || dueDate || localDay();
    $('#ha-task-priority').value = task?.priority || 'none';
    $('#ha-task-subtasks').value = task?.subtasks.map(step => step.text).join('\n') || '';
    $('#ha-task-habit').replaceChildren(new Option('None', ''));
    $('#ha-task-note').replaceChildren(new Option('None', ''));
    $('#ha-task-delete').hidden = !task;
    $('#ha-task-form-error').hidden = true;
    if (!dialog.open) dialog.showModal();
    void populateLinkedOptions(task?.noteId || '').then(() => {
      if (mounted && dialog.open) $('#ha-task-habit').value = task?.habitId || '';
    });
    $('#ha-task-title').focus();
  }

  function closeEditor() {
    if (dialog.open) dialog.close();
    editing = null;
  }

  function saveEditor(event) {
    event.preventDefault();
    const title = $('#ha-task-title').value.trim();
    if (!title) {
      const error = $('#ha-task-form-error');
      error.textContent = 'Enter a task title.';
      error.hidden = false;
      return;
    }
    const rawLines = $('#ha-task-subtasks').value.split(/\r?\n/).map(line => line.trim()).filter(Boolean).slice(0, 40);
    const previous = editing?.subtasks || [];
    const used = new Set();
    const subtasks = rawLines.map((text) => {
      const old = previous.find(step => step.text === text && !used.has(step.id));
      if (old) { used.add(old.id); return { ...old }; }
      return { id: crypto.randomUUID?.() || (Date.now().toString(36) + Math.random().toString(36).slice(2)), text, completed: false };
    });
    const fields = {
      title, description: $('#ha-task-description').value.trim(),
      dueDate: $('#ha-task-date').value,
      priority: $('#ha-task-priority').value,
      habitId: $('#ha-task-habit').value,
      noteId: $('#ha-task-note').value,
      subtasks
    };
    if (editing && subtasks.length) fields.completed = subtasks.every(step => step.completed);
    try {
      const saved = editing ? updateTask(editing, fields) : newTask(fields);
      taskStore.put(saved);
      closeEditor();
    } catch (error) {
      const el = $('#ha-task-form-error');
      el.textContent = error.message || 'Could not save this task.';
      el.hidden = false;
    }
  }

  function taskAction(event) {
    const target = event.target.closest('[data-task-action]');
    if (!target || !panelTasks.contains(target)) return;
    const action = target.dataset.taskAction;
    if (action === 'open-day') {
      mode='day';writeOption('ha-plan-mode',mode);updateMode();showDate(target.dataset.dueDate);return;
    }
    if (action === 'new') {
      openEditor(null, target.dataset.dueDate || '');
      return;
    }
    if (action === 'starter') {
      const starterTitle = (target.dataset.starterTitle || '').trim();
      if (starterTitle) {
        taskStore.put(newTask({
          title: starterTitle,
          dueDate: localDay(),
          priority: target.dataset.starterPriority || 'none'
        }));
      }
      return;
    }
    const task = taskStore.getTask(target.dataset.taskId);
    if (!task) return;
    if (action === 'edit') openEditor(task);
    if (action === 'toggle') taskStore.put(updateTask(task, { completed: !task.completed }));
    if (action === 'subtask') taskStore.put(toggleSubtask(task, target.dataset.stepId));
  }

  root.querySelectorAll('[data-plan-mode]').forEach(button => {
    button.addEventListener('click', () => {
      mode = button.dataset.planMode;
      writeOption('ha-plan-mode', mode);
      updateMode();
    }, { signal });
  });
  $('#ha-plan-v1-add')?.addEventListener('click', (event) => {
    if (mode === 'tasks') {
      event.preventDefault();
      openEditor();
    }
  }, { signal });
  root.querySelector('.ha-plan-badge')?.addEventListener('click', () => {
    if (mode !== 'day') {
      mode = 'day';
      writeOption('ha-plan-mode', mode);
      updateMode();
    }
    document.getElementById('ha-calendar-toggle')?.click();
  }, { signal });
  $('#ha-task-close').addEventListener('click', closeEditor, { signal });
  dialog.addEventListener('cancel', () => { editing = null; }, { signal });
  form.addEventListener('submit', saveEditor, { signal });
  $('#ha-task-delete').addEventListener('click', () => {
    if (!editing || !window.confirm('Delete this task permanently?')) return;
    taskStore.remove(editing.id);
    closeEditor();
  }, { signal });
  feed.addEventListener('click', (event) => {
    if (event.target.matches('[data-task-action="subtask"]')) return;
    taskAction(event);
  }, { signal });
  feed.addEventListener('change', (event) => {
    if (event.target.matches('[data-task-action="subtask"]')) taskAction(event);
  }, { signal });
  const unsubscribeStore = taskStore.subscribe(render);
  window.addEventListener('habitarc:data-changed', render, { signal });
  updateMode();
  taskStore.start();
  if(urlParams.get('new') === '1')openEditor(null,urlParams.get('date')||'');
  if(mode==='day' && urlParams.get('date'))showDate(urlParams.get('date'));
  const stopRescue=mountRescueMode({
    launcher:reschedule,
    dialog:document.getElementById('ha-rescue-dialog'),
    autoOpen:urlParams.get('rescue')==='1'
  });
  active = {
    root,
    destroy() {
      mounted = false;
      controller.abort();
      unsubscribeStore();
      unmountDay();
      stopRescue();
      if (dialog.open) dialog.close();
    }
  };
}

export function unmount() {
  active?.destroy();
  active = null;
}
if (typeof window !== 'undefined') window.HabitArcPlanner = { mount, unmount };
