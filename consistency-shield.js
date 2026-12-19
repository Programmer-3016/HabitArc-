/* ARC Consistency Shield — transparent habits risk triage, not an AI prediction. */
import { taskStore, newTask, localDay } from './task-store.js';
import { isScheduledOn, isLoggedOn } from './habit-schedule.js';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shift=(date,n)=>{const d=new Date(date+'T12:00:00');d.setDate(d.getDate()+n);return localDay(d);};
export function analyzeConsistency(habits,history=[],today=localDay()){
 const statuses=new Map();
 for(const record of history||[]){
   if(record?.status==='completed'||record?.status==='not_completed')
     statuses.set(record.habitId+'|'+record.date,record.status==='completed');
 }
 const scored=[];
 for(const habit of habits||[]){
   const logged=date=>statuses.get(habit.id+'|'+date)??isLoggedOn(habit,date);
   if(!isScheduledOn(habit,today)||logged(today))continue;
   const days=[];
   for(let i=1;i<=14;i++){
     const date=shift(today,-i);
     if(isScheduledOn(habit,date))days.push({date,done:logged(date)});
   }
   if(days.length<5)continue;
   const missed=days.filter(d=>!d.done).length;
   const recentMisses=days.slice(0,3).filter(d=>!d.done).length;
   const rate=Math.round((days.length-missed)/days.length*100);
   const atRisk=recentMisses>=2&&rate<75;
   scored.push({id:habit.id,title:habit.name||'Habit',icon:habit.icon||'repeat',days:days.length,missed,recentMisses,rate,atRisk,
     suggestion:'Try just 2 minutes of '+(habit.name||'this habit')+' today.'});
 }
 return scored.filter(item=>item.atRisk)
   .sort((a,b)=>b.recentMisses-a.recentMisses||a.rate-b.rate||b.missed-a.missed)
   .slice(0,2);
}
let mounted=null;
export function mountConsistencyShield(root=document.getElementById('ha-shield')){
 if(!root||!root.isConnected)return;
 if(mounted?.root===root)return;
 mounted?.cleanup?.();
 const controller=new AbortController(),signal=controller.signal;
 taskStore.start();
 function render(){
   if(!root.isConnected)return;
   const habits=window.HabitArc?.getHabits?.()||[];
   const risks=analyzeConsistency(habits);
   const body=root.querySelector('#ha-shield-results');
   if(!body)return;
   if(!risks.length){
     body.innerHTML='<p class="ha-shield-ok">No reset suggestions today.</p>';
     return;
   }
   const pending=taskStore.getTasks(),today=localDay();
   body.innerHTML=risks.slice(0,1).map(h=>{
     const title='2-minute reset: '+h.title.slice(0,125);
     const exists=pending.some(t=>!t.completed&&t.dueDate===today&&t.habitId===h.id&&t.title===title);
     return '<article class="ha-shield-item"><span class="ha-shield-inline-ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.8-3 8.9-7 10-4-1.1-7-5.2-7-10V6l7-3z"/></svg></span>'+
       '<div class="ha-shield-item-content"><strong>'+esc(h.title)+': missed '+h.recentMisses+' of the last 3 scheduled check-ins.</strong></div>'+
       '<button type="button" data-shield-id="'+esc(h.id)+'"'+(exists?' disabled':'')+'>'+
       (exists?'Added ✓':'2m Reset')+'</button></article>';
   }).join('');
 }
 root.addEventListener('click',e=>{
   const btn=e.target.closest('[data-shield-id]');
   if(!btn||btn.disabled)return;
   const id=btn.dataset.shieldId;
   const habit=window.HabitArc?.getHabitById?.(id);
   const date=localDay();
   if(!habit||!analyzeConsistency([habit],[],date).length){render();return;}
   if(!window.confirm('Add a 2-minute reset task for '+habit.name+' to today’s Plan? Your habit goal and streak stay unchanged.'))return;
   const title='2-minute reset: '+habit.name.slice(0,125);
   const existing=taskStore.getTasks().some(t=>!t.completed&&t.dueDate===date&&t.habitId===id&&t.title===title);
   if(existing){render();return;}
   try{taskStore.put(newTask({title,habitId:id,dueDate:date,priority:'low',description:'Tiny restart, not a replacement for the original habit.'}));render();}
   catch(error){const st=root.querySelector('#ha-shield-status');if(st)st.textContent='Could not add task: '+(error.message||'storage error');}
 },{signal});
 window.addEventListener('habitarc:data-changed',render,{signal});
 const unsub=taskStore.subscribe(render);
 mounted={root,cleanup(){controller.abort();unsub();}};
 render();
}
export function unmountConsistencyShield(){mounted?.cleanup();mounted=null;}
if(typeof window!=='undefined')window.HabitArcConsistencyShield={mount:mountConsistencyShield,unmount:unmountConsistencyShield};
