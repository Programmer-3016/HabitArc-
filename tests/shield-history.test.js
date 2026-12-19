import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeConsistency, mountConsistencyShield, unmountConsistencyShield } from '../consistency-shield.js';
import { taskStore, localDay } from '../task-store.js';

const today='2026-07-27'; // Monday
const daily=['sun','mon','tue','wed','thu','fri','sat'];
const habit={id:'h1',name:'Read',createdAt:'2026-07-01',repeat:daily};
const log=(date,status='completed')=>({habitId:habit.id,date,status});

test('Shield uses the schedule in effect on each date and excludes rest days',()=>{
  const changed={...habit,scheduleHistory:[
    {from:habit.createdAt,days:['mon','wed','fri']},
    {from:today,days:daily}
  ]};
  const [risk]=analyzeConsistency([changed],[log('2026-07-24'),log('2026-07-26')],today);
  assert.equal(risk.days,6);
  assert.equal(risk.recentMisses,2);
  assert.equal(risk.rate,17);
  assert.deepEqual(analyzeConsistency([changed],[],'2026-07-26'),[]);
});

test('Shield skips completed habits, respects undos, and waits for five scheduled days',()=>{
  const done={...habit,completions:{[today]:true}};
  assert.deepEqual(analyzeConsistency([done],[],today),[]);
  assert.deepEqual(analyzeConsistency([habit],[log(today)],today),[]);
  assert.equal(analyzeConsistency([done],[log(today,'not_completed')],today).length,1);
  assert.deepEqual(analyzeConsistency([{...habit,createdAt:'2026-07-23'}],[],today),[]);
  assert.deepEqual(analyzeConsistency([{...habit,starterHabit:true}],[],today),[]);
});

test('Shield states the missed count without claiming consecutive misses or unsupported stability',t=>{
  const yesterday=new Date();
  yesterday.setDate(yesterday.getDate()-1);
  const current={...habit,createdAt:'2000-01-01',completions:{[localDay(yesterday)]:true}};
  const body={},root=Object.assign(new EventTarget(),{isConnected:true,querySelector:()=>body});
  const previous=globalThis.window;
  t.mock.method(taskStore,'start',()=>{});
  globalThis.window=Object.assign(new EventTarget(),{HabitArc:{getHabits:()=>[],getHabitById:()=>current}});
  t.after(()=>{
    unmountConsistencyShield();
    if(previous===undefined)delete globalThis.window;
    else globalThis.window=previous;
  });
  mountConsistencyShield(root);
  assert.match(body.innerHTML,/No reset suggestions today/);
  window.HabitArc.getHabits=()=>[current];
  window.dispatchEvent(new Event('habitarc:data-changed'));
  assert.match(body.innerHTML,/missed 2 of the last 3 scheduled check-ins/);
  // A stale reset button must not prompt after a check-in in another view.
  current.completions[localDay()]=true;
  root.closest=()=>({dataset:{shieldId:current.id}});
  root.dispatchEvent(new Event('click'));
  assert.doesNotMatch(body.innerHTML,/data-shield-id/);
});
