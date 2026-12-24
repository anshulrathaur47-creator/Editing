# Cinematic 3D Story

## Choose the deliverable

- For analysis, inspect the actual media across its duration, then revisit cuts, eyelines and sound cues. Give timestamped evidence and distinguish observation from interpretation. Avoid guessing the software, true animation cadence or character motive from an export.
- For an edit, inventory usable takes, sound and frame rates. Map the source in/out points to the action beats. Preserve the original media. Flag missing coverage and bridge gaps with motivated reactions or sound.
- For new work, define who wants what, the cost of failure and the visible choice that resolves it. Use original designs and the user's supplied assets as directed. Match their language and delivery format. Default to landscape for a film, portrait for a mobile reel, and minimal dialogue when unspecified.
- Check available assets, rendering and audio tools early. For a requested movie, produce and inspect the playable export when possible. If only a plan, animatic or partial render is feasible, identify the actual result and the missing capability.

## Build the cut before polishing

1. Read the direction study below for the timing map and a worked original example. Choose the beats that fit the idea. For a short reel combine the bond and disruption in the first action, keep one obstacle, one choice and one payoff. Preserve a quiet reaction even in a fast cut.
2. Set duration, frame rate and canvas from the brief or existing sequence. For a new animation use 24 or 30 fps unless a different cadence is requested. Budget the timeline with the commands below or calculate cumulative frame boundaries by hand.
3. Split beats into shots. For every shot record in/out, subject and action, start and end pose, camera, foreground and background, sound cue and state passed to the next shot. A cut should reveal information, change emotion or make motion clearer.
4. Lock a continuity sheet per actor with scale against a shared prop, silhouette, colour swatches, eyes, clothing, handedness, voice and distinguishing marks. Track location, travel direction, eyeline, held objects, damage and lighting at every cut. Reuse the same rig or reference views. Check adjacent end and start frames together.
5. Block the hardest interaction and a wide showing the route first. Test a rough cut muted. If the viewer cannot identify the goal, obstacle and outcome, fix blocking and shot order before adding detail.

## Direct motion and camera

- Animate gaze, head turn, shift of weight and action in sequence. Give companions different responses. For a landing, show approach, contact, compression and recovery with delayed hair, cloth or tail motion. Pin feet and grips during contact and check for sliding or intersections.
- For flight, bank into the turn and let the body lead the tail. Show distance closing against landmarks. Keep chase direction consistent until a neutral or continuous turning shot establishes a reversal.
- Use a wide for geography, a tracking view for effort, an insert for cause and a close reaction for cost. Hold the camera still when a subtle expression carries the decision. Move through real scene depth using parallax and occlusion. A zoom on a still cannot supply character motion.
- Set a light source per location. Preserve face readability and contact shadows. Use particles to show force or airflow. Keep effects clear of eyes, hands and the decisive contact frame.
- For portrait delivery, reblock wide action in depth and check the eyeline and target together. Avoid cropping either side of an interaction. Add captions only as requested, away from faces and action.

## Cut, mix and verify

- Layer location ambience, performance, contact sounds, movement and score. Lead a threat with sound, thin the music for the decisive detail, sync impacts to contact, then carry ambience across the cut. Give recurring characters distinct sounds. Check voices and small cues on a phone speaker or mono downmix.
- Review action at speed and frame-step contacts. Check identity drift, light continuity, stray frames, clipping, audio drift and frozen holds. Watch the first and last seconds of the encoded file and sample every transition. Verify dimensions, audio, cadence and duration against the brief. Report only checks performed.
- Deliver the requested movie, project or critique. State any material assumptions or unfinished work. Keep source media private unless the user requests sharing.

## Frame budget

If the companion files are available, run from `packages/assets/skills/cinematic-3d-story/` with Python 3. Otherwise allocate each boundary by multiplying the total frames by the cumulative weight divided by the sum of weights, rounding once per boundary. The default rows model the study. For a custom cut, supply relative weights in story order.

```sh
python3 scripts/shot_clock.py 174 --fps 60 > beats.csv
python3 scripts/shot_clock.py 30 --fps 30 --slots play=3 gust=3 chase=7 choice=4 rescue=7 reunion=6 > shots.csv
```

Use zero-based frames. The out frame belongs to the next slot. Fill the four creative columns before production. For inclusive timelines subtract one from the out frame, then add the timeline's starting offset to both boundaries. Use exact fractions such as 30000/1001 for fractional rates.

# Directing a visual rescue story

Use these observed timings as a study of a 174-second animated short. Adapt the dramatic functions to a fresh setting, cast and conflict. The source video is unnecessary.

| Time | Observation | Transfer to another film |
|---|---|---|
| 00:00–00:07 | Two children play with a hatchling while a guardian rests nearby. | Show a shared game with a prop. Repeat the gesture at the reunion to prove the bond survived. |
| 00:07–00:17 | A glowing eye opens, a shadow crosses the sand, a silhouette fills the sky, then a claw takes the hatchling. | Reveal the threat through its effect, a witness, then its full shape. Let the audience anticipate the impact. |
| 00:17–00:30 | The children react differently, the guardian rises and sand flies. | Give each actor a distinct verb. One reaches, one braces, one launches. Leave particles drifting after the subject exits. |
| 00:30–00:52 | The pursuit narrows between cliffs. A claw nearly catches a tail. A hand reaches and misses. | Alternate geography, contact detail and reaction. Keep the remaining distance visible. Lower the score on the miss. |
| 00:52–01:12 | A whiteout hides the target. The camera emerges above clouds to reveal a high nest. | Use occlusion as a transition. Hold a wide that shows both the destination and the obstacle before cutting closer. |
| 01:12–01:31 | Tears give way to resolve. The smaller rescuers slip underneath the guardian. | Turn emotion into a decision. Let body size solve a spatial problem that strength cannot. |
| 01:31–01:41 | Small hands unwind vines. A lick rewards the rescue. | Establish the restraint, show contact and release, then give the characters a private beat. |
| 01:41–01:51 | A twig snaps. A golden eye reflects the group. A shadow passes over them. | Cut from a tiny cause to a large consequence. A shift in colour alone cannot establish character identity. Preserve silhouette and markings. |
| 01:51–02:15 | The guardian shields the group. The aerial fight turns back toward the nest. | Return to those at risk during action. Re-establish the target before the final dive. |
| 02:15–02:22 | Frost slows the attacker and a grip redirects it. | Stage power, effect and physical consequence in separate readable poses. Plant an earlier hint of the ability. |
| 02:22–02:51 | A hug, a sunset flight and a return home slow the pace. | Let held contact and longer shots settle the action. Resolve the opening gesture. |
| 02:51–02:54 | The rival shelters an egg in the cold. | Offer one ambiguous image after closure if useful. Keep motive open unless the script establishes it. |

## Example of an original sequence

A brass courier and a paper moth repair a clock tower. A gust carries the moth into the gears. The courier must silence the town clock to save it. Establish the bell rope, a loose pin and the pendulum direction in the opening.

| Seconds | Camera and blocking | Sound and continuity |
|---|---|---|
| 0–2 | Locked wide. The moth clings to a tooth moving right toward the next gear. The courier enters left. | Tick on each tooth. Keep the bent antenna screen left. |
| 2–3.5 | Eye-level close shot. Eyes lead to the pin, head follows, shoulders tense. | Let a breath interrupt the ticking. |
| 3.5–5 | Track right with the courier. Brace one foot on the frame and pull the pin with both hands. | Rattle before release. Preserve the planted foot and hand contact. |
| 5–6 | Insert. The pin slips free and the gear coasts half a tooth before locking. | Metal knock at lock. Drop the music. |
| 6–8 | Return to the same wide. The moth slips through the gap and lands on the courier's wrist. | Paper flutter replaces the tick. Keep the empty pin socket visible. |

For a vertical version, angle the gears away from camera, stack the moth above the courier, and follow the hand into the insert. Check the gap remains readable at phone size.
