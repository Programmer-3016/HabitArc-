import { CHESTS, changeTreasure, chestCycle, clearedDays } from './runner-treasures.js';
import {
  buildSelfLeagueMember,
  getLeagueProfileSettings,
  isValidSquadCode,
  normaliseLeagueHandle,
  normaliseSquadCode,
  normaliseSquadName,
  readCachedLeagueData,
  syncLiveLeague,
} from './league-store.js';
import {
  createRevealStage,
  getTreasureSoundEnabled,
  playChestRevealAudio,
  setTreasureSoundEnabled,
} from './treasure-art.js';
// Public preview roster only. Never fetch or compare private habit documents here.
const members = [
  { name: 'mintfox', tone: 0, weekly: 410, allTime: 3320, streak: 19, consistency: 96, weeklyDelta: 0, allTimeDelta: 0 },
  { name: 'zenpanda', tone: 1, weekly: 385, allTime: 2480, streak: 16, consistency: 94, weeklyDelta: 1, allTimeDelta: 1 },
  { name: 'nightowl_k', tone: 2, weekly: 372, allTime: 2790, streak: 14, consistency: 91, weeklyDelta: 2, allTimeDelta: 0 },
  { name: 'Sarthak', tone: 3, weekly: 350, allTime: 1580, streak: 12, consistency: 89, weeklyDelta: 1, allTimeDelta: 2 },
  { name: 'riya.runs', tone: 4, weekly: 340, allTime: 1650, streak: 11, consistency: 86, weeklyDelta: -2, allTimeDelta: -1 },
  { name: 'codekarma', tone: 5, weekly: 318, allTime: 1420, streak: 9, consistency: 82, weeklyDelta: 0, allTimeDelta: 0 },
  { name: 'aarav_09', tone: 6, weekly: 296, allTime: 910, streak: 7, consistency: 79, weeklyDelta: 1, allTimeDelta: 1 },
  { name: 'lofi.lena', tone: 7, weekly: 262, allTime: 1180, streak: 6, consistency: 74, weeklyDelta: -1, allTimeDelta: -1 },
];

export function tierForPoints(points, period = 'weekly') {
  if (period === 'allTime') {
    if (points >= 3000) return 'Apex Arc';
    if (points >= 2200) return 'Gold Arc';
    if (points >= 1400) return 'Silver Arc';
    return 'Bronze Arc';
  }
  if (points >= 400) return 'Apex Arc';
  if (points >= 360) return 'Gold Arc';
  if (points >= 310) return 'Silver Arc';
  return 'Bronze Arc';
}

export function standings(period) {
  const isAllTime = period === 'allTime';
  return members
    .map(r => ({
      name: r.name,
      tone: r.tone,
      points: isAllTime ? r.allTime : r.weekly,
      weeklyPoints: r.weekly,
      allTimePoints: r.allTime,
      streak: r.streak,
      consistency: r.consistency,
      delta: isAllTime ? r.allTimeDelta : r.weeklyDelta,
      self: r.name === 'Sarthak',
    }))
    .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name))
    .map((r, i) => ({
      ...r,
      rank: i + 1,
      tier: tierForPoints(r.points, isAllTime ? 'allTime' : 'weekly'),
    }));
}

export function rankLeagueEntries(rawEntries = [], period = 'weekly', selfUid = 'local-self') {
  const isAllTime = period === 'allTime';
  const deduped = new Map();
  for (const item of rawEntries || []) {
    if (!item || typeof item !== 'object') continue;
    const uid = String(item.uid || item.name || '');
    if (!uid) continue;
    deduped.set(uid, {
      uid,
      name: normaliseLeagueHandle(item.name, 'Arc Runner'),
      tone: Number.isInteger(item.tone) ? ((item.tone % 8) + 8) % 8 : 0,
      weeklyPoints: Math.max(0, Math.floor(Number(item.weekly) || 0)),
      allTimePoints: Math.max(0, Math.floor(Number(item.allTime) || 0)),
      streak: Math.max(0, Math.floor(Number(item.streak) || 0)),
      clearDays: Math.max(0, Math.floor(Number(item.clearDays) || 0)),
    });
  }
  return Array.from(deduped.values())
    .map((r) => ({
      ...r,
      points: isAllTime ? r.allTimePoints : r.weeklyPoints,
      self: r.uid === selfUid,
    }))
    .sort((a, b) => b.points - a.points || b.streak - a.streak || a.name.localeCompare(b.name))
    .map((r, idx) => ({
      ...r,
      rank: idx + 1,
      tier: tierForPoints(r.points, isAllTime ? 'allTime' : 'weekly'),
    }));
}

const format = new Intl.NumberFormat('en');

function el(tag, cls, txt) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (txt !== undefined) node.textContent = txt;
  return node;
}

function memberInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/[._\-\s]+/)
    .filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  const clean = (parts[0] || 'HA').replace(/[^a-zA-Z0-9]/g, '');
  return (clean.slice(0, 2) || 'HA').toUpperCase();
}

function avatarBadge(member, cls) {
  const label = member?.placeholder ? '—' : memberInitials(member?.name);
  const badge = el('span', member?.placeholder ? `${cls} lb-avatar-empty` : cls, label);
  badge.dataset.tone = String((Number(member?.tone) || 0) % 8);
  badge.setAttribute('aria-hidden', 'true');
  return badge;
}

function deltaLabel(delta) {
  if (delta > 0) return `▲ +${delta}`;
  if (delta < 0) return `▼ ${Math.abs(delta)}`;
  return '• 0';
}

const mounted = new WeakSet();

export async function mountLeaderboard(root) {
  if (!root.isConnected || mounted.has(root)) return;
  mounted.add(root);

  const find = id => root.querySelector('#' + id);
  const periodButtons = root.querySelectorAll('[data-period]');
  const scopeButtons = root.querySelectorAll('[data-league-scope]');
  const app = () => globalThis.window?.HabitArc;

  let activePeriod = 'weekly';
  const initialProfile = getLeagueProfileSettings(app());
  // Use the user's real live weekly XP board in the app; fall back to demo roster only in DOM-less unit tests.
  let activeScope = app() ? 'weekly' : 'demo';
  let liveGlobal = [];
  let liveSquad = [];
  let squadMeta = initialProfile.squadCode
    ? { code: initialProfile.squadCode, name: initialProfile.squadName }
    : null;
  let syncInFlight = false;
  let toastTimer = null;

  function hydrateFromLocalCache() {
    const uid = app()?.getAuthUser?.()?.uid || 'local';
    const cached = readCachedLeagueData(uid);
    if (cached.globalMembers.length) liveGlobal = cached.globalMembers;
    if (cached.squadMembers.length) liveSquad = cached.squadMembers;
    if (cached.squad) squadMeta = cached.squad;
  }
  if (app()) hydrateFromLocalCache();

  function showToast(message) {
    const toastEl = find('league-toast');
    if (!toastEl) return;
    clearTimeout(toastTimer);
    if (!message) {
      toastEl.hidden = true;
      toastEl.textContent = '';
      return;
    }
    toastEl.hidden = false;
    toastEl.textContent = message;
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3600);
  }

  function setStatus(message, isError = false, alsoToast = false) {
    const statusEl = find('league-sync-status');
    if (statusEl) {
      if (!message) {
        statusEl.hidden = true;
        statusEl.textContent = '';
      } else {
        statusEl.hidden = false;
        statusEl.dataset.tone = isError ? 'error' : 'info';
        statusEl.textContent = message;
      }
    }
    if (alsoToast && message) showToast(message);
  }

  function setSheetTab(tab = 'profile') {
    const isSquad = tab === 'squad';
    const optinSec = find('league-optin-bar');
    const squadSec = find('league-squad-panel');
    if (optinSec) optinSec.hidden = isSquad;
    if (squadSec) squadSec.hidden = !isSquad;
    root.querySelectorAll('[data-sheet-tab]').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.sheetTab === (isSquad ? 'squad' : 'profile')));
    });
  }

  function openSheet(focusId = '', tab = 'profile') {
    const sheet = find('league-sheet');
    if (!sheet) return;
    updateLeagueChrome();
    setSheetTab(tab);
    if (!sheet.open && typeof sheet.showModal === 'function') {
      sheet.showModal();
    } else {
      sheet.setAttribute('open', '');
    }
    if (focusId) {
      find(focusId)?.focus({ preventScroll: true });
    }
  }

  function closeSheet() {
    const sheet = find('league-sheet');
    if (!sheet) return;
    if (sheet.open && typeof sheet.close === 'function') {
      sheet.close();
    } else {
      sheet.removeAttribute('open');
    }
  }

  async function copySquadCode() {
    const code = getLeagueProfileSettings(app()).squadCode;
    if (!code) return;
    try {
      await globalThis.navigator?.clipboard?.writeText(code);
      setStatus(`Copied squad code ${code}! Share it with friends.`, false, true);
    } catch {
      setStatus(`Squad code: ${code}`, false, true);
    }
  }

  function updateLeagueChrome() {
    const hasApp = Boolean(app());
    const profile = getLeagueProfileSettings(app());
    const selfMember = hasApp ? buildSelfLeagueMember(app()) : null;

    scopeButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.leagueScope === activeScope));
    });

    const bannerTitle = find('league-banner-title');
    const bannerSub = find('league-banner-sub');
    const bannerPrimary = find('league-banner-primary');
    const bannerSecondary = find('league-banner-secondary');

    if (bannerTitle && bannerSub && bannerPrimary && bannerSecondary && hasApp) {
      if (!profile.joined) {
        bannerTitle.textContent = `⚡ ${format.format(selfMember?.weekly || 0)} wk pts ready`;
        bannerSub.textContent = activeScope === 'squad'
          ? 'Create or join a 6-digit friend squad'
          : 'Compete live or race friends in a 6-char squad';
        bannerPrimary.textContent = activeScope === 'squad' ? 'Squad Setup' : 'Join Live';
        bannerPrimary.dataset.action = activeScope === 'squad' ? 'open-squad' : 'open-join';
        bannerSecondary.hidden = activeScope === 'squad';
        bannerSecondary.textContent = 'Squad';
        bannerSecondary.dataset.action = 'open-squad';
      } else if (activeScope === 'squad' && !profile.squadCode) {
        bannerTitle.textContent = 'No squad joined yet';
        bannerSub.textContent = 'Create a 6-char code or enter a friend code';
        bannerPrimary.textContent = '+ Squad';
        bannerPrimary.dataset.action = 'open-squad';
        bannerSecondary.hidden = false;
        bannerSecondary.textContent = 'Manage';
        bannerSecondary.dataset.action = 'open-manage';
      } else if (activeScope === 'squad' && profile.squadCode) {
        bannerTitle.textContent = `${squadMeta?.name || profile.squadName || 'Habit Squad'} · ${profile.squadCode}`;
        bannerSub.textContent = 'Share code with friends to race live';
        bannerPrimary.textContent = 'Copy Code';
        bannerPrimary.dataset.action = 'copy-code';
        bannerSecondary.hidden = false;
        bannerSecondary.textContent = 'Manage';
        bannerSecondary.dataset.action = 'open-manage';
      } else if (activeScope === 'demo') {
        bannerTitle.textContent = 'Viewing sample preview';
        bannerSub.textContent = `Joined as ${profile.handle}`;
        bannerPrimary.textContent = 'Go Live';
        bannerPrimary.dataset.action = 'go-live';
        bannerSecondary.hidden = false;
        bannerSecondary.textContent = 'Manage';
        bannerSecondary.dataset.action = 'open-manage';
      } else {
        bannerTitle.textContent = `${profile.handle} · 🔥 ${selfMember?.streak || 0}d streak`;
        bannerSub.textContent = `${format.format(selfMember?.weekly || 0)} wk · ${format.format(selfMember?.allTime || 0)} total pts`;
        bannerPrimary.textContent = 'Friend Squad';
        bannerPrimary.dataset.action = 'switch-squad';
        bannerSecondary.hidden = false;
        bannerSecondary.textContent = 'Manage';
        bannerSecondary.dataset.action = 'open-manage';
      }
    }

    const memberActions = find('league-member-actions');
    const selfChip = find('league-self-chip');
    const handleInput = find('league-handle-input');
    const joinBtn = find('league-join-btn');
    const optinHeadline = find('league-optin-headline');
    const squadEmpty = find('league-squad-empty');
    const squadActive = find('league-squad-active');
    const squadActiveName = find('squad-active-name');
    const squadCodeDisplay = find('squad-code-display');
    const showLeagueBtn = find('show-league');
    const hubEl = find('league-hub');
    const bannerEl = find('league-banner');

    if (hubEl && hasApp) hubEl.hidden = true;
    if (bannerEl && hasApp) bannerEl.hidden = false;

    if (showLeagueBtn && hasApp) {
      showLeagueBtn.textContent = 'League';
    }
    if (optinHeadline) {
      optinHeadline.textContent = profile.joined ? 'Your Public Handle' : 'Choose Handle to Join Live';
    }
    if (joinBtn) {
      joinBtn.textContent = profile.joined ? 'Save Handle' : 'Join Live';
    }
    if (handleInput && !handleInput.value) {
      handleInput.value = profile.handle;
    }
    if (memberActions) {
      memberActions.hidden = !profile.joined;
      if (selfChip && selfMember) {
        selfChip.textContent = `${profile.handle} · 🔥 ${selfMember.streak}d`;
      }
    }
    const hasSquad = Boolean(profile.squadCode);
    if (squadEmpty) squadEmpty.hidden = hasSquad;
    if (squadActive) squadActive.hidden = !hasSquad;
    if (hasSquad) {
      if (squadActiveName) squadActiveName.textContent = squadMeta?.name || profile.squadName || 'Habit Squad';
      if (squadCodeDisplay) squadCodeDisplay.textContent = profile.squadCode;
    }

    const titleEl = find('lb-page-title');
    const introEl = find('lb-intro-text');
    const footerEl = find('league-footer');
    const treasuresEl = find('treasures');
    const inLeagueView = treasuresEl ? treasuresEl.hidden : true;

    if (inLeagueView && hasApp) {
      if (titleEl && find('treasures')) {
        titleEl.textContent = 'Weekly League';
      }
      if (introEl && find('treasures')) {
        introEl.textContent = 'Live weekly XP from your check-ins, clear days, and streak bonus.';
      }
      if (footerEl) {
        footerEl.textContent = '● +25 pts/check · +40 pts/clear day · +streak bonus. Habit names stay private.';
      }
    }
  }

  function buildRoster(period) {
    if (activeScope === 'demo' || !app()) {
      return standings(period);
    }
    const selfMember = buildSelfLeagueMember(app());
    const pool = activeScope === 'squad'
      ? (getLeagueProfileSettings(app()).squadCode ? [...liveSquad, selfMember] : [selfMember])
      : activeScope === 'global'
        ? [...liveGlobal, selfMember]
        : [selfMember];
    return rankLeagueEntries(pool, period, selfMember.uid);
  }

  function draw(period, announce) {
    activePeriod = period;
    updateLeagueChrome();
    const list = buildRoster(period);
    const mine = list.find(r => r.self) || list[0];
    const gap = !mine || mine.rank === 1 ? 0 : list[mine.rank - 2].points - mine.points;

    const slot = (r, fallbackRank) => {
      const entry = r || { rank: fallbackRank, name: '—', tone: fallbackRank, placeholder: true };
      const lane = el('div', entry.placeholder ? 'lb-lane lb-lane-empty' : 'lb-lane');
      lane.dataset.rank = String(entry.rank);
      const step = el('div', 'lb-plinth');
      step.append(el('b', null, String(entry.rank).padStart(2, '0')), el('strong', null, entry.name));
      lane.append(avatarBadge(entry, 'lb-podium-avatar'), step);
      return lane;
    };

    const isDemo = activeScope === 'demo' || !app();
    const hasApp = Boolean(app());
    const podiumEl = find('podium');
    const stageEl = find('league-stage');
    const stageKickerEl = find('lb-stage-kicker');
    const soloChestsEl = find('lb-solo-chests');
    const soloRules = find('lb-solo-rules');
    const solo = !isDemo && list.length === 1 && Boolean(mine);
    const leagueView = find('league-view');
    const footerEl = find('league-footer');
    const treasuresEl = find('treasures');
    if (leagueView) leagueView.dataset.solo = String(solo);
    if (soloChestsEl) soloChestsEl.hidden = !solo;
    if (soloRules) soloRules.hidden = !solo;
    if (footerEl && hasApp && !isDemo && (treasuresEl ? treasuresEl.hidden : true)) {
      footerEl.replaceChildren(
        el('span', null, '●'),
        solo
          ? ' Habit names stay private · multi-day streaks add bonus XP.'
          : ' +25 pts/check · +40 pts/clear day · +streak bonus. Habit names stay private.'
      );
    }

    if (solo) {
      if (stageEl) {
        stageEl.dataset.solo = 'true';
        stageEl.setAttribute('aria-label', 'Your league progress');
      }
      if (stageKickerEl) {
        stageKickerEl.textContent = period === 'allTime' ? 'SOLO LEAGUE' : 'THIS WEEK';
      }
      podiumEl.className = 'lb-podium lb-podium-solo';

      const buddyBox = el('div', 'lb-solo-buddy-box');
      const buddyImg = el('img', 'lb-solo-buddy-img');
      buddyImg.src = 'icons/habitarc-pixel-bot.svg';
      buddyImg.alt = '';
      buddyImg.setAttribute('aria-hidden', 'true');
      buddyBox.append(buddyImg);

      const meta = el('div', 'lb-solo-meta');
      const xp = el('span', 'lb-solo-xp-badge', `${format.format(mine.points)} XP`);
      xp.id = 'lb-solo-xp';
      meta.append(
        el('strong', 'lb-solo-name', 'Your week starts here'),
        xp,
        el('p', 'lb-solo-sub', 'Rankings begin once another member joins.')
      );

      const hero = el('div', 'lb-solo-hero');
      hero.append(buddyBox, meta);

      const makeRuleRow = (icon, label, points) => {
        const row = el('div', 'lb-solo-rule-row');
        const badge = el('span', 'lb-solo-rule-icon', icon);
        badge.setAttribute('aria-hidden', 'true');
        row.append(badge, el('span', 'lb-solo-rule-label', label), el('strong', 'lb-solo-rule-points', points));
        return row;
      };
      find('lb-solo-rules-list')?.replaceChildren(
        makeRuleRow('✓', 'Habit check-in', '+25 XP'),
        makeRuleRow('▦', 'Clear day', period === 'allTime' ? '+50 XP' : '+40 XP')
      );
      podiumEl.replaceChildren(hero);
    } else {
      if (stageEl) {
        delete stageEl.dataset.solo;
        stageEl.setAttribute('aria-label', 'Top three members');
      }
      if (stageKickerEl) stageKickerEl.textContent = 'Podium';
      podiumEl.className = 'lb-podium';
      podiumEl.replaceChildren(
        slot(list[1], 2),
        slot(list[0], 1),
        slot(list[2], 3),
      );
    }

    find('entries').replaceChildren(...list.map(r => {
      const tr = el('tr');
      const nameCell = el('td');
      const wrap = el('div', 'lb-runner');
      const avatar = avatarBadge(r, 'lb-pic');
      wrap.append(avatar, el('span', null, r.name));
      if (r.self) {
        tr.className = 'lb-mine';
        tr.tabIndex = -1;
        wrap.append(el('small', 'lb-you', 'You'));
      } else if (activeScope !== 'demo' && r.streak > 0) {
        wrap.append(el('small', 'lb-streak-tag', `${r.streak}d`));
      }
      nameCell.append(wrap);
      tr.append(
        el('td', 'lb-rank', String(r.rank).padStart(2, '0')),
        nameCell,
        el('td', 'lb-pts', format.format(r.points))
      );
      return tr;
    }));

    const selfHeading = find('self-heading');
    if (selfHeading) selfHeading.textContent = isDemo ? 'Example rank' : 'Your rank';
    find('self-rank').textContent = mine ? '#' + mine.rank : '—';
    find('self-gap').textContent = !mine
      ? 'Complete a habit to earn weekly XP'
      : isDemo
        ? (gap > 0 ? `Sample standing · ${format.format(gap)} pts behind #${mine.rank - 1}` : 'Sample standing · Leading')
        : gap > 0
          ? `${format.format(mine.points)} pts · ${format.format(gap)} pts behind #${mine.rank - 1}`
          : list.length === 1
            ? `${format.format(mine.points)} pts · ${mine.streak}d streak · ${mine.clearDays} clear ${mine.clearDays === 1 ? 'day' : 'days'}`
            : `${format.format(mine.points)} pts · Leading this week`;
    find('roster').textContent = isDemo
      ? `${list.length} demo members`
      : list.length === 1
        ? 'Live score'
        : `${list.length} members`;

    periodButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.period === period)));
    if (announce && mine) {
      const label = period === 'weekly' ? 'Weekly' : 'All-time';
      find('announcement').textContent = solo ? `Your ${label.toLowerCase()} progress: ${format.format(mine.points)} XP. No other members in these standings yet.` : isDemo
        ? `${label} standings. Your demo rank is ${mine.rank} of ${list.length}.`
        : `${label} standings. Your rank is ${mine.rank} of ${list.length}.`;
    }
  }

  async function runLeagueSync(action = 'sync', extra = {}, { notice = '', userInitiated = false } = {}) {
    if (!app() || syncInFlight) return;
    syncInFlight = true;
    const refreshBtn = find('league-refresh-btn');
    if (refreshBtn) refreshBtn.disabled = true;
    try {
      const res = await syncLiveLeague(action, extra, { app: app() });
      if (Array.isArray(res.globalMembers)) liveGlobal = res.globalMembers;
      if (Array.isArray(res.squadMembers)) liveSquad = res.squadMembers;
      if (res.squad !== undefined) squadMeta = res.squad;
      if (action === 'create-squad' && res.squad?.code) {
        const cur = getLeagueProfileSettings(app());
        app().updateSettings({
          leagueProfile: {
            ...cur,
            joined: true,
            squadCode: res.squad.code,
            squadName: res.squad.name || cur.squadName,
          },
        });
        setStatus(`Squad "${res.squad.name}" ready! Share code ${res.squad.code}.`, false, true);
      } else if (action === 'join-squad' && res.squad?.code) {
        const cur = getLeagueProfileSettings(app());
        app().updateSettings({
          leagueProfile: {
            ...cur,
            joined: true,
            squadCode: res.squad.code,
            squadName: res.squad.name || cur.squadName,
          },
        });
        setStatus(`Joined "${res.squad.name}" (${res.squad.code}).`, false, true);
        closeSheet();
      } else if (res.ok) {
        if (notice) setStatus(notice, false, userInitiated);
      } else if (userInitiated && res.message) {
        setStatus(res.message, res.mode !== 'local-only', false);
      }
    } catch (err) {
      if (userInitiated) setStatus(err?.message || 'Could not sync League right now.', true);
    } finally {
      syncInFlight = false;
      if (refreshBtn) refreshBtn.disabled = false;
      draw(activePeriod, false);
    }
  }

  find('league-banner-primary')?.addEventListener('click', () => {
    const action = find('league-banner-primary')?.dataset?.action;
    if (action === 'copy-code') {
      void copySquadCode();
    } else if (action === 'open-squad') {
      openSheet('squad-name-input', 'squad');
    } else if (action === 'go-live') {
      const cur = getLeagueProfileSettings(app());
      activeScope = cur.squadCode ? 'squad' : 'global';
      draw(activePeriod, true);
    } else if (action === 'switch-squad') {
      activeScope = 'squad';
      draw(activePeriod, true);
      if (!getLeagueProfileSettings(app()).squadCode) openSheet('squad-name-input', 'squad');
    } else {
      openSheet('league-handle-input', 'profile');
    }
  });

  find('league-banner-secondary')?.addEventListener('click', () => {
    const action = find('league-banner-secondary')?.dataset?.action;
    if (action === 'open-squad') openSheet('squad-name-input', 'squad');
    else openSheet('', activeScope === 'squad' ? 'squad' : 'profile');
  });

  root.querySelectorAll('[data-sheet-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setSheetTab(btn.dataset.sheetTab || 'profile');
    });
  });

  find('league-sheet-close')?.addEventListener('click', closeSheet);
  find('league-sheet')?.addEventListener('click', (event) => {
    if (event.target === find('league-sheet')) closeSheet();
  });

  scopeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeScope = btn.dataset.leagueScope || 'demo';
      draw(activePeriod, true);
      if (activeScope !== 'demo' && getLeagueProfileSettings(app()).joined) {
        void runLeagueSync('sync');
      }
    });
  });

  find('league-optin-bar')?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!app()) return;
    const cur = getLeagueProfileSettings(app());
    const wasJoined = cur.joined;
    const chosenHandle = normaliseLeagueHandle(find('league-handle-input')?.value, cur.handle);
    app().updateSettings({
      leagueProfile: {
        ...cur,
        joined: true,
        handle: chosenHandle,
      },
    });
    if (activeScope === 'demo') activeScope = cur.squadCode ? 'squad' : 'global';
    draw(activePeriod, true);
    closeSheet();
    showToast(wasJoined ? `Handle updated to ${chosenHandle}` : `Joined Live League as ${chosenHandle}!`);
    void runLeagueSync('sync', {}, { notice: `Active as ${chosenHandle}`, userInitiated: true });
  });

  find('league-refresh-btn')?.addEventListener('click', () => {
    void runLeagueSync('sync', {}, { notice: 'Standings synced.', userInitiated: true });
  });

  find('league-leave-btn')?.addEventListener('click', async () => {
    if (!app()) return;
    const cur = getLeagueProfileSettings(app());
    await runLeagueSync('leave-league', { squadCode: cur.squadCode }, { userInitiated: true });
    app().updateSettings({
      leagueProfile: {
        ...cur,
        joined: false,
        squadCode: '',
      },
    });
    liveSquad = [];
    squadMeta = null;
    activeScope = 'demo';
    closeSheet();
    showToast('Left Live League.');
    draw(activePeriod, true);
  });

  find('squad-create-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!app()) return;
    const cur = getLeagueProfileSettings(app());
    const squadName = normaliseSquadName(find('squad-name-input')?.value, 'Habit Squad');
    if (!cur.joined) {
      app().updateSettings({ leagueProfile: { ...cur, joined: true, squadName } });
    }
    activeScope = 'squad';
    await runLeagueSync('create-squad', { squadName }, { userInitiated: true });
  });

  find('squad-join-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!app()) return;
    const codeInput = find('squad-code-input');
    const code = normaliseSquadCode(codeInput?.value);
    if (!isValidSquadCode(code)) {
      setStatus('Enter a valid 6-character invite code (letters & numbers).', true);
      codeInput?.focus();
      return;
    }
    const cur = getLeagueProfileSettings(app());
    if (!cur.joined) {
      app().updateSettings({ leagueProfile: { ...cur, joined: true } });
    }
    activeScope = 'squad';
    await runLeagueSync('join-squad', { code, squadCode: code }, { userInitiated: true });
  });

  find('squad-copy-btn')?.addEventListener('click', () => {
    void copySquadCode();
  });

  find('squad-leave-btn')?.addEventListener('click', async () => {
    if (!app()) return;
    const cur = getLeagueProfileSettings(app());
    const prevCode = cur.squadCode;
    app().updateSettings({ leagueProfile: { ...cur, squadCode: '', squadName: 'Habit Squad' } });
    liveSquad = [];
    squadMeta = null;
    await runLeagueSync('leave-squad', { code: prevCode, squadCode: '' }, { notice: 'Left Friends Squad.', userInitiated: true });
    draw(activePeriod, true);
  });

  periodButtons.forEach(b => b.addEventListener('click', () => draw(b.dataset.period, true)));
  find('find-me')?.addEventListener('click', () => {
    const row = root.querySelector('.lb-mine');
    if (!row) return;
    row.focus({ preventScroll: true });
    row.scrollIntoView({
      block: 'center',
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  });

  draw('weekly', false);
  if (initialProfile.joined && app() && (activeScope === 'global' || activeScope === 'squad')) {
    void runLeagueSync('sync');
  }
  if (find('treasures')) mountTreasureRoom(root, find, () => draw(activePeriod, false));
}


function mountTreasureRoom(root, find, redrawLeague) {
  let active = false, lastRenderKey = '';
  let selectedTier = null, lastScope = null;
  const shortNames = { wood: 'Spark', iron: 'Pulse', gold: 'Nova', ruby: 'Apex' };
  let showing = null;
  const soundBtn = find('treasure-sound-toggle');
  if (soundBtn) {
    const syncSoundBtn = () => {
      const on = getTreasureSoundEnabled();
      soundBtn.setAttribute('aria-pressed', String(on));
      soundBtn.title = on ? 'Chest sound on' : 'Chest sound muted';
      soundBtn.setAttribute('aria-label', on ? 'Mute chest sound effects' : 'Enable chest sound effects');
    };
    syncSoundBtn();
    soundBtn.addEventListener('click', () => {
      const next = !getTreasureSoundEnabled();
      setTreasureSoundEnabled(next);
      syncSoundBtn();
    });
  }
  // Keep the dialog inside the route root for SPA teardown. showModal() puts
  // it in the browser's top layer, above the header and bottom navigation.
  function reveal(chest, sample, trigger) {
    if (showing) {
      if (showing.dialog?.open) return;
      showing.dialog?.remove?.();
      showing = null;
    }
    const {scope, ready, settings, count} = read();
    const dialog = el('dialog', 'lb-reveal');
    dialog.tabIndex = -1;
    dialog.dataset.tier = chest.id;
    dialog.dataset.phase = 'sealed';
    dialog.setAttribute('aria-label', chest.name + (sample ? ' preview' : ' reward') + '. Click anywhere to open.');
    const stageCtrl = createRevealStage(chest, false);
    const art = stageCtrl.stage;
    const kicker = el('div', 'lb-reveal-kicker');
    const cycle = chestCycle(settings.treasureRoom, chest.id, count);
    const previewStatus = cycle.ready || cycle.opens ? 'Chest preview' : 'Locked chest';
    const stateLabel = el('span', 'lb-reveal-badge', sample ? previewStatus : 'Chest unlocked');
    const headline = el('strong', 'lb-reveal-chest-name', chest.name);
    kicker.append(stateLabel, headline);
    const title = el('h2', 'lb-reveal-title', `${chest.days}-day milestone`);
    const detail = el('p', 'lb-reveal-detail', sample ? 'Preview only · No XP awarded' : `+${chest.xp} XP · Milestone unlocked`);
    const hint = el('p', 'lb-reveal-hint', 'Tap anywhere to open');
    const done = el('button', 'lb-reveal-done', 'Back to chests');
    done.type = 'button';
    const copy = el('div', 'lb-reveal-copy');
    copy.append(title, detail);
    copy.hidden = done.hidden = true;
    const slot = el('div', 'lb-reveal-slot');
    slot.append(hint, copy, done);
    const announce = el('div', 'lb-sr'); announce.setAttribute('role', 'status');
    dialog.append(art, kicker, slot, announce);
    showing = { dialog, scope, ready };
    const docEl = document.documentElement;
    const themeMeta = document.querySelector?.('meta[name="theme-color"]');
    const prevThemeColor = themeMeta?.getAttribute('content');
    docEl?.classList?.add('lb-reveal-active');
    themeMeta?.setAttribute('content', '#0a090e');
    let finishTimer, typeTimer, stopSound = () => {};
    function typeHeadline(targetText) {
      clearInterval(typeTimer);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        headline.textContent = targetText;
        return;
      }
      let idx = 1;
      headline.textContent = targetText.slice(0, idx);
      typeTimer = setInterval(() => {
        idx += 1;
        headline.textContent = targetText.slice(0, idx);
        if (idx >= targetText.length) clearInterval(typeTimer);
      }, 34);
    }
    function finish() {
      if (!dialog.open || dialog.dataset.phase !== 'opening') return;
      clearTimeout(finishTimer);
      dialog.dataset.phase = 'revealed';
      if (!sample) stateLabel.textContent = 'Unlocked';
      copy.hidden = done.hidden = false;
      announce.textContent = `${chest.name} ${detail.textContent}.`;
      if (document.activeElement === dialog) done.focus({ preventScroll: true });
    }
    function triggerOpen() {
      if (!dialog.open || dialog.dataset.phase !== 'sealed') return;
      if (!sample && !applyTreasure(chest, 'open', scope)) {
        dialog.close();
        render();
        find('announcement').textContent = 'Your collection changed. Check the chest and try again.';
        return;
      }
      dialog.dataset.phase = 'opening';
      hint.hidden = true;
      dialog.focus({ preventScroll: true });
      typeHeadline(chest.name);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      stopSound();
      stopSound = playChestRevealAudio(chest.id, { reducedMotion: reduced });
      stageCtrl.play({ reducedMotion: reduced, onClimax: finish });
      if (!reduced) finishTimer = setTimeout(finish, 1900);
    }
    dialog.addEventListener('click', () => {
      if (dialog.dataset.phase === 'sealed') triggerOpen();
    });
    dialog.addEventListener('keydown', event => {
      if (dialog.dataset.phase === 'sealed' && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        triggerOpen();
      }
    });
    dialog.addEventListener('close', () => {
      stopSound();
      stageCtrl.stop();
      clearTimeout(finishTimer);
      clearInterval(typeTimer);
      docEl?.classList?.remove('lb-reveal-active');
      if (themeMeta && prevThemeColor !== null && prevThemeColor !== undefined) {
        themeMeta.setAttribute('content', prevThemeColor);
      }
      if (showing?.dialog === dialog) showing = null;
      dialog.remove();
      if (!root.isConnected || !active) return;
      const tile = find('treasure-cards').querySelector('[data-tier="' + chest.id + '"]');
      const replacement = (!trigger?.isConnected && trigger?.dataset?.chestControl)
        ? find('treasure-spotlight')?.querySelector('[data-chest-control="' + trigger.dataset.chestControl + '"]')
        : null;
      const focusTarget = (trigger?.isConnected && !trigger.disabled)
        ? trigger
        : (replacement && !replacement.disabled ? replacement : tile);
      focusTarget?.focus({preventScroll:true});
    }, {once:true});
    done.addEventListener('click', event => {
      event.stopPropagation();
      dialog.close();
    });
    root.append(dialog);
    dialog.showModal();
    dialog.focus({ preventScroll: true });
  }
  function applyTreasure(chest, action, scope) {
    const current = read();
    if (!current.writable || current.scope !== scope) return false;
    const updated = changeTreasure(current.settings.treasureRoom, chest.id, action, current.count);
    if (!updated) return false;
    store().updateSettings({ treasureRoom: updated });
    render();
    return true;
  }
  const store = () => window.HabitArc;
  function read() {
    const app = store();
    const sync = app?.getCloudSyncStatus?.();
    const scope = sync?.userId || 'local';
    const accountMatches = (!sync?.signedIn && !sync?.userId) || (sync?.signedIn && scope === app.getAuthUser()?.uid);
    const ready = Boolean(accountMatches && app?.isOnboardingComplete?.());
    // Allow local unlocks/equips even while cloud sync is reconnecting; app.js queues writes cleanly.
    const writable = ready;
    const settings = ready ? app.getSettings() : {};
    const count = ready ? clearedDays(app.getHabits(), app.getCompletionHistory(), app.today()).length : 0;
    return { ready, writable, scope, settings, count };
  }
  function render() {
    const { ready, writable, scope, settings, count } = read();
    if (showing && (scope !== showing.scope || (showing.ready && !ready))) showing.dialog.close();
    if (scope !== lastScope) selectedTier = null;
    lastScope = scope;
    const cycles = CHESTS.map(chest => ({ chest, cycle: chestCycle(settings.treasureRoom, chest.id, count) }));
    // Completing a first-time milestone advances the default spotlight; repeat cycles remain selectable.
    const next = cycles.find(x => !x.cycle.opens)
      || [...cycles].sort((a, b) => a.cycle.daysLeft - b.cycle.daysLeft)[0];
    const current = cycles.find(x => x.chest.id === selectedTier) || next;
    const { chest, cycle } = current;
    const canOpen = writable && cycle.ready;
    const today = ready ? (store().getTodayHabits?.() || []) : [];
    const remaining = today.filter(habit => !store().isCompletedToday?.(habit.id)).length;
    const key = JSON.stringify([ready, writable, scope, count, today.length, remaining, selectedTier, cycles]);
    if (key === lastRenderKey) return;
    lastRenderKey = key;
    const focused = root.contains(document.activeElement) ? document.activeElement : null;
    const focusTier = focused?.dataset.tier;
    const focusAction = focused?.dataset.chestControl;
    const clearUnit = n => n === 1 ? 'clear day' : 'clear days';

    find('treasure-clears').textContent = `${count} ${clearUnit(count)}`;
    find('treasure-opened-count').textContent = `${cycles.filter(x => x.cycle.opens > 0).length} of ${cycles.length} collected`;

    const sprite = (entry, cls) => {
      const image = el('img', cls);
      image.src = `icons/chests/layers/${entry.id}-closed.png`;
      image.alt = '';
      image.decoding = 'async';
      return image;
    };
    const card = el('article', 'lb-chest-spotlight');
    card.dataset.tier = chest.id;
    card.dataset.state = canOpen ? 'ready' : 'locked';
    const status = !ready ? 'Milestone' : canOpen ? 'Ready to open'
      : current === next ? 'Next to unlock' : cycle.opens ? 'Collected' : 'Milestone';
    const head = el('div', 'lb-spot-head');
    head.append(el('span', 'lb-spot-status', status), el('span', 'lb-spot-index',
      `${String(cycles.indexOf(current) + 1).padStart(2, '0')} / ${String(cycles.length).padStart(2, '0')}`));
    const stage = el(canOpen ? 'button' : 'div', 'lb-spot-stage');
    if (canOpen) {
      stage.type = 'button';
      stage.dataset.chestControl = 'open';
      stage.setAttribute('aria-label', `Open ${chest.name}`);
      stage.addEventListener('click', () => reveal(chest, false, stage));
    }
    stage.append(el('span', 'lb-spot-frames'), sprite(chest, 'lb-spot-sprite'));
    for (const [cls,text] of [['lb-spot-star-a','✦'],['lb-spot-star-b','+']]) {
      const twinkle = el('span', `lb-spot-star ${cls}`, text);
      twinkle.setAttribute('aria-hidden', 'true');
      stage.append(twinkle);
    }
    if (canOpen) stage.append(el('span', 'lb-spot-tap', 'Tap chest to open'));
    const body = el('div', 'lb-spot-body');
    const daysLabel = `${cycle.progress} / ${chest.days} ${clearUnit(chest.days)}`;
    const description = !ready ? 'Finish setup to start collecting clear days.'
      : canOpen ? `Milestone complete · +${chest.xp} XP`
      : `${cycle.daysLeft} more ${clearUnit(cycle.daysLeft)} to unlock`;
    body.append(el('h2', null, chest.name), el('p', null, description));
    const steps = Math.min(7, chest.days);
    const meter = el('div', 'lb-spot-meter');
    meter.style.setProperty('--lb-segments', steps);
    meter.setAttribute('role', 'progressbar');
    meter.setAttribute('aria-label', `${chest.name} clear days`);
    meter.setAttribute('aria-valuemin', '0');
    meter.setAttribute('aria-valuemax', String(chest.days));
    meter.setAttribute('aria-valuenow', String(cycle.progress));
    for (let i = 0; i < steps; i++) {
      const part = el('span');
      const fill = Math.max(0, Math.min(1, (cycle.progress / chest.days) * steps - i));
      part.style.setProperty('--lb-fill', `${fill * 100}%`);
      meter.append(part);
    }
    body.append(meter, el('p', 'lb-spot-days', daysLabel));
    const preview = el('button', 'lb-spot-preview', cycle.opens ? 'Replay' : 'Preview');
    preview.type = 'button';
    preview.dataset.chestControl = 'preview';
    preview.setAttribute('aria-label', `Preview ${chest.name} animation without claiming XP`);
    preview.addEventListener('click', () => reveal(chest, true, preview));
    body.append(preview);
    card.append(head, stage, body);
    find('treasure-spotlight').replaceChildren(card);

    const cards = cycles.map(({ chest: c, cycle: entry }) => {
      const tile = el('button', 'lb-milestone');
      tile.type = 'button';
      tile.dataset.tier = c.id;
      tile.dataset.state = writable && entry.ready ? 'ready' : entry.opens ? 'collected' : 'locked';
      tile.setAttribute('aria-pressed', String(chest.id === c.id));
      tile.setAttribute('aria-label', `${c.name}, ${c.days}-day milestone${entry.opens ? ', collected' : ''}${writable && entry.ready ? ', ready to open' : ''}`);
      const art = el('span', 'lb-milestone-art');
      art.append(sprite(c));
      tile.append(art, el('strong', null, shortNames[c.id]),
        el('small', null, entry.opens ? 'Opened' : `${c.days} ${c.days === 1 ? 'day' : 'days'}`));
      tile.addEventListener('click', () => { selectedTier = c.id; render(); });
      return tile;
    });
    find('treasure-cards').replaceChildren(...cards);

    const todayLink = find('treasure-today');
    const todayText = ready && today.length
      ? remaining === 0 ? 'Today’s habits are complete.' : `${remaining === 1 ? 'One habit' : remaining + ' habits'} left to clear today.`
      : 'Check today’s habits to start a clear day.';
    todayLink.replaceChildren(el('span', 'lb-treasure-today-icon', '✓'), el('span', null, todayText), el('span', 'lb-treasure-today-arrow', '→'));
    const refocus = focusTier ? cards.find(tile => tile.dataset.tier === focusTier)
      : focusAction ? (focusAction === 'open' && canOpen ? stage : preview) : null;
    refocus?.focus({ preventScroll: true });
  }
  function switchView(treasure) {
    active = treasure;
    root.toggleAttribute('data-rewards-view', treasure);
    if (!treasure && showing) showing.dialog.close();
    if (treasure) {
      const sheet = find('league-sheet');
      if (sheet?.open && typeof sheet.close === 'function') sheet.close();
    }
    for (const id of ['league-hub', 'league-view', 'league-footer', 'league-controls']) {
      const node = find(id);
      if (node) node.hidden = treasure;
    }
    find('treasures').hidden = !treasure;
    find('treasure-clears').hidden = !treasure;
    const eyebrowEl = find('treasure-eyebrow');
    if (eyebrowEl) {
      eyebrowEl.hidden = false;
      eyebrowEl.textContent = treasure ? 'Reward trail' : 'Compete & collect';
    }
    if (soundBtn) soundBtn.hidden = !treasure;
    find('show-treasures').setAttribute('aria-pressed', String(treasure));
    find('show-league').setAttribute('aria-pressed', String(!treasure));
    const titleEl = find('lb-page-title');
    if (titleEl && treasure) titleEl.textContent = 'Rewards';
    if (treasure) {
      find('lb-intro-text').textContent = 'Finish your scheduled habits to earn clear days.';
      render();
    } else {
      redrawLeague();
    }
  }
  find('show-treasures').addEventListener('click', () => switchView(true));
  find('lb-solo-chests')?.addEventListener('click', () => {
    switchView(true);
    find('show-treasures')?.focus();
  });
  find('show-league').addEventListener('click', () => switchView(false));
  let queued = false;
  const refresh = () => {
    if (queued) return;
    queued = true;
    queueMicrotask(() => {
      queued = false;
      if (!root.isConnected) return;
      if (active) render(); else redrawLeague();
    });
  };
  for (const name of ['habitarc:data-changed', 'habitarc:sync-status-changed', 'habitarc-auth-state-changed']) window.addEventListener(name, refresh);
  const openChestsFirst = window.location.hash === '#chests' || window.location.hash === '#treasures';
  switchView(openChestsFirst);
}
