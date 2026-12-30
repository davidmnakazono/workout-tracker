/* Original follow-along routines, adapted to the general approaches in the user's
   Rowan Row calisthenics and Tom Merrick / YOGABODY / Rowan Row mobility playlists.
   Work, recovery, and transition times are included in the planned duration. */
(() => {
  const interval = (title, seconds, cue, phase, move = true) => ({title, seconds, cue, phase, move});
  const warm = [
    interval('Easy march',60,'Start slowly; swing arms comfortably and gradually raise your pace.','Warm-up'),
    interval('Arm circles and reaches',60,'Small circles, larger if comfortable; reach forward and overhead without arching.','Warm-up'),
    interval('Side step and reach',60,'Alternate side steps and easy arm reaches, no jumping.','Warm-up'),
    interval('Hip hinge to stand',60,'Send hips back, knees soft; stand tall and repeat gently.','Warm-up'),
    interval('Easy squat and calf raise',60,'Alternate shallow squats and heel lifts; hold a wall if helpful.','Warm-up')
  ];
  const cool = [
    interval('Ease into a slow walk',60,'Gradually slow your steps; breathe freely.','Cool-down'),
    interval('Slow march and arm circles',60,'Keep slowing down until breathing settles. Extend the cool-down if needed.','Cool-down'),
    interval('Calf lengthening',60,'Wall-supported calf stretch, 20–30 seconds per side; ease off between sides.','Cool-down'),
    interval('Hip and chest release',60,'Gentle split-stance hip stretch, then open chest; alternate sides without forcing.','Cool-down'),
    interval('Easy breathing and posture',60,'Stand or sit comfortably and relax the shoulders.','Cool-down',false)
  ];
  const m = (title,cue) => ({title,cue});
  const phase = (name,moves) => ({name,moves});
  const calPlans = [
    ['A · Full-body foundations', [
      phase('Upper body',[
        m('Push-ups','Use wall or stable counter; harder: floor push-up. Keep trunk aligned and lower under control.'),
        m('Standing W squeeze','Elbows bent, squeeze shoulder blades gently, then reach forward. Harder: slow 2-second squeeze.'),
        m('Pike press','Hands on stable counter, hips back, bend elbows comfortably; harder: floor pike push-up.'),
        m('Self-resisted rows','Pull one elbow back against the opposite hand, 20 seconds per side; increase resistance only with control.'),
        m('Incline shoulder taps','Hands on fixed counter, alternate shoulder taps; harder: floor plank taps. Keep hips still.')
      ]),
      phase('Lower body',[
        m('Bodyweight squats','Sit hips back, knees track toes; use chair or support, or lower slowly for more challenge.'),
        m('Reverse lunges','Step back and return, alternating; easy: reverse toe taps or supported shallow lunges.'),
        m('Slow hip hinges','Neutral back, hips travel backward; harder: pause and rise slowly.'),
        m('Lateral lunges','Shift into one bent knee, alternate; smaller side step if needed, deeper only if comfortable.'),
        m('Calf raises','Both feet on level ground, lift heels, lower slowly; wall support as needed.')
      ]),
      phase('Core and control',[
        m('Standing cross-body knee lifts','Bring opposite hand toward raised knee; harder: slower controlled pause.'),
        m('Incline plank','Use fixed counter, breathe continuously; harder: floor plank with good alignment.'),
        m('Bird dog','Opposite arm and leg reach from hands-and-knees; standing wall-supported version if preferred.'),
        m('Side plank reach','Standing side brace against wall, switch halfway; harder: bent-knee side plank, if appropriate.'),
        m('Slow mountain climbers','Hands on counter, march knees toward torso; harder: controlled floor version.')
      ]),
      phase('Conditioning',[
        m('Step jacks','Alternate lateral steps with arm reaches; increase pace only while comfortable.'),
        m('Squat to reach','Rise from a shallow squat and reach upward; no jumping.'),
        m('Skater steps','Step diagonally side to side, stay low only as comfortable; use small steps for balance.'),
        m('Quick-feet march','Brisk, light steps in place, no jumping; slow down if you cannot speak comfortably.'),
        m('Standing punches','Relax shoulders and alternate light forward punches with a march; do not lock elbows.')
      ])
    ]],
    ['B · Legs, balance and upper back', [
      phase('Lower body',[
        m('Split squats — left','Left foot forward, lower a comfortable distance; use wall support, or slow the descent.'),
        m('Split squats — right','Right foot forward; same comfortable range and steady support.'),
        m('Wide-stance squat','Feet wider than hips, toes comfortably turned out; control the lower and rise.'),
        m('Staggered-stance hinge','Rear toes provide support; switch sides halfway. Harder: supported single-leg hinge.'),
        m('Standing hip extension','Extend one leg slightly behind, alternating slowly without arching; hold support.')
      ]),
      phase('Upper body',[
        m('Close-grip incline push-ups','Fixed counter or wall; elbows close, lower slowly. Floor option only if appropriate.'),
        m('Self-resisted lat pull','One hand resists the other as elbow pulls down toward ribs; switch halfway, no breath holding.'),
        m('Wall slides','Forearms glide upward within comfortable range, ribs stay down; reduce range if shoulders pinch.'),
        m('Prone W to Y reach','On a clean home mat, gently lift arms, neck neutral; alternative: standing W to Y reaches.'),
        m('Scapular push-ups','On wall or fixed counter, keep elbows straight, gently protract and retract shoulder blades.')
      ]),
      phase('Core and control',[
        m('Standing knee pause','Alternate raising knee and pausing two seconds; use wall support if necessary.'),
        m('Incline alternating leg lift','Hands on counter, lift one foot slightly back, keep hips level; floor plank optional.'),
        m('Standing side brace','Press forearm lightly into wall for 20 seconds per side; breathe normally.'),
        m('Quadruped rock-back','On mat, rock hips gently toward heels, then return; alternative: countertop hip hinge.'),
        m('Cross-body standing reach','Reach one hand toward opposite raised knee slowly, alternate without forceful twisting.')
      ]),
      phase('Conditioning',[
        m('Lateral step and squat','Step side to side and bend knees lightly; stay tall and controlled.'),
        m('Alternating reverse step and reach','Step backward with a comfortable overhead reach; smaller range if needed.'),
        m('Heel-toe fast walk','Brisk in-place walk; keep footfalls quiet, no hopping.'),
        m('Side knee drives','Raise one knee toward same-side elbow, alternate; use balance support.'),
        m('Low-impact shuffle','Short smooth side steps; increase cadence only while breathing comfortably.')
      ])
    ]],
    ['C · Hybrid strength and conditioning', [
      phase('Hybrid strength 1',[
        m('Squat with arm pull','Squat while reaching forward; rise and draw elbows toward ribs; smaller squat if needed.'),
        m('Wall or counter push-up','Press away smoothly, ribs down; harder: floor push-up.'),
        m('Alternating kickstand hinge','Rear toes down for support, alternate sides; slow lower and rise.'),
        m('Self-resisted row','Alternate 20 seconds each arm; pause at ribs with controlled resistance.'),
        m('Calf raise to overhead reach','Rise and reach gently, lower quietly; keep one hand on a wall if needed.')
      ]),
      phase('Hybrid strength 2',[
        m('Step-back lunge with reach','Alternating supported reverse lunge and light arm reach; step tap version if needed.'),
        m('Incline push-up plus reach','One push-up, stand or keep hands supported and reach one arm; alternate. Skip reach for balance.'),
        m('Sumo squat and heel lift','Wide comfortable squat, rise and lift both heels; omit heel lift if unstable.'),
        m('Standing reverse fly','Hinge slightly, elbows soft, lift arms out to sides and lower; no weights needed.'),
        m('Standing hip abduction','Lift straight leg slightly sideways, alternating; use wall support and avoid leaning.')
      ]),
      phase('Core and control',[
        m('High plank walk-in','Hands on fixed counter, step feet closer and back; moderate range, never jump.'),
        m('Standing woodchop reach','Small diagonal reach, alternate directions, no jerking or deep rotation.'),
        m('Side-to-side counter plank','Shift weight slowly between supported hands, trunk stable; floor plank optional.'),
        m('Slow standing bicycle','Alternate opposite elbow and knee in a comfortable range; stay tall, avoid pulling neck.'),
        m('Bird dog hold','Opposite reach, pause, alternate; wall-supported standing version or hands-and-knees.')
      ]),
      phase('Conditioning',[
        m('Low-impact burpee','Squat lightly, place hands on fixed counter, step back and return one foot at a time; no jump.'),
        m('March with overhead reach','Alternating knee lift and comfortable opposite-arm reach.'),
        m('Skater step with cross reach','Step sideways, reach toward opposite side gently; no hops.'),
        m('Fast alternating toe taps','Tap forward alternately, accelerate only as comfortable; keep steps quiet.'),
        m('Shadowboxing with steps','Alternate light punches and short side steps; pace to maintain conversational breathing.')
      ])
    ]]
  ];
  // Exactly 20 distinct movement slots per session: 40 seconds + 20 recovery.
  // Use a different no-repeat sequence, not four repetitions of one circuit.
  const cal = calPlans.map(([name,phases],i)=>({
    id:String(i+1),name,minutes:30,type:'calisthenics',
    description:'5 min dynamic warm-up · 20 distinct moves (40s / 20s) · 5 min cool-down',
    blocks:[...warm,...phases.flatMap(({name,moves})=>moves.flatMap(({title,cue})=>[
      interval(title,40,cue,name),
      interval('Rest / transition',20,'Recover, breathe, prepare for the next move. Extend the break if needed.',name,false)
    ])),...cool]
  }));
  // One-minute slots are flexible: alternate sides at 30 seconds.
  // Flow A blends holds and movements; B is active mobility; C is gentle recovery.
  const S = (title,cue,phase='Mobility / stretch')=>interval(title,60,cue,phase);
  const sw = [
    S('Easy walk and arm swings','Move slowly, start with smaller range.','Warm-up'),
    S('Joint circles and weight shifts','Gentle wrist, shoulder and ankle circles; light weight shifts.','Warm-up')
  ];
  const sc = [
    S('Slow steps and shoulder release','Ease out, gently roll shoulders and walk normally.','Cool-down'),
    interval('Relax and breathe',60,'Comfortable seated or standing posture; settle your breathing.','Cool-down',false)
  ];
  const stretchPlans = [
    ['A · Everyday flexibility', [
      S('Neck side tilt and turns','Gently turn and tilt head without pulling, 30 seconds each side.'),
      S('Shoulder extension reaches','Reach arms comfortably back or down, then release; repeat slowly.'),
      S('Supported child-pose reach','On mat, hips toward heels, hands forward; or hands on counter and hips back. Reach slightly left and right.'),
      S('Gentle chest opener','Stand with arms open, palms forward; breathe freely without arching.'),
      S('Cat-cow / standing spine flow','Slowly round and extend through comfortable range on hands-and-knees; wall or countertop option.'),
      S('Supported glute stretch','Seated figure-four if comfortable, or standing hip hinge with both feet down; switch sides halfway.'),
      S('Hip swivel / active rotation','Sit with knees bent and gently switch side to side within comfortable range, or standing hip circles with support.'),
      S('Squat to hamstring hinge','Alternate shallow supported squat and hip hinge, knees soft; avoid forcing depth.'),
      S('Hip flexor lunge','Short split stance, gently tuck pelvis; hold comfortably, switch halfway.'),
      S('Adductor rock / side shift','Hands on sturdy counter, wide stance, shift gently; switch halfway.'),
      S('Wall calf stretch','One foot behind, heel rests on floor; 30 seconds per side.')
    ]],
    ['B · Active full-body mobility', [
      S('Ankle rocks','Hold counter, alternate heel lifts and gentle knee-over-toes shifts; switch halfway.'),
      S('Supported squat flow','Slow sit-to-stand or shallow squat, reach up as you stand; stop short of discomfort.'),
      S('Hip circles','Stand with safe support and make small controlled circles, 30 seconds each direction.'),
      S('Hip hinge to reach','Slow hinge, stand and reach, maintain neutral back; avoid forcing range.'),
      S('Supported lateral lunge flow','Alternate sides from a comfortable stance; use counter support.'),
      S('Split-stance hip flexor pulses','Gentle controlled weight shifts rather than bouncing; switch halfway.'),
      S('Thoracic rotation','Standing or seated, arms crossed; rotate gently through upper back, alternate.'),
      S('Wall angels','Slide arms up and down within pain-free range; no need to touch wall with wrists.'),
      S('Countertop lat reach','Hands on counter, hips back, reach long; sway gently side to side.'),
      S('Wrist and forearm mobility','Slow wrist circles and gentle flexion/extension, no forced pressure.'),
      S('Neck and shoulder circles','Gentle neck turns and shoulder rolls, breathe normally; avoid full neck circles.')
    ]],
    ['C · Post-workout recovery', [
      S('Chest and shoulder stretch','Hands low against wall, gently rotate away; 30 seconds each side.'),
      S('Upper-back reach','Reach both arms forward, shoulder blades spread, breathe; release and repeat.'),
      S('Cross-body shoulder stretch','Bring one arm gently across chest without pulling, switch halfway.'),
      S('Side-body reach','One arm overhead only if comfortable; gently tilt, switch halfway.'),
      S('Hip flexor stretch','Split stance, small pelvic tuck with stable support; 30 seconds each side.'),
      S('Supported quad stretch','Hold wall; bend knee only comfortably, or short split-stance front thigh release; switch halfway.'),
      S('Hamstring stretch','Place one heel ahead, supporting knee soft, gently hinge; 30 seconds each side.'),
      S('Gentle glute release','Seated figure-four or supported standing hip hinge; switch halfway.'),
      S('Inner thigh shift','Wide stance, shift lightly side-to-side; no deep forced squat.'),
      S('Calf and ankle release','Wall-supported straight-knee calf stretch; switch halfway.'),
      S('Forearm release','Soft elbows, lightly extend then flex wrists, alternate hands.')
    ]]
  ];
  const stretch = stretchPlans.map(([name,moves],i)=>({
    id:String(i+1),name,minutes:15,type:'stretching',
    description:'2 min easy warm-up · 11 min guided full-body flow · 2 min cool-down',
    blocks:[...sw,...moves,...sc]
  }));
  window.ROUTINES = {calisthenics:cal,stretching:stretch};
})();
