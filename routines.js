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
    ['A · Foundations', [
      work('Bodyweight squat','Sit hips back toward a stable chair, stand tall. Shorten the range or use chair support.'),
      work('Wall push-up','Hands on a sturdy wall at chest height. Bend elbows, then push back; step closer to make easier.'),
      work('Hip hinge','Soft knees, hips back, flat back. Return tall; use hands on thighs for guidance.'),
      work('Standing W squeeze','Elbows bent beside ribs, gently draw shoulder blades back and down; release.'),
      work('March in place','Alternate knee lifts at a comfortable height, no jumping; steady support if needed.')
    ]],
    ['B · Stability', [
      work('Chair sit-to-stand','Use a stable chair against a wall; stand slowly and sit with control. Use hands if needed.'),
      work('Wall push-up','Step close to a sturdy wall and press with control. Keep body aligned.'),
      work('Supported side leg raise','Hold a fixed support, lift one leg slightly to the side without leaning; switch halfway.'),
      work('Self-resisted standing row','With elbow near ribs, draw one hand back while the other gives light opposing pressure. Switch halfway; keep breathing.'),
      work('Two-leg calf raise','Use a sturdy wall for support. Lift both heels on flat ground, then lower slowly.')
    ]],
    ['C · Control', [
      work('Reverse step tap','Step one foot back and return, alternating legs. Keep steps shallow; support if helpful.'),
      work('Close-hand wall push-up','Hands shoulder-width on sturdy wall, elbows near ribs. Step closer to reduce effort.'),
      work('Supported hip hinge','Hands lightly on thighs or stable support, hinge at hips and return. Keep spine neutral.'),
      work('Standing W to reach','Draw bent elbows back comfortably, then reach forward; keep ribs relaxed.'),
      work('Side steps with arm swing','Step side to side, gently swing arms. No jumping or rapid direction changes.')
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
