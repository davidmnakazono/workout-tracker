/* Actual app.js logic, isolated fake DOM/storage/time. Not a real-browser E2E test. */
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const files=name=>fs.readFileSync(path.join(root,name),'utf8');
const data=JSON.parse(files('index.html').match(/window.APP_DATA=(.*?);<\/script>/s)[1]);
const map=new Map(),html=new Map();let fakeNow=Date.parse('2026-12-29T00:00:00Z'),timers=new Map(),timerId=1,checkboxes=[];
class FakeDate extends Date {constructor(...args){super(...(args.length?args:[fakeNow]));}static now(){return fakeNow;}}
const element=(s)=>{if(!html.has(s)){const obj={value:'',innerHTML:'',textContent:'',classList:{add(){},remove(){},toggle(){}},setAttribute(){},dataset:{},style:{},appendChild(){},insertAdjacentHTML(){},options:[],click(){},querySelectorAll(){return []}};html.set(s,obj)}return html.get(s)};
const document={hidden:false,querySelector:element,querySelectorAll:s=>s==='[data-saved-person]:checked'?checkboxes:[],createElement:()=>element(Symbol()),addEventListener(){}};
const db={transaction(){
  const t={};let pending=map;const next=()=>queueMicrotask(()=>{t.oncomplete?.()});
  t.objectStore=()=>({getAll(){const r={};queueMicrotask(()=>{r.result=Array.from(map.values());r.onsuccess?.()});return r},put(o){pending.set(o.id,structuredClone(o));next()},clear(){pending.clear();next()}});
  return t;
}};
const seed=[{id:'old-d',person:'David',day:'2',name:'Day 2',date:'2026-12-01T00:00:00Z',sets:[{exerciseId:'chest_press',weight:'50',reps:10,rir:2}]},{id:'old-m',person:'Michelle',day:'1',name:'Day 1',date:'2026-12-02T00:00:00Z',sets:[{exerciseId:'chest_press',weight:'20',reps:8,rir:2}]}];seed.forEach(w=>map.set(w.id,w));
const window={APP_DATA:data,scrollTo(){}};
const context={window,document,Date:FakeDate,Map,Set,Math,Number,JSON,structuredClone,Promise,console,confirm:()=>true,setInterval:fn=>{const id=timerId++;timers.set(id,fn);return id},clearInterval:id=>timers.delete(id),setTimeout:()=>0,clearTimeout(){},db,advance(ms){fakeNow+=ms;for(const fn of Array.from(timers.values()))fn();}, setChecked(p){checkboxes=p.map(person=>({dataset:{savedPerson:person}}))}};
vm.createContext(context);vm.runInContext(files('routines.js'),context);
let js=files('app.js');const boot=js.indexOf('(async()=>{try{await openDB()}');assert(boot>0);
js=js.slice(0,boot)+`
db = globalThis.db;
const realShow=show;nav=()=>{};renderBlock=()=>{};renderTimedReview=()=>{stopTimed();timed.review=true;};show=()=>{};
globalThis.api={nextFor,lastSession,all,gd,finish,finishTimed,start,shouldRest,resumeTimed,pauseTimed,advanceTimed,renderTimed,importData,stopTimed,
  select(people,type){selected=people;workoutType=type},getActive(){return active},getTimed(){return timed},
  putMany,getDraft(){return draft},finishReview(){timed.review=true;stopTimed()},selectedPeople(){return active.people},getSelected(){return selected},abandon(){realShow('moreView')}};
})();`;
vm.runInContext(js,context);
const api=context.api;
const count=(p,type)=>Array.from(map.values()).filter(w=>w.person===p&&(w.type||'gym')===type).length;
const tick=ms=>context.advance(ms);
(async()=>{
  assert.equal(api.nextFor(seed,'David','gym'),'3');assert.equal(api.nextFor(seed,'Michelle','gym'),'2');assert.equal(api.nextFor(seed,'David','stretching'),'1');
  api.select(['David'],'gym');api.start('3');assert.deepEqual(Array.from(api.selectedPeople()),['David']);
  const gym=api.getActive(),e1=gym.blocks[0].exercises[0],e2=gym.blocks[0].exercises[1];
  assert.equal((await api.lastSession('David','chest_press'))[0].weight,'50');
  Object.assign(api.gd('David',e1,1),{done:true,reps:6,weight:'55',rir:0});assert.equal(api.shouldRest(gym.blocks[0],0,1),false);
  Object.assign(api.gd('David',e2,1),{done:true,reps:7,weight:'20',rir:2});assert.equal(api.shouldRest(gym.blocks[0],1,1),true);
  await api.finish();assert.equal(api.getSelected().length,0);assert.equal(count('David','gym'),2);assert.equal(count('Michelle','gym'),1);assert.equal((await api.lastSession('David','chest_press'))[0].rir,0);
  assert.equal(api.nextFor(await api.all(),'David','gym'),'1');assert.equal(api.nextFor(await api.all(),'Michelle','gym'),'2');
  tick(1);api.select(['Michelle'],'gym');api.start('2');assert.deepEqual(Array.from(api.selectedPeople()),['Michelle']);await api.finish();assert.equal(count('Michelle','gym'),1); // no fake log
  Object.assign(api.gd('Michelle',api.getActive().blocks[0].exercises[0],1),{done:true,reps:12,weight:'25',rir:2});await api.finish();assert.equal(count('Michelle','gym'),2);
  tick(1);api.select(['David','Michelle'],'gym');api.start('1');const b=api.getActive().blocks[0];
  Object.assign(api.gd('David',b.exercises[0],1),{done:true,reps:10,weight:'50',rir:1});Object.assign(api.gd('David',b.exercises[1],1),{done:true,reps:10,weight:'40',rir:2});assert.equal(api.shouldRest(b,1,1),false);
  Object.assign(api.gd('Michelle',b.exercises[0],1),{done:true,reps:8,weight:'20',rir:2});Object.assign(api.gd('Michelle',b.exercises[1],1),{done:true,reps:8,weight:'20',rir:2});assert.equal(api.shouldRest(b,1,1),true);
  await api.finish();assert.equal(count('David','gym'),3);assert.equal(count('Michelle','gym'),3);
  for(const [t,r] of Object.entries(context.window.ROUTINES)){assert.equal(r.length,3);for(const workout of r){assert.equal(workout.blocks.reduce((s,b)=>s+b.seconds,0),t==='calisthenics'?1800:900);}}
  // pause/start, restart current step via real UI callback, skip, partial saved only selected confirmed person
  tick(1);api.select(['David'],'calisthenics');api.start('1');assert.equal(api.getTimed().remaining,60000);api.resumeTimed();tick(10000);api.pauseTimed();assert.equal(api.getTimed().remaining,50000);tick(10000);assert.equal(api.getTimed().remaining,50000);
  element('#timedRestart').onclick();assert.equal(api.getTimed().remaining,60000);api.advanceTimed(false);assert.equal(api.getTimed().skipped.size,1);api.resumeTimed();tick(60000);assert.equal(api.getTimed().completed.size,1);api.finishReview();context.setChecked(['David']);await api.finishTimed();
  let all=await api.all();const partial=all.find(w=>w.type==='calisthenics');assert.equal(partial.completed,false);assert.equal(partial.completedSeconds,60);assert.equal(count('Michelle','calisthenics'),0);assert.equal(api.nextFor(all,'David','calisthenics'),'1');assert.equal(api.nextFor(all,'David','gym'),'2');
  // complete 15 min by clock; both selected but only David explicitly confirms
  tick(1);api.select(['David','Michelle'],'stretching');api.start('1');api.resumeTimed();for(let i=0;i<15;i++)tick(60000);assert.equal(api.getTimed().completed.size,15);assert.equal(api.getTimed().review,true);context.setChecked(['David']);await api.finishTimed();assert.equal(api.getSelected().length,0);
  all=await api.all();const complete=all.find(w=>w.type==='stretching');assert.equal(complete.completed,true);assert.equal(complete.completedSeconds,900);assert.equal(count('Michelle','stretching'),0);assert.equal(api.nextFor(all,'David','stretching'),'2');assert.equal(api.nextFor(all,'Michelle','stretching'),'1');assert.equal(api.nextFor(all,'David','gym'),'2');assert.equal(api.nextFor(all,'Michelle','gym'),'2');
  api.select(['Michelle'],'gym');api.start('2');api.abandon();assert.equal(api.getActive(),null);assert.equal(api.getSelected().length,0);
  // backup JSON compatibility and invalid import preserving existing records
  const backup=JSON.stringify({version:2,workouts:all});await api.importData({text:async()=>backup});assert.equal((await api.all()).length,8);
  await api.importData({text:async()=>'{"workouts":[{}]}'});assert.equal((await api.all()).length,8);
  assert.ok(map.has('old-d')&&map.has('old-m'));

  // Follow-along v10: test no-repeat 40s/20s structure, then run all six through real timer logic.
  for(const routine of context.window.ROUTINES.calisthenics){const work=routine.blocks.filter(b=>b.seconds===40 && b.move);assert.equal(work.length,20);assert.equal(new Set(work.map(b=>b.title)).size,20);assert.equal(routine.blocks.length,50);for(let j=5;j<45;j+=2){assert.equal(routine.blocks[j].seconds,40);assert.equal(routine.blocks[j+1].seconds,20);assert.equal(routine.blocks[j+1].move,false);assert.equal(routine.blocks[j].phase,routine.blocks[j+1].phase);}}
  for(const routine of context.window.ROUTINES.stretching){assert.equal(routine.blocks.length,15);assert.equal(routine.blocks.filter(b=>b.phase==='Mobility / stretch').length,11);assert.ok(routine.blocks.every(b=>b.seconds===60));}
  for(const [type,routines] of Object.entries(context.window.ROUTINES)) for(const routine of routines){tick(1);api.select(['David'],type);api.start(routine.id);api.resumeTimed();for(const block of routine.blocks)tick(block.seconds*1000);assert.equal(api.getTimed().completed.size,routine.blocks.length);assert.equal(api.getTimed().review,true);context.setChecked(['David']);await api.finishTimed();const saved=(await api.all()).filter(w=>w.type===type&&w.person==='David').at(-1);assert.equal(saved.completed,true);assert.equal(saved.completedSeconds,routine.minutes*60);assert.equal(count('Michelle',type),0);assert.equal(api.nextFor(await api.all(),'David',type),String(Number(routine.id)%3+1));}
  assert.equal((await api.all()).length,14);assert.ok(map.has('old-d')&&map.has('old-m'));
  console.log('PASS: all six exact-duration full follow-along timer sessions; 20 distinct 40s/20s pairs per calisthenics workout; independent rotations and preserved history.');
  console.log('PASS: actual JS business logic in harness: seeded prior history, solo/both logs, no empty log, rest waits for active participants, old gym progression, zero RIR, all six exact durations, timed pause/resume/restart/skip, partial vs complete, independent rotations, explicit selected-person save, import round-trip & invalid-file preservation.');
})().catch(e=>{console.error(e);process.exitCode=1});
