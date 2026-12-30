(() => {
const D=window.APP_DATA,W=D.workouts,I=D.exerciseInfo,PEOPLE=['David','Michelle'],DB='dm-strength-v1',STORE='workouts';
let db,active=null,blockIndex=0,draft={},timerInt=null,deferredPrompt=null,selected=[],workoutType='gym',renderToken=0,homeToken=0,timed=null,saving=false;
const routines=window.ROUTINES;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const toast=m=>{const e=$('#toast');e.textContent=m;e.classList.add('show');clearTimeout(e.t);e.t=setTimeout(()=>e.classList.remove('show'),1800)};
function openDB(){return new Promise((res,rej)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(STORE))r.result.createObjectStore(STORE,{keyPath:'id'})};r.onsuccess=()=>{db=r.result;res()};r.onerror=()=>rej(r.error)})}
function all(){return new Promise((res,rej)=>{const t=db.transaction(STORE,'readonly'),r=t.objectStore(STORE).getAll();r.onsuccess=()=>res(r.result||[]);r.onerror=()=>rej(r.error)})}
function show(id){if(active&&id!=='workoutView'){if(!confirm('Leave this workout? Unsaved work will be lost.'))return;stopTimer();stopTimed();active=null;timed=null;selected=[];renderToken++;$('#blockNav').innerHTML='';}$$('.view').forEach(v=>v.classList.toggle('active',v.id===id));$$('.nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.view===id));if(id==='progressView')renderProgress();if(id==='homeView')home()}
function target(e){return `${e.sets} × ${e.min}–${e.max} ${e.unit}`}
const typeOf=w=>w.type||'gym';
const titles={gym:'Gym',calisthenics:'Calisthenics',stretching:'Stretching'};
function nextFor(logs,person,type){
  const latest=logs.filter(w=>w.person===person&&typeOf(w)===type&&(type==='gym'?(w.sets||[]).length:w.completed===true)&&[1,2,3].includes(Number(w.day))).sort((a,b)=>new Date(b.date)-new Date(a.date))[0];
  return latest?String(Number(latest.day)%3+1):'1';
}
async function home(){
  const token=++homeToken,h=$('#workoutCards');h.innerHTML='';
  $$('[data-people]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.people==='both'?selected.length===2:selected.length===1&&selected[0]===b.dataset.people)));
  $$('[data-type]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.type===workoutType)));
  $('#sessionChoices').classList.toggle('hidden',!selected.length);
  if(!selected.length)return;
  $('#workoutTypeLabel').textContent=workoutType==='gym'?'Alternating sets':workoutType==='calisthenics'?'30 minutes':'15 minutes';
  const logs=db?await all():[];if(token!==homeToken)return;
  const next=Object.fromEntries(selected.map(person=>[person,nextFor(logs,person,workoutType)]));
  $('#nextRotation').innerHTML=selected.map(p=>`<p class="rotation-line"><strong>${p}:</strong> next ${titles[workoutType]} ${next[p]}</p>`).join('')+(selected.length===2&&next.David!==next.Michelle?'<p class="input-hint">Your rotations differ. Choose an agreed workout; both people who complete it continue from the workout they actually did.</p>':'');
  const entries=workoutType==='gym'?Object.entries(W):routines[workoutType].map(x=>[x.id,x]);
  entries.forEach(([day,w])=>{
    const b=document.createElement('button'); b.type='button';b.className='workout-card';b.dataset.day=day;
    const due=selected.filter(person=>next[person]===day);
    if(due.length)b.classList.add('suggested');
    b.innerHTML=workoutType==='gym'?`<strong>${w.name}</strong><div class="meta">${selected.join(' + ')} · ${w.blocks.length} paired blocks · ${w.blocks.reduce((n,x)=>n+x.exercises.length,0)} exercises</div><div class="blocks">${w.blocks.map(x=>`<span class="pill">${x.label}: ${x.exercises.map(e=>e.name).join(' + ')}</span>`).join('')}</div>`:`<strong>${w.name}</strong><div class="meta">${w.description}</div><p class="meta">${selected.join(' + ')} · Guided timer</p>`;
    if(due.length)b.insertAdjacentHTML('beforeend',`<div class="meta"><strong>Next for ${due.join(' + ')}</strong></div>`);
    b.onclick=()=>start(day);h.appendChild(b);
  });
}
function start(day){
  if(!selected.length)return;
  if(!db){toast('Local storage unavailable.');return;}
  if(active&&!confirm('Start a new workout? Unsaved work will be lost.'))return;
  stopTimer();stopTimed();renderToken++;
  const w=workoutType==='gym'?W[day]:routines[workoutType].find(r=>r.id===day);
  active={day,...w,type:workoutType,people:[...selected],startedAt:new Date().toISOString(),groupSessionId:`group-${Date.now()}-${Math.random().toString(36).slice(2)}`};
  blockIndex=0;draft={};timed=null;saving=false;$('#workoutTitle').textContent=w.name;$('#workoutPeople').textContent=active.people.join(' + ').toUpperCase();
  if(active.type==='gym'){nav();renderBlock()}else{timed={index:0,remaining:active.blocks[0].seconds*1000,deadline:0,running:false,completed:new Set(),skipped:new Set(),review:false};$('#blockNav').innerHTML='';renderTimed();}
  show('workoutView');window.scrollTo(0,0)
}
function nav(){const n=$('#blockNav');n.innerHTML='';active.blocks.forEach((b,i)=>{const x=document.createElement('button');x.type='button';x.textContent=b.label;x.classList.toggle('active',i===blockIndex);x.onclick=()=>{blockIndex=i;nav();renderBlock()};n.appendChild(x)})}
const dk=(person,id,n)=>`${person}:${id}:${n}`;function gd(person,e,n){const k=dk(person,e.id,n);if(!draft[k])draft[k]={weight:'',reps:'',rir:'2',done:false};return draft[k]}
async function lastSession(person,id){const a=(await all()).filter(w=>w.person===person&&(w.sets||[]).some(s=>s.exerciseId===id)).sort((a,b)=>new Date(b.date)-new Date(a.date));return a.length?a[0].sets.filter(s=>s.exerciseId===id):null}
function rec(e,l){if(!l||!l.length)return'Start light · ~2–3 RIR.';if(e.id==='single_leg_calf_raise_tempo')return l.length>=e.sets&&l.slice(0,e.sets).every(s=>Number(s.reps)>=e.max&&Number(s.rir)>=1)?'Tempo 3s down / 2s bottom / 2s top. At 3 × 15, add resistance if safe.':'Keep strict 3s down / 2s bottom / 2s top; build to 15/leg.';const ok=l.length>=e.sets&&l.slice(0,e.sets).every(s=>Number(s.reps)>=e.max&&Number(s.rir)>=1&&Number(s.rir)<=3);if(ok)return'Increase weight next time.';if(l.some(s=>Number(s.reps)<e.min))return'Keep/reduce weight until all sets hit range.';return'Keep weight · build reps.'}
function lastText(e,l){return l&&l.length?l.map(s=>`${s.weight?`${esc(s.weight)} lb × `:''}${esc(s.reps)}${e.unit==='sec'?' sec':''}`).join(' · '):'No previous workout.'}
async function renderBlock(){stopTimer();const token=++renderToken;const b=active.blocks[blockIndex],rounds=Math.max(...b.exercises.map(e=>e.sets)),body=$('#workoutBody');body.innerHTML=`<div class="card"><div class="block-header"><div><div class="eyebrow">SUPERSET ${b.label}</div><div class="block-title">${b.exercises.map(e=>e.name).join(' + ')}</div></div><div class="muted">${rounds} rounds</div></div><div id="exercisePanels"></div><div id="timer" class="timer"><div><div class="eyebrow" style="color:#cbd5e1">REST</div><div id="timerTime" class="timer-time"></div></div><div><button id="timerSkip" type="button">Skip</button> <button id="timerPlus" type="button">+30s</button></div></div><div class="next-card"><button id="prevBlock" class="secondary" type="button">Previous</button><button id="nextBlock" class="primary" type="button">${blockIndex===active.blocks.length-1?'Finish workout':'Next block'}</button></div></div>`;const h=$('#exercisePanels');
for(let exIndex=0;exIndex<b.exercises.length;exIndex++){const e=b.exercises[exIndex],history={};for(const p of active.people){history[p]=await lastSession(p,e.id);if(token!==renderToken||!active)return;}const p=document.createElement('div');p.className='exercise-panel';p.innerHTML=`<div class="exercise-name"><span class="exercise-code">${e.code}</span>${e.name}</div><div class="target">${target(e)}</div><div class="person-history-grid ${active.people.length===1?'solo':''}">${active.people.map(person=>`<div class="person-history ${person.toLowerCase()}"><strong>${person}</strong><div class="lastline">Last: ${lastText(e,history[person])}</div><div class="rec">${rec(e,history[person])}</div></div>`).join('')}</div><div class="round-list"></div><details class="details"><summary>How to do this exercise</summary><div class="detail-grid"><div><strong>Equipment</strong>${I[e.id]?.equipment||''}</div><div><strong>Setup</strong>${I[e.id]?.setup||''}</div><div><strong>How</strong>${I[e.id]?.how||''}</div><div><strong>Form cues</strong>${I[e.id]?.cues||''}</div><div><strong>Common mistakes</strong>${I[e.id]?.mistakes||''}</div></div></details>`;const rl=p.querySelector('.round-list');
for(let n=1;n<=e.sets;n++){const rc=document.createElement('div');rc.className='round-card';rc.innerHTML=`<div class="round-title">Set ${n}</div>`;for(const person of active.people){const d=gd(person,e,n),l=history[person];if(!d.weight&&l&&l[n-1]?.weight)d.weight=l[n-1].weight;const row=document.createElement('div');row.className='person-row';row.innerHTML=`<div class="person-label"><span class="person-badge ${person.toLowerCase()}">${person[0]}</span></div><label>Weight<input inputmode="decimal" data-f="weight" aria-label="${person} ${e.name} set ${n} weight" value="${esc(d.weight||'')}" placeholder="lb"></label><label>${e.unit==='sec'?'Seconds':'Reps'}<input inputmode="numeric" data-f="reps" aria-label="${person} ${e.name} set ${n} ${e.unit}" value="${esc(d.reps||'')}" placeholder="${e.unit==='sec'?'45':'10'}"></label><label>RIR<input inputmode="numeric" data-f="rir" aria-label="${person} ${e.name} set ${n} reps in reserve" value="${esc(d.rir??'2')}"></label><button type="button" class="complete-set ${d.done?'done':''}" aria-label="Complete ${person} set ${n}">${d.done?'✓':'○'}</button>`;row.querySelectorAll('input').forEach(inp=>inp.oninput=()=>gd(person,e,n)[inp.dataset.f]=inp.value.trim());row.querySelector('.complete-set').onclick=()=>{const dd=gd(person,e,n),rv=Number(row.querySelector('[data-f="reps"]').value);if(!rv||rv<1){toast('Enter reps or seconds first.');return}dd.weight=row.querySelector('[data-f="weight"]').value.trim();dd.reps=rv;dd.rir=Math.max(0,Math.min(10,Number(row.querySelector('[data-f="rir"]').value||2)));dd.done=!dd.done;row.querySelector('.complete-set').classList.toggle('done',dd.done);row.querySelector('.complete-set').textContent=dd.done?'✓':'○';if(dd.done&&shouldRest(b,exIndex,n))timer(b.rest)};rc.appendChild(row)}rl.appendChild(rc)}h.appendChild(p)}
$('#prevBlock').disabled=blockIndex===0;$('#prevBlock').onclick=()=>{if(blockIndex){blockIndex--;nav();renderBlock()}};$('#nextBlock').onclick=()=>{if(blockIndex===active.blocks.length-1)finish();else{blockIndex++;nav();renderBlock()}}}
function shouldRest(block,exIndex,setNo){const e=block.exercises[exIndex];return active.people.every(person=>block.exercises.every(ex=>setNo>ex.sets||gd(person,ex,setNo).done))}
function timer(sec){stopTimer();const e=$('#timer');if(!e)return;let left=sec;e.classList.add('show');const paint=()=>$('#timerTime').textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;paint();timerInt=setInterval(()=>{left--;paint();if(left<=0){stopTimer();toast('Rest complete')}},1000);$('#timerSkip').onclick=stopTimer;$('#timerPlus').onclick=()=>{left+=30;paint()}}
function stopTimer(){if(timerInt){clearInterval(timerInt);timerInt=null}const e=$('#timer');if(e)e.classList.remove('show')}
function stopTimed(){if(timerInt){clearInterval(timerInt);timerInt=null}if(timed)timed.running=false;}
const timeText=ms=>{const n=Math.max(0,Math.ceil(ms/1000));return `${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`;};
function renderTimed(){
  if(!active||!timed)return;
  if(timed.review){renderTimedReview();return;}
  const b=active.blocks[timed.index],next=active.blocks[timed.index+1],body=$('#workoutBody');
  $('#routineAnnouncement').textContent=`Step ${timed.index+1}: ${b.title}, ${b.seconds} seconds.`;
  const doneSeconds=[...timed.completed].reduce((sum,n)=>sum+active.blocks[n].seconds,0);
  body.innerHTML=`<div class="card routine-panel"><div class="eyebrow">${b.phase} · Step ${timed.index+1} / ${active.blocks.length}</div><h3>${b.title}</h3><p class="routine-cue">${b.cue}</p><p class="routine-count">Target: ${active.minutes} min · ${Math.floor(doneSeconds/60)}m ${doneSeconds%60}s completed</p><progress class="routine-progress" aria-label="Routine steps completed" max="${active.blocks.length}" value="${timed.completed.size}"></progress>
  <div class="routine-timer"><div class="eyebrow">TIME REMAINING</div><div id="routineTime" class="routine-time" role="timer">${timeText(timed.remaining)}</div><div id="timerStatus" role="status" class="eyebrow">${timed.running?'Running':'Ready'}</div></div>
  <div class="routine-controls"><button id="timedToggle" class="primary" type="button">${timed.running?'Pause':'Start / resume'}</button><button id="timedRestart" type="button">Restart step</button><button id="timedSkip" type="button">Skip step</button></div>
  <p class="routine-note"><strong>Next:</strong> ${next?next.title+' · '+timeText(next.seconds*1000):'Review and save'}</p>
  <div class="routine-actions"><button id="restartRoutine" class="secondary" type="button">Restart routine</button><button id="endRoutine" class="secondary" type="button">End & review</button></div>
  <p class="routine-note">Choose the level that matches your ability: progress only when you can maintain control, use good technique and breathe normally. Rest or reduce range as needed. If cold or stiff, warm up with additional gentle movement before the stretching timer. Avoid bouncing or forcing stretches. Use only stable support. Stop for pain, dizziness, unusual breathlessness or other concerning symptoms. Seek clinician advice for medical concerns or exercise restrictions.</p></div>`;
  $('#timedToggle').onclick=()=>timed.running?pauseTimed():resumeTimed();$('#timedRestart').onclick=()=>{pauseTimed();timed.remaining=b.seconds*1000;renderTimed()};$('#timedSkip').onclick=()=>advanceTimed(false);
  $('#restartRoutine').onclick=()=>{if(confirm('Restart this routine and clear today’s step progress?')){stopTimed();timed={index:0,remaining:active.blocks[0].seconds*1000,deadline:0,running:false,completed:new Set(),skipped:new Set(),review:false};renderTimed()}};
  $('#endRoutine').onclick=()=>{pauseTimed();timed.review=true;renderTimedReview()};
}
function pauseTimed(){if(!timed)return;if(timed.running)timed.remaining=Math.max(0,timed.deadline-Date.now());stopTimed();if(!timed.review)renderTimed();}
function resumeTimed(){
  if(!active||!timed||timed.review||timed.running)return;
  timed.running=true;timed.deadline=Date.now()+timed.remaining;renderTimed();
  timerInt=setInterval(tickTimed,100);
}
function tickTimed(){
  if(!timed?.running)return;
  timed.remaining=Math.max(0,timed.deadline-Date.now());
  const el=$('#routineTime');if(el)el.textContent=timeText(timed.remaining);
  if(timed.remaining<=0){advanceTimed(true);}
}
function advanceTimed(completed){
  if(!timed||timed.review)return;
  const wasRunning=timed.running;stopTimed();
  if(completed){timed.completed.add(timed.index);timed.skipped.delete(timed.index);}else{timed.skipped.add(timed.index);}
  // Pause between steps if the browser was hidden; never credit elapsed unobserved future steps.
  if(timed.index===active.blocks.length-1){timed.review=true;renderTimedReview();return;}
  timed.index++;timed.remaining=active.blocks[timed.index].seconds*1000;
  renderTimed();
  if(wasRunning&&completed&&!document.hidden)resumeTimed();
}
function renderTimedReview(){
  stopTimed();timed.review=true;
  const complete=timed.completed.size===active.blocks.length;
  const doneSeconds=[...timed.completed].reduce((sum,n)=>sum+active.blocks[n].seconds,0);
  $('#workoutBody').innerHTML=`<div class="card"><h3>${complete?'Routine finished':'Partial routine'}</h3><p>${timed.completed.size} of ${active.blocks.length} steps completed · ${timeText(doneSeconds*1000)} actual timed blocks.</p><p class="routine-note">${complete?'Select only the people who completed the routine.':'Partial routines can be saved, but do not advance the rotation.'}</p><fieldset class="selection"><legend>Who did this work?</legend><div class="routine-completion-list">${active.people.map(p=>`<label class="session-check"><input type="checkbox" data-saved-person="${p}"><span>${p}</span></label>`).join('')}</div></fieldset>
  <div class="next-card"><button id="returnRoutine" class="secondary" type="button" ${complete?'disabled':''}>Continue routine</button><button id="saveRoutine" class="primary" type="button">Save ${complete?'completed':'partial'} routine</button></div></div>`;
  $('#returnRoutine').onclick=()=>{timed.review=false;renderTimed()};$('#saveRoutine').onclick=finishTimed;
}
async function finishTimed(){
  if(!active||!timed||!timed.review||saving)return;
  const people=$$('[data-saved-person]:checked').map(e=>e.dataset.savedPerson);
  if(!people.length){toast('Choose who did the work first.');return;}
  if(!timed.completed.size){toast('Complete at least one timed step first.');return;}
  saving=true;
  const date=new Date().toISOString(),complete=timed.completed.size===active.blocks.length,seconds=[...timed.completed].reduce((n,i)=>n+active.blocks[i].seconds,0);
  try{
    await putMany(people.map(person=>({id:`${active.groupSessionId}-${person}`,groupSessionId:active.groupSessionId,person,type:active.type,day:active.day,name:active.name,date,startedAt:active.startedAt,sets:[],completed:complete,completedSeconds:seconds,plannedSeconds:active.minutes*60,completedSteps:[...timed.completed],skippedSteps:[...timed.skipped]})));
    active=null;timed=null;selected=[];$('#progressPerson').value=people[0];$('#progressType').value=workoutType;toast(people.join(' + ')+' routine saved');show('progressView');
  }catch{toast('Saving failed. Try again.')}finally{saving=false;}
}
async function finish(){
  if(!active||saving)return;
  if(active.type!=='gym'){if(timed.review){finishTimed();return;}pauseTimed();timed.review=true;renderTimedReview();return}
  const byPerson=Object.fromEntries(active.people.map(p=>[p,[]]));
  for(const b of active.blocks)for(const e of b.exercises)for(let n=1;n<=e.sets;n++)for(const person of active.people){const d=gd(person,e,n);if(d.done&&Number(d.reps)>0)byPerson[person].push({exerciseId:e.id,exerciseName:e.name,block:b.label,set:n,weight:d.weight,reps:Number(d.reps),rir:Number(d.rir??2)})}
  const people=active.people.filter(person=>byPerson[person].length);
  if(!people.length){toast('Complete at least one set first.');return;}
  saving=true;stopTimer();const date=new Date().toISOString();
  try{
    await putMany(people.map(person=>({id:`${active.groupSessionId}-${person}`,groupSessionId:active.groupSessionId,person,day:active.day,name:active.name,date,startedAt:active.startedAt,sets:byPerson[person]})));
    active=null;selected=[];toast(people.join(' + ')+' workout saved');$('#progressPerson').value=people[0];$('#progressType').value='gym';show('progressView');
  }catch{toast('Saving failed. Try again.')}finally{saving=false;}
}
function putMany(records){return new Promise((res,rej)=>{const t=db.transaction(STORE,'readwrite'),store=t.objectStore(STORE);records.forEach(o=>store.put(o));t.oncomplete=res;t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}
function names(){const m=new Map;Object.values(W).forEach(w=>w.blocks.forEach(b=>b.exercises.forEach(e=>m.set(e.id,e.name))));return [...m.entries()]}
async function renderProgress(){if(!db)return;const pp=$('#progressPerson').value,s=$('#progressExercise'),type=$('#progressType').value;$('#gymProgress').classList.toggle('hidden',type!=='gym');$('#chartCard').classList.toggle('hidden',type!=='gym');if(type!=='gym'){const a=(await all()).filter(w=>w.person===pp&&typeOf(w)===type).sort((a,b)=>new Date(b.date)-new Date(a.date)),h=$('#historyList');h.innerHTML='';a.slice(0,12).forEach(w=>{const d=document.createElement('div');d.className='history-item';d.innerHTML=`<strong>${new Date(w.date).toLocaleDateString()}</strong><div class="muted">${esc(w.name)}</div><div class="meta">${w.completed?'Completed':'Partial'} · ${timeText(Number(w.completedSeconds)*1000)} of ${timeText(Number(w.plannedSeconds)*1000)}</div>`;h.appendChild(d)});if(!a.length)h.innerHTML=`<div class="card muted">No ${pp} ${titles[type].toLowerCase()} history yet.</div>`;return;}if(!s.options.length)names().forEach(([id,n])=>{const o=document.createElement('option');o.value=id;o.textContent=n;s.appendChild(o)});const id=s.value||names()[0][0],a=(await all()).filter(w=>w.person===pp&&typeOf(w)==='gym').sort((a,b)=>new Date(b.date)-new Date(a.date)),sessions=a.map(w=>({w,sets:(w.sets||[]).filter(x=>x.exerciseId===id)})).filter(x=>x.sets.length);chart(sessions.slice().reverse());const h=$('#historyList');h.innerHTML='';sessions.slice(0,12).forEach(({w,sets})=>{const d=document.createElement('div');d.className='history-item';d.innerHTML=`<strong>${new Date(w.date).toLocaleDateString()}</strong><div class="muted">${esc(w.name)}</div><div class="meta">${sets.map(x=>`${x.weight?`${esc(x.weight)} lb × `:''}${esc(x.reps)} @ ${esc(x.rir)} RIR`).join(' · ')}</div>`;h.appendChild(d)});if(!sessions.length)h.innerHTML=`<div class="card muted">No ${pp} history yet.</div>`}
function chart(s){const c=$('#progressChart'),e=$('#progressEmpty');if(!s.length){c.style.display='none';e.style.display='block';return}c.style.display='block';e.style.display='none';const ctx=c.getContext('2d'),w=c.clientWidth||600,h=260,dpr=Math.min(devicePixelRatio||1,2);c.width=w*dpr;c.height=h*dpr;ctx.scale(dpr,dpr);ctx.clearRect(0,0,w,h);const p=s.map(({sets})=>({v:Math.max(...sets.map(x=>Number(x.weight)||Number(x.reps)||0))})),max=Math.max(...p.map(x=>x.v),1),min=Math.min(...p.map(x=>x.v),0),pad=30,x=i=>pad+(w-pad-15)*(p.length===1?.5:i/(p.length-1)),y=v=>h-pad-(h-pad-20)*((v-min)/(max-min||1));ctx.strokeStyle='#d1d5db';ctx.beginPath();ctx.moveTo(pad,10);ctx.lineTo(pad,h-pad);ctx.lineTo(w-10,h-pad);ctx.stroke();ctx.strokeStyle='#111827';ctx.lineWidth=2;ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(x(i),y(q.v)):ctx.moveTo(x(i),y(q.v)));ctx.stroke();ctx.fillStyle='#111827';p.forEach((q,i)=>{ctx.beginPath();ctx.arc(x(i),y(q.v),4,0,Math.PI*2);ctx.fill()})}
function guide(q=''){const h=$('#guideList');h.innerHTML='';names().filter(([,n])=>!q||n.toLowerCase().includes(q.toLowerCase())).forEach(([id,n])=>{const d=document.createElement('details');d.className='guide-item';d.innerHTML=`<summary>${n}</summary><div class="detail-grid"><div><strong>Equipment</strong>${I[id]?.equipment||''}</div><div><strong>Setup</strong>${I[id]?.setup||''}</div><div><strong>How</strong>${I[id]?.how||''}</div><div><strong>Form cues</strong>${I[id]?.cues||''}</div><div><strong>Common mistakes</strong>${I[id]?.mistakes||''}</div></div>`;h.appendChild(d)})}
async function exportData(){const blob=new Blob([JSON.stringify({version:2,exportedAt:new Date().toISOString(),workouts:await all()},null,2)],{type:'application/json'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=`strength-backup-${new Date().toISOString().slice(0,10)}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(u),500);toast('Backup exported')}
async function importData(f){
  try{if(!db)throw Error('Storage unavailable');const d=JSON.parse(await f.text());if(!Array.isArray(d.workouts)||d.workouts.some(w=>!w||!(typeof w.id==='string'||Number.isFinite(w.id))||!PEOPLE.includes(w.person)||!Array.isArray(w.sets)||!Number.isFinite(Date.parse(w.date))))throw Error('Invalid backup');
  if(!confirm('Replace local workout history with this backup? Export your current history first if needed.'))return;
  await new Promise((res,rej)=>{const t=db.transaction(STORE,'readwrite'),st=t.objectStore(STORE);st.clear();d.workouts.forEach(w=>st.put(w));t.oncomplete=res;t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)});
  toast('Backup imported');renderProgress();home();
  }catch{toast('Could not import backup.')}finally{$('#importData').value='';}
}
function wire(){$$('[data-people]').forEach(b=>b.onclick=()=>{selected=b.dataset.people==='both'?[...PEOPLE]:[b.dataset.people];home()});$$('[data-type]').forEach(b=>b.onclick=()=>{workoutType=b.dataset.type;home()});$('#progressType').onchange=renderProgress;document.addEventListener('visibilitychange',()=>{if(document.hidden&&timed?.running)pauseTimed()});$('#backHome').onclick=()=>show('homeView');$('#finishWorkout').onclick=finish;$$('.nav-btn').forEach(b=>b.onclick=()=>show(b.dataset.view));$('#progressPerson').onchange=renderProgress;$('#progressExercise').onchange=renderProgress;$('#guideSearch').oninput=e=>guide(e.target.value);$('#exportData').onclick=exportData;$('#importData').onchange=e=>e.target.files[0]&&importData(e.target.files[0]);window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;$('#installBtn').classList.remove('hidden')});$('#installBtn').onclick=async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$('#installBtn').classList.add('hidden')}}}
(async()=>{try{await openDB()}catch{toast('Local storage unavailable.')}home();guide();wire();if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})})()
})();
