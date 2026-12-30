# David + Michelle Strength — Shared-Workout Version

This version is designed for **one phone tracking David and Michelle simultaneously**.

## What's new
- No person selection before a workout.
- Every exercise shows David and Michelle together.
- Each set has separate Weight / Reps (or seconds) / RIR / Complete controls for each person.
- Previous performance and progression recommendation are shown separately for David and Michelle.
- Finishing the shared workout saves two individual histories behind the scenes, so Progress still works per person.
- Existing V1 workout history remains compatible because the same IndexedDB database is used.

## Update the already-published GitHub Pages app
1. Open your existing GitHub `strength-tracker` repository.
2. Replace/upload **all files in this folder** at the repository root.
3. Commit the changes to `main`.
4. GitHub Pages should redeploy automatically within a minute or two.
5. On the iPhone, open the app. If you still see the old version, close it completely and reopen it. If needed, open the GitHub Pages URL in Safari once and refresh.

## Data
Workout data stays on the iPhone. This is intentional for the current one-phone workflow.

Use **More → Export backup** periodically.

## October 2026 exercise update
- Face Pull → Standing High-Cable Rear-Delt Row (straight bar; no reverse pec deck or rope needed).
- Plank → Standing Cable Crunch (fixed high pulley and straight bar).
- Cable Crunch or Dead Bug → Standing Cable Crunch with straight bar only.
- Floor Push-Ups → Incline Push-Ups on a sturdy elevated bench or fixed bar (hands only; feet remain on the floor).
- No exercises require lying, sitting, kneeling, or placing hands on the gym floor.
- IndexedDB database name remains `dm-strength-v1` so existing workout history is retained when updating the **same GitHub Pages URL** on the same device/browser. Previous logs for removed exercises remain in the database, although they will no longer appear as choices for current-exercise progress charts.
- Before replacing files, open **More → Export backup** in the old app; do not uninstall or clear website data.

## October 15 equipment refinement
- Day 2 D1 now uses the straight-bar high-cable rear-delt row, 3 × 12–15.
- No reverse pec deck or rope attachment is required. Straight-bar guidance is included for standing cable crunches; the fixed high pulley does not support the Pallof press, which is replaced with standing cable crunches.

## October 15 progressive overload update (v5)
- Day 3 C2 incline push-ups → **Straight-Bar Triceps Pressdown**, 3 × 10–15.
- Day 2 A1 unloaded single-leg RDL → **Machine Hamstring Curl**, 3 × 10–15 on convertible leg-extension/curl machine.
- Day 2 C2 calf raises → **Single-Leg Calf Raise (Slow Tempo)**, 3 × 10–15/leg; 3-second lower, 2-second bottom hold, 2-second top hold.
- Separate progression prompts remain for David and Michelle. At the top of a machine exercise rep range for every set, increase resistance in the next session; on calf raises prioritize strict tempo and then safe additional load.
- The existing `dm-strength-v1` IndexedDB store and history are untouched; previous exercise history remains saved. Export backup before installing.

## October 21 fixed-high-pulley update (v6)
- Day 1 D2 Standing Pallof Press → **Standing Cable Crunch**, 3 × 12–15, using the fixed high pulley and straight bar.
- Day 2 D2 standing cable crunch standardized to 3 × 12–15.
- Removed unavailable Pallof press setup instructions.
- Service worker cache bumped to v6 for easier updates.
- Keep the same app URL to retain existing local workout logs; export a backup before updating.

## Participant selection and three independent rotations (v9)

- Choose David, Michelle, or Both before choosing the workout type. The gym still has the original three exact full-body workouts and progression prompts. Only selected participants appear on the workout screen; only participants with completed sets have gym history saved.
- Participant selection resets after saving or abandoning a workout; explicitly reselect each session. Each person has a next-day recommendation for gym, calisthenics, and stretching, based on their latest saved completed workout in that type. Existing gym entries are recognized without migration. If next days differ, choose the agreed day explicitly.
- Calisthenics A/B/C: 30 planned minutes (5-minute warm-up, four rounds of five 45-second work / 15-second transition blocks, 5-minute cool-down).
- Stretching A/B/C: 15 planned minutes (2-minute easy warm-up, 11 one-minute full-body mobility/stretch blocks, 2-minute cool-down). Switch sides at halfway where indicated. Calisthenics themes are balanced strength, unilateral/posterior strength and full-body conditioning, with beginner and more challenging bodyweight progressions. All new routines are equipment-light, with low-impact movement and stable support options. Home floor exercises are optional only; the gym data and no-floor approach are unchanged. Work at a comfortable pace, stop if concerning symptoms occur, and seek clinician advice for medical questions.
- Timed workouts allow pause/resume, restart current step or entire routine, skip, and review before saving. Active timers pause if the app is backgrounded. Only completed timed blocks count; partial routines do not advance the next-routine recommendation. On review, select exactly who participated—this is not automatic proof each participant completed every move.
- IndexedDB database and store remain `dm-strength-v1` / `workouts`, version 1. Backup JSON remains version 2; old gym records remain compatible. The import still replaces local history, but requires explicit confirmation and uses one transaction so an invalid backup cannot partially replace saved history.
- General warm-up, cool-down, and intensity safety guidance: [American Heart Association](https://www.heart.org/en/healthy-living/exercise-and-physical-activity/fitness-basics/warm-up-cool-down). Do not treat routines as a personalized medical or rehabilitation prescription.
- Export a backup on your device before updating. Maintain the same GitHub Pages URL to retain history. The service worker cache is v9 and includes the new routines.js.

## Follow-along interval and flexibility revision (v10)

- Calisthenics A/B/C are original **no-repeat**, no-equipment 30-minute sessions: 5 minutes of gradual dynamic warm-up, 20 different 40-second movement intervals with 20-second recovery/transition each, and 5 minutes of cool-down. A is foundations, B emphasizes legs/balance and upper back, and C blends strength and conditioning. Each contains upper/lower-body movement, core and controlled conditioning. The timer shows the movement, form cue, next interval, and rest. Use low-impact variations, stable support, and optional floor progressions.
- Stretching A/B/C are original 15-minute flows: everyday flexibility, controlled active full-body mobility, and gentle recovery. Two warm-up, eleven mobility/stretch, and two cool-down one-minute slots; alternate sides halfway for unilateral holds. Move through comfortable ranges without forcing, and warm up longer when cold. Home floor moves always have a standing/support option.
- Design references: [Rowan Row 30-minute full-body follow-along](https://www.youtube.com/watch?v=UIPvIYsjfpo) (40s work / 20s rest and no repeated movements); [Rowan Row hybrid training](https://www.youtube.com/watch?v=Rr4fCfV-c5M); [Tom Merrick beginner flexibility follow-along](https://www.youtube.com/watch?v=L_xrDAtykMI) and [full-body mobility](https://www.youtube.com/watch?v=R3WDe7byUXo). Original routines, not video reproductions or endorsements. For higher intensity, warm up and cool down longer if needed; use a conversational pace and take added rests. [American Heart Association guidance](https://www.heart.org/en/healthy-living/exercise-and-physical-activity/fitness-basics/warm-up-cool-down).
- Same app URL, participant selection, three gym workouts, exercise guidance, timer controls, independent rotations, IndexedDB store, and backup compatibility. Only timed routine data and service-worker version changed. Export a backup before updating.
