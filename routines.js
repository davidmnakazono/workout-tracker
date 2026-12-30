/* Equipment-light, low-impact routine plans. Durations are seconds; rests/transitions count. */
(() => {
  const interval = (title, seconds, cue, phase, move = true) => ({title, seconds, cue, phase, move});
  const easyMarch = interval('Easy march', 60, 'March slowly in place, with light arm swings. Use a wall for balance if helpful.', 'Warm-up');
  const warm = [
    easyMarch,
    interval('Shoulder circles',60,'Keep the range easy. Circle shoulders backward and forward; breathe normally.','Warm-up'),
    interval('Side steps',60,'Take short steps side to side, soft knees, no jumping.','Warm-up'),
    interval('Gentle hip hinges',60,'Hips move back, back stays neutral, hands on thighs if helpful.','Warm-up'),
    interval('Ankle and calf mobility',60,'Alternate heel and toe lifts with both feet on level ground.','Warm-up')
  ];
  const cool = [
    interval('Slow march',60,'Ease your pace and keep breathing normally.','Cool-down'),
    interval('Calf stretch',60,'Hands on wall, step one foot back, heel on floor; switch halfway.','Cool-down'),
    interval('Front thigh stretch',60,'Hold a stable support and use a short split stance, gently tuck your pelvis; switch halfway.','Cool-down'),
    interval('Chest and upper back',60,'Open arms gently, then reach forward; avoid forcing your shoulders.','Cool-down'),
    interval('Relax and breathe',60,'Stand or sit comfortably; relax shoulders and breathe naturally.','Cool-down',false)
  ];
  const work = (title, cue) => ({title,cue});
  const cal = [
    ['A · Balanced strength', [
      work('Squat','Easy: chair sit-to-stand using hands if needed. Progress: free squat with a 3-second lower, pause, stand tall. Keep knees tracking toes.'),
      work('Push-up','Easy: hands on a sturdy wall. Progress: incline push-up on a fixed countertop, then floor push-up at home if appropriate. Control the descent.'),
      work('Hip hinge / bridge','Easy: standing hip hinge, hands on thighs. Progress: pause at the hinge, or floor glute bridge at home if appropriate. Keep the spine comfortable.'),
      work('Self-resisted row','Draw one elbow back toward ribs while the opposite hand applies gentle opposing pressure at the wrist. Switch halfway; breathe. Progress: more controlled resistance. Optional: anchor-free band pull-apart using an intact band well below the face.'),
      work('Core brace / plank','Easy: standing brace and slow march, breathing normally. Progress: fixed-counter incline plank, or floor plank at home if appropriate. Short rests are fine; stop if form deteriorates.')
    ]],
    ['B · Unilateral & posterior strength', [
      work('Split squat','Easy: supported shallow split squat. Progress: deeper comfortable split squat with a 3-second lower; switch sides halfway. Keep both feet grounded, use a steady wall for balance.'),
      work('Single-leg hip hinge','Easy: staggered-stance hinge with rear toes lightly down. Progress: supported single-leg hinge, reach hips back; switch halfway. Avoid twisting or unsteady balance.'),
      work('Close-grip push-up','Easy: wall push-up, elbows close to ribs. Progress: fixed-counter incline or floor push-up at home if appropriate. Keep wrists comfortable and shoulders relaxed.'),
      work('Standing W / resisted pull','Easy: controlled W squeeze with shoulder blades down. Progress: self-resisted row (opposite hand gives light opposing pressure) or intact anchor-free band pull-apart. Switch row sides halfway; breathe.'),
      work('Bird dog / standing brace','Easy: standing opposite arm reach and leg extension with wall support as needed. Progress: controlled hands-and-knees bird dog on the home floor, if appropriate. Alternate sides; keep trunk steady.')
    ]],
    ['C · Full-body conditioning', [
      work('Low-impact jack','Easy: alternate side steps with comfortable arm reaches. Progress: brisk step jack with larger range, no jumping. Stay conversational and control landings.'),
      work('Reverse lunge and hinge','Easy: reverse step taps and gentle hip hinges. Progress: controlled alternating reverse lunges, then a hip hinge between sides. Use wall support if needed.'),
      work('Push-up ladder','Easy: wall push-up. Progress: fixed-counter incline or controlled floor push-up at home, if appropriate. Choose a level you can repeat with good form; slow down before fatigue.'),
      work('Self-resisted row + lateral step','Pull one elbow toward ribs with light opposite-hand resistance. Switch halfway. Progress: add a controlled lateral step between pulls, or use an intact anchor-free band pull-apart.'),
      work('Standing cross-body knee drive','Easy: slow alternating knee lifts toward opposite hand. Progress: brisk but controlled drives with an active abdominal brace; no jumping. Keep breathing, use support as needed.')
    ]]
  ].map(([name,moves],i)=>({
    id:String(i+1), name, minutes:30, type:'calisthenics',
    description:'5 min warm-up · 4 × 5 min circuits · 5 min cool-down',
    blocks:[...warm,...Array.from({length:4},(_,round)=>moves.flatMap(({title,cue})=>[
      interval(title,45,cue,`Circuit ${round+1} of 4`),
      interval('Rest / transition',15,'Breathe, sip water if needed, prepare for the next move.',`Circuit ${round+1} of 4`,false)
    ])).flat(),...cool]
  }));
  const stretchMoves = {
    neck:['Neck side tilt','Tip ear gently toward shoulder without pulling with hands. Switch sides halfway.'],
    chest:['Chest opener','Hands at sides, gently open arms and lift chest; avoid arching your back.'],
    upper:['Upper-back reach','Reach both hands ahead, soften knees and feel gentle shoulder blade stretch.'],
    shoulder:['Cross-body shoulder','Bring an arm across chest and support gently; switch halfway.'],
    triceps:['Triceps stretch','Bring one arm overhead only if comfortable; support lightly, switch halfway. Alternative: arms by sides.'],
    side:['Standing side reach','Reach one arm up and gently tilt to the opposite side; switch halfway, do not force.'],
    hips:['Hip flexor stretch','Short split stance, gently tuck pelvis and shift forward; support if needed, switch halfway.'],
    quad:['Front thigh stretch','Hold a stable support, use a short split stance with a gentle rear-knee bend, switch halfway.'],
    ham:['Hamstring stretch','Place one heel slightly forward, bend supporting knee and hinge gently; switch halfway.'],
    calf:['Calf stretch','Hands on sturdy wall, step one foot back and lower heel comfortably; switch halfway.'],
    inner:['Inner thigh stretch','Take comfortable wide stance, bend one knee a little while shifting weight; switch halfway.'],
    ankle:['Ankle mobility','Slowly lift heels, then toes, both feet on level floor; hold support if needed.'],
    wrist:['Forearm stretch','With elbow softly bent, gently extend one wrist, then relax. Switch sides halfway.'],
    glute:['Standing hip stretch','Hold a sturdy support, gently shift hips back. Keep feet both planted and knees soft.'],
    twist:['Gentle torso turn','Turn gently through the upper back within a comfortable range, alternating slowly.']
  };
  const stretch = [
    ['A · Reset',['neck','chest','upper','shoulder','side','hips','quad','ham','calf','inner','wrist']],
    ['B · Mobility',['neck','upper','chest','triceps','twist','hips','glute','ham','calf','ankle','wrist']],
    ['C · Recovery',['neck','shoulder','chest','upper','side','hips','quad','inner','ham','calf','ankle']]
  ].map(([name,keys],i)=>({
    id:String(i+1),name,minutes:15,type:'stretching',
    description:'2 min gentle warm-up · 11 min full-body stretches · 2 min cool-down',
    blocks:[
      interval('Easy walk or march',60,'Move gently, with optional light arm swing.','Warm-up'),
      interval('Gentle joint mobility',60,'Circle shoulders, softly bend knees and shift weight.','Warm-up'),
      ...keys.map(k=>interval(stretchMoves[k][0],60,stretchMoves[k][1],'Stretch')),
      interval('Slow steps',60,'Ease out of the stretches; move at your natural pace.','Cool-down'),
      interval('Relax and breathe',60,'Stand or sit comfortably; release tension and breathe naturally.','Cool-down',false)
    ]
  }));
  window.ROUTINES = {calisthenics:cal,stretching:stretch};
})();
