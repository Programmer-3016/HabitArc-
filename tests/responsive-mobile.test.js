import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');

test('ARC Zen mobile home uses document scrolling and keeps conversation scroll independent',()=>{
  const css=read('app-ui.css');
  const arc=read('Arc_AI.html');
  assert.match(css,/body\.ha-arc-body:has\(#arc-zen-home:not\(\.hidden\)\)\s*\{[\s\S]*?height:auto;[\s\S]*?overflow-y:auto;/);
  assert.match(css,/body\.ha-arc-body:has\(#arc-zen-home:not\(\.hidden\)\) \.ha-arc-scroll\s*\{[\s\S]*?overflow:visible;/);
  assert.match(css,/body\.ha-arc-body:not\(:has\(#arc-zen-home:not\(\.hidden\)\)\)\s*\{[\s\S]*?padding-bottom:0;/);
  assert.match(css,/\.ha-arc-scroll\s*\{[\s\S]*?overflow-y: auto;/);
  assert.match(arc,/const wasZenHome = zenHome/);
  assert.match(arc,/typeof window\.scrollTo === 'function'/);
});

test('Small phones keep Plan, Rescue, Task and Notes date/action controls in view',()=>{
  const day=read('day-workspace.css');
  const rescue=read('rescue-mode.css');
  const tasks=read('plan-tasks.css');
  const notes=read('notes-studio.css');
  assert.match(day,/@media \(max-width:380px\)/);
  assert.match(day,/\.ha-day-datebar\s*\{[\s\S]*?grid-template-columns:40px minmax\(0,1fr\) 40px/);
  assert.match(day,/\.ha-day-peek-header\s*\{align-items:flex-start;flex-wrap:wrap\}/);
  assert.match(rescue,/\.ha-rescue-move-date\s*\{[\s\S]*?width:calc\(100% - 27px\)/);
  assert.match(rescue,/\.ha-rescue-actions\s*\{[\s\S]*?position:sticky/);
  assert.match(tasks,/\.ha-task-dialog-actions\s*\{[\s\S]*?position:sticky/);
  assert.match(notes,/\.notes-dialog-actions\s*\{[\s\S]*?position:\s*sticky/);
  for(const [name,css] of [['app-ui.css',read('app-ui.css')],['arc-sheet.css',read('arc-sheet.css')],['day-workspace.css',day],['rescue-mode.css',rescue],['plan-tasks.css',tasks],['notes-studio.css',notes],['leaderboard.css',read('leaderboard.css')],['consistency-shield.css',read('consistency-shield.css')]]){
    assert.equal((css.match(/\{/g)||[]).length,(css.match(/\}/g)||[]).length,name+' CSS blocks');
  }
});

test('Desktop, tablet, and narrow phone UI responsiveness guards stay intact across shell and modules',()=>{
  const appCss=read('app-ui.css');
  const notes=read('notes-studio.css');
  const rescue=read('rescue-mode.css');
  const shield=read('consistency-shield.css');
  const day=read('day-workspace.css');
  const tasks=read('plan-tasks.css');
  const lb=read('leaderboard.css');
  const onboarding=read('Onboarding.html');

  // Shared desktop tablet topbar (768-1140px) & Habit Detail title truncation
  assert.match(appCss,/@media \(min-width: 768px\) and \(max-width: 1140px\)[\s\S]*?body > header nav[\s\S]*?overflow-x:\s*auto/);
  assert.match(appCss,/body > header #habit-name-title\s*\{[^}]*text-overflow:\s*ellipsis/);
  assert.match(appCss,/body > header\.md\\:hidden a\.ha-hdr-profile\s*\{[^}]*width:\s*31px !important/);
  assert.match(appCss,/\.ha-insights-spotlight-row > div:nth-child\(2\)\s*\{\s*min-width:\s*0;\s*\}/);

  // Notes Studio alignment: uses shared top navigation (no legacy .notes-topbar / 750px gap) and scoped CSS
  assert.doesNotMatch(notes,/@media\(max-width:750px\)/);
  assert.doesNotMatch(notes,/\.notes-topbar/);
  assert.match(appCss,/@media \(min-width: 768px\) and \(max-width: 1140px\)[\s\S]*?\.ha-brand-wordmark|body > header nav/);

  // Rescue dialog uses viewport width (not dvh) for max-width on mobile
  assert.doesNotMatch(rescue,/max-width:calc\(100dvh/);
  assert.match(rescue,/\.ha-rescue-dialog\s*\{[\s\S]*?max-width:calc\(100vw/);

  // Shield, Workspace & Planner grids prevent flex/grid blowout
  assert.match(shield,/min-width:min\(170px,100%\)/);
  assert.match(day,/\.ha-day-bottom\{[^}]*repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(tasks,/\.ha-task-field-pair\s*\{[^}]*repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(lb,/\.lb-standings table\s*\{[\s\S]*?table-layout:\s*fixed/);

  // Onboarding uses 8 steps including custom AI naming without runner character picker and allows zoom
  assert.ok(onboarding.includes('const totalSteps = 5;'));
  assert.ok(onboarding.includes('id="reminder-time-options"'));
  assert.equal((onboarding.match(/class="hdr-seg/g)||[]).length, 5, 'five step dots');
  assert.match(onboarding,/class="ob-card"[\s\S]*id="prev-step-btn"[\s\S]*id="next-step-btn"/, 'Back and the main button share the foot of the sheet');
  assert.match(onboarding,/html, body \{[^}]*overflow: hidden/, 'the onboarding page itself never scrolls');
  assert.match(onboarding,/\.ob-card \{[^}]*height: min\(clamp\(/, 'the sheet has one size on every step');
  assert.match(onboarding,/visualViewport[\s\S]*?shell\.style\.height/, 'the page fits what is really on screen, not what the browser reports');
  assert.match(onboarding,/id="own-add-btn"/, 'a habit in your own words can be added');
  assert.match(onboarding,/id="prev-step-btn"[^>]*display:none/, 'Back never flashes on the first step');
  assert.equal((onboarding.match(/class="ob-row pick time-opt"/g)||[]).length, 4, 'reminder times are rows like every other step');
  assert.equal((onboarding.match(/>Continue with Google</g)||[]).length, 1, 'Google is offered once on the last step');
  assert.doesNotMatch(onboarding,/ob-d1-check-btn|Try your first check-in/, 'the last step saves the plan, with no practice check-in');
  assert.doesNotMatch(onboarding,/plan-habits\.svg/, 'icons are in the page, so none pops in late');
  const landing=read('landing/index.html');
  assert.equal((landing.match(/href="\.\.\/Onboarding\.html"/g)||[]).length, 4, 'every way into the app from the landing leads to onboarding');
  assert.match(landing,/#world::before\{[^}]*open-wide\.webp/, 'a picture of the harbour stands in until the world is ready');
  assert.match(read('dashboard-scenery.js'),/classList\.add\('ready'\)/, 'the Today picture appears in one piece');
  assert.doesNotMatch(onboarding,/onboarding-companion-picker|companion-sprites\.js|streak-runner\.js/);
  assert.doesNotMatch(onboarding,/user-scalable=no|maximum-scale=1\.0/);
});

test('Project-wide focus states suppress inner/Tailwind double rings and Planner 3-tab row survives SPA navigation',()=>{
  const appJs=read('app.js');
  const appUiJs=read('app-ui.js');
  const appCss=read('app-ui.css');
  const hubCss=read('productivity-hub.css');
  const notesCss=read('notes-studio.css');
  const planCss=read('plan-tasks.css');
  const dayCss=read('day-workspace.css');
  const rescueCss=read('rescue-mode.css');
  const habitsHtml=read('Habits.html');
  const addHabitHtml=read('Add_Habit.html');

  // No blanket !important neon outline on input/select/textarea inside styled wrappers
  assert.doesNotMatch(appJs,/:where\([^)]*input[^)]*\):focus-visible[\s\S]*?#10b981 !important/);

  // Composite search wrappers (Command Center + Notes Studio) move focus glow to the outer container
  assert.match(hubCss,/\.ha-command-search input,[\s\S]*?outline:\s*none !important[\s\S]*?--tw-ring-shadow:\s*0 0 #0000 !important/);
  assert.match(hubCss,/\.ha-command-search:focus-within\s*\{/);
  assert.match(notesCss,/\.notes-search input,[\s\S]*?outline:\s*none !important[\s\S]*?--tw-ring-shadow:\s*0 0 #0000 !important/);
  assert.match(notesCss,/\.notes-search:focus-within\s*\{/);

  // Boxed/underline inputs suppress @tailwindcss/forms double focus rings across pages and dialogs
  for(const [name,css] of [['app-ui.css',appCss],['plan-tasks.css',planCss],['day-workspace.css',dayCss],['rescue-mode.css',rescueCss],['Add_Habit.html',addHabitHtml]]){
    assert.match(css,/--tw-ring-shadow:\s*0 0 #0000 !important/,name+' must clear Tailwind forms ring');
  }
  assert.match(habitsHtml,/refocusedBtn\?\.focus\(\{ preventScroll: true \}\)/);

  // Planner 3-tab switcher stays 3 columns on both cold load and Dashboard -> Habits SPA navigation
  assert.match(planCss,/\.ha-plan-modes\s*\{[\s\S]*?grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(appUiJs,/STYLE_ORDER[\s\S]*?'plan-tasks\.css'[\s\S]*?'rescue-mode\.css'[\s\S]*?'day-workspace\.css'/);
  assert.match(appUiJs,/insertBefore\(existing, anchor\)/);
});

test('Notes Studio shares unified shell topbar, Leaderboard preloads styles before DOM swap, and tab transitions stay uniform',()=>{
  const appUiJs=read('app-ui.js');
  const appCss=read('app-ui.css');
  const notesHtml=read('Notes.html');
  const lbHtml=read('Leaderboard.html');

  // Notes shares Tailwind shell, desktop topbar CTA/streak/profile, and unified mobile header
  assert.match(notesHtml,/id="tailwind-config"/);
  assert.match(notesHtml,/href="Add_Habit\.html"/);
  assert.match(notesHtml,/id="header-streak-count-web"/);
  assert.doesNotMatch(notesHtml,/notes-topbar/);

  // Leaderboard awaits stylesheet + module before replacing <main>, and trophy SVG has explicit bounds
  assert.match(appUiJs,/targetPage === 'Leaderboard\.html'[\s\S]*?ensureLeaderboardStyles\(\)[\s\S]*?ensureLeaderboardModule\(\)/);
  assert.match(appCss,/\[hidden\]\s*\{\s*display:\s*none !important;\s*\}/);
  assert.match(appCss,/@keyframes haTabEnter/);
  assert.match(appCss,/html\.ha-spa-navigated body > main/);
  assert.match(lbHtml,/<svg class="lb-icon"\s+width="19"\s+height="19"[^>]*fill="none"/);
});

test('Retains four-tab mobile navigation and refreshes installed app styles',()=>{
  const html=read('Arc_AI.html');
  const nav=html.match(/<nav class="ha-bottom-nav[\s\S]*?<\/nav>/)?.[0]||'';
  assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(x=>x[1]),
    ['Dashboard.html','Habits.html','Notes.html','Insights.html']);
  assert.match(read('sw.js'), /'\/app-ui\.css'/);
  const revision = read('sw.js').match(/const CACHE_NAME = 'habitarc-shell-v(\d+)'/);
  assert.ok(Number(revision?.[1]) >= 39, 'offline Iron Chest art requires shell v39 or newer');
  assert.match(read('tests/ui-layout.mjs'),/Android 320\/360\/390px/);
  assert.match(read('tests/ui-layout.mjs'),/\[320,360,390\]/);
});

test('Unified Top Bar keeps HabitArc brand logo, live Icon 3 Soul-Crown, Leaderboard, and Profile identical across all tabs',()=>{
  const dashCss=read('dashboard-pixel.css');
  const appUiJs=read('app-ui.js');
  const appJs=read('app.js');
  assert.doesNotMatch(dashCss,/\.ha-brand-badge\s*\{\s*display:\s*none/,'Dashboard mobile header must never hide HabitArc logo');
  assert.doesNotMatch(dashCss,/ha-mobile-top-action/,'Dashboard must share unified .ha-hdr-profile Leaderboard control');
  assert.match(appUiJs,/data-soul-flame="3"[\s\S]*?ha-soul-crown-canvas/);
  assert.match(appJs,/const appendPersonSvg = target =>[\s\S]*?if \(photoUrl\)/,'appendPersonSvg must be defined before photoUrl branch');

  for(const page of ['Dashboard.html','Habits.html','Notes.html','Insights.html','Leaderboard.html','Profile.html','Settings.html','Arc_AI.html','Add_Habit.html']){
    const html=read(page);
    const mobileHeader=html.match(/<header\b[^>]*md:hidden[\s\S]*?<\/header>/)?.[0]||'';
    assert.ok(mobileHeader.includes('class="ha-brand-badge"'),`${page} missing HabitArc brand badge`);
    assert.ok(mobileHeader.includes('href="Leaderboard.html"'),`${page} missing mobile Leaderboard shortcut`);
    assert.ok(mobileHeader.includes('href="Profile.html"'),`${page} missing mobile Profile shortcut`);
  }
});
