---
name: cinematic-3d-story
description: Direct, edit or critique cinematic 3D animated stories with expressive characters, minimal dialogue, moving cameras and layered sound. Use for fantasy rescue shorts, creature chases, emotional animation, or requests like "is reel jaisi 3D kahani banao" and "proper movement aur expressions chahiye".
---

# Cinematic 3D Story

## Choose the deliverable

- For analysis, inspect the actual media across its duration, then revisit cuts, eyelines and sound cues. Give timestamped evidence and distinguish observation from interpretation. Avoid guessing the software, true animation cadence or character motive from an export.
- For an edit, inventory usable takes, sound and frame rates. Map the source in/out points to the action beats. Preserve the original media. Flag missing coverage and bridge gaps with motivated reactions or sound.
- For new work, define who wants what, the cost of failure and the visible choice that resolves it. Use original designs and the user's supplied assets as directed. Match their language and delivery format. Default to landscape for a film, portrait for a mobile reel, and minimal dialogue when unspecified.
- Check available assets, rendering and audio tools early. For a requested movie, produce and inspect the playable export when possible. If only a plan, animatic or partial render is feasible, identify the actual result and the missing capability.

## Build the cut before polishing

1. Read [Direction study](references/direction.md) for the timing map and a worked original example. Choose the beats that fit the idea. For a short reel combine the bond and disruption in the first action, keep one obstacle, one choice and one payoff. Preserve a quiet reaction even in a fast cut.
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

Run from the skill folder with Python 3. The default rows model the study. For a custom cut, supply relative weights in story order.

```sh
python3 scripts/shot_clock.py 174 --fps 60 > beats.csv
python3 scripts/shot_clock.py 30 --fps 30 --slots play=3 gust=3 chase=7 choice=4 rescue=7 reunion=6 > shots.csv
```

Use zero-based frames. The out frame belongs to the next slot. Fill the four creative columns before production. For inclusive timelines subtract one from the out frame, then add the timeline's starting offset to both boundaries. Use exact fractions such as 30000/1001 for fractional rates.
