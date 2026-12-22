# HELION: Character Consistency & Cinematic Production System

The approved references are the only authority on what HELION looks like:
- `helion_turnaround_v11.png`: the four-view sheet
- `kit/expressions/*.png`
- `kit/poses/*.png`
- `helion_lib.js`: the vector rig the kit was rendered from (`poseFigure`, `EX`, `POSES`)
- `3d/helion_3d.blend`: the rigged 3D model, approved by the owner on 2026-12-22 (check sheet: `3d/renders/turnaround_3d.png`)

Rule: **every frame of HELION is rendered from one of the two masters.** No hand-redrawn or AI-generated versions.
- 2D shots: `helion_lib.js`
- 3D (Blender) shots: `3d/helion_3d.blend`, posed with its rig. Never edit its mesh, materials or proportions per shot.
- Use one master for a whole video. Do not mix 2D and 3D HELION in the same video.

Because every frame comes from a fixed master, identity drift cannot happen: his head, hair, goggles, clothes and proportions are fixed. Only these parameters change per shot:
- pose
- expression (`EX`)
- facing (front, ¾ or profile, from the turnaround views)
- scale

## 1. Identity lock (never changes)
- **Head and face:** large rounded head with the same facial proportions, small nose and small mouth.
- **Hair:** golden-blond, messy and layered, with the same silhouette and fringe.
- **Goggles:** round black goggles with dark circular lenses.
- **Outfit:**
  - brown vintage trench coat
  - tan ribbed sweater
  - black ribbon tie
  - dark trousers
  - the approved shoes
- **Colours:** the `C` palette in `helion_lib.js` is the master; the skin tone comes from there too.
- **Proportions:** head-to-body ratio, shoulder width, and arm and leg length are taken from the rig. Only uniform scale is allowed. Never stretch the figure or scale the head on its own.

## 2. Scale against the world (Lanternfall, in metres)
HELION's height = 1.30 m (stylised large-head child-detective proportion).

| Object | Height | HELION reaches |
|---|---|---|
| Door | 2.10 m | ~62% of the door |
| Street lamp | 3.6 m | ~36% |
| Window sill | 0.9 m | about his chest |
| Desk | 0.76 m | just above his waist |
| Chair seat | 0.45 m | — |

Shot sizes:
- **Wide:** HELION is 15–30% of the frame height, with the full body visible.
- **Medium:** from the waist up.
- **Close-up:** head and shoulders.

## 3. Physical presence checklist (every shot)
- Perspective: his eye line sits on the scene's horizon, according to the camera height.
- Light direction and colour temperature match the key light of the scene.
- Contact shadow and ambient occlusion where his feet meet the ground.
- His outline weight matches the environment's ink.
- The same grain and paper texture runs over both the character and the background.
- Atmospheric depth: haze matches his distance from the camera.
- Foreground objects can overlap him (layered, not pasted on top).
- When sitting or touching something, he makes real contact: hip on the seat, hand on the object.

## 4. Animation (rig-driven, story-motivated)
- Blink every 2–5 s.
- Breathing.
- Weight shifts.
- Head turns: front → ¾ → profile.
- Walk cycle: 8 keys from `POSES.walk`, with feet locked to the ground.
- Gestures: point, think.
- Reactions: startled.
- Every movement must have a reason in the story.
- Hands and limbs stay inside the rig's limits, so they cannot deform.

## 5. Workflow for every video
1. **Script:** list the scenes.
2. **Storyboard:** shot type, angle, distance, movement, screen position, scale, facing, landmarks, light.
3. **Continuity sheet:** one row per shot (template below).
4. **Environment:** approved Lanternfall assets.
5. **Scene build:** rig plus environment, inside the 2.5D Three.js stage.
6. **QA:** check every shot against the turnaround and against the previous shot.
7. **Animation**.
8. **Final review:** identity drift, proportions, lighting, motion, continuity.

## 6. Continuity sheet template
| Scene | Location | Ref | Outfit | Expression | Pose | Position (screen / world) | Scale | Camera | Light | Interaction | ← Prev | Next → |
|---|---|---|---|---|---|---|---|---|---|---|---|---|

## 7. QA gate (each item must pass before a shot is accepted)
- [ ] Identity
- [ ] Proportions
- [ ] Scale
- [ ] Clothing
- [ ] Belongs in the environment
- [ ] Lighting
- [ ] Perspective
- [ ] Animation

## 8. Audit: the current test short (`world/v2/helion_3d.html`)

| Shot | Identity | Proportion | Scale | Light | Perspective | Animation | Verdict |
|---|---|---|---|---|---|---|---|
| S1 city | n/a | n/a | n/a | ok | ok | camera only | ok as establishing shot |
| S2 street | ok (kit PNG) | ok | ~1.4 m, plausible next to the 3.6 m lamps | **fail**: lit flat, not lit by the warm street light | ok, feet grounded | **fail**: still image with a bob, no walk cycle, no blink | **revise** |
| S3 study | ok (kit PNG) | ok | ok next to the mantel | **fail**: no firelight rim on him | ok | **fail**: breathing only, no blink or head turn | **revise** |

Fix: replace the static PNG billboards with the live `helion_lib.js` rig. Render each frame onto a canvas texture so walk, blink and head turns can be animated, and light that texture with the key light and rim colour of each scene.

## 9. Open decision
There are two style directions:
- `helion_turnaround_v11`: soft, glossy, painterly.
- `world/v3` kit: bold flat ink.

This brief asks for the vintage painterly graphic-novel look. So the environments follow the **v2 painterly** Lanternfall, and the v3 bold kit is on hold unless it is re-approved.
