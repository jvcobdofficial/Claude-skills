# EP01: "The Biggest Heist": Script, Storyboard and Continuity Sheet

**Source:** Crayon Capital, *"The Biggest Hack in History Just Happened"* (14:50). I transcribed it and cut it down to a 58-second Short.
- The sponsor segment is removed.
- No brand logos appear anywhere on screen.

**Format:**
- 1080×1920, 30 fps, 58.9 s.
- Voice: Kokoro, preset `deep-narrator`.
- 2.5D stage built in Three.js (`index.html`).

**Character:** every frame is drawn live from `characters/helion/helion_lib.js` (the identity lock). He is 1.30 m tall in world scale.

## Shots
| Shot | Time | Location | VO line | HELION: expression, pose, motion | World position / scale | Camera | Light | ← Prev / Next → |
|---|---|---|---|---|---|---|---|---|
| S01 | 0–5.7 | CITY-001 night | "October 29th… vanished in twenty minutes." | not in shot | n/a | Wide establishing shot, slow push in | Moonlight and lamps | n/a → he is introduced in his study |
| S02 | 5.7–10.3 | HOUSE-001 study | "Biggest robbery in history…" | Suspicious; thinking (hand to chin); breathes, blinks | Right of the fireplace, 3.4 m from camera; full body, about 30% of frame height | Medium-wide at eye level, push in | Warm firelight, orange rim from the fire on the left | n/a → he arrives at the exchange |
| S03 | 10.3–19.9 | NEW: Exchange Vault Hall | "Cold vault… hot till." | Neutral; walk cycle toward camera, eases into idle at 62% of the shot | z 6.2 → 4.6 m, moving slightly to centre; full body | Wide at eye level, slow push | Gold glow from the vault, chandelier | from the study → the machine room |
| S04 | 19.9–25.9 | NEW: Signing-Engine Room (calm) | "One machine… stamps it approved." | Suspicious, eyes toward the machine; idle with breathing | Left third, 4.2 m; full body | Medium, push toward the machine; the stamp arm moves every 1.25 s | Green status lamp, overhead lamp | → cut away to the far location |
| S05 | 25.9–36.8 | NEW: Hacker Den (far away) | "Lazarus group… one click." | not in shot (two hooded figures seen from behind, no faces) | n/a | Push in, then slide left to the JOB OFFER screen at 30.5 s | Cold blue with monitor glow | → back to the machine, which is now compromised |
| S06 | 36.8–49.2 | Signing-Engine Room (alarm) | "Laptop… machine trusted them… 4:23 PM… gone in seconds." | Worried idle, then startled at 42.7 s with a 0.35 s pose blend | Left third, 4.0 m, same side as in S04 (continuity) | Medium push; stamp arm stamping fast | Red alarm pulse, coins on the floor | ← matches S04 → the chase outside |
| S07 | 49.2–53.8 | STREET-001 | "Freezes caught three billion… waiting." | Determined; walk toward camera | Centre of the street, 6.0 → 4.5 m; full body, about ⅓ the height of the street lamps | Full shot at eye level, gentle push | Golden dusk | → home again |
| S08 | 53.8–58.9 | HOUSE-001 study | "Amateurs attack machines. Professionals target people." | Determined; idle, then points at 55.8 s | 3.2 m; medium shot, frame cuts at the knees | Medium close-up, slight high angle, slow push | Firelight rim, same as S02 | Bookends S02 |

## QA gate
| Check | Result |
|---|---|
| **Identity** | Pass. A single rig, kit colours, goggles, hair and coat unchanged. |
| **Proportions** | Pass. Uniform scale only, never a separate head scale. |
| **Scale** | Pass. 1.30 m computed from each set's painted eye height (1.45 m for rooms, 1.6 m for the street). |
| **Grounding** | Pass. Feet placed on the set's ground plane, with a contact shadow. |
| **Lighting** | Pass. Body tint and rim colour set per set: fire orange, vault gold, alarm red. |
| **Animation** | Pass. Walk cycle, blinks about every 3.2 s, breathing, idle head drift, blended pose changes (startle, point). |
| **Spatial continuity** | Pass. HELION stays on the left of the machine in both S04 and S06, and S02 and S08 share the same study set-up. |

## Known limits
- HELION is a flat character card. The rig has front-facing views only, so there are no profile or over-the-shoulder shots, and camera arcs are kept small.
- The walk cycle is a two-key interpolation. That gives correct anatomy, but feet may slide slightly against the floor.
