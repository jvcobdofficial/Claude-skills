---
name: librosa-audio
description: Analyse music and voice audio with librosa (github.com/librosa/librosa) for video work - tempo and beat grid, onsets, loudness/energy curves, silence and pause detection, spectral features, pitch. Use when cutting video to the beat, syncing animation or captions to audio, finding drops or quiet gaps in a track, or measuring a voiceover.
---

# librosa audio analysis

Install (per session): `pip install librosa soundfile`

## Recipes
```python
import librosa, numpy as np
y, sr = librosa.load("track.wav", sr=None, mono=True)

tempo, beats = librosa.beat.beat_track(y=y, sr=sr, units="time")          # beat grid (s)
onsets = librosa.onset.onset_detect(y=y, sr=sr, units="time", backtrack=True)  # hits / word starts
rms = librosa.feature.rms(y=y)[0]; t = librosa.times_like(rms, sr=sr)       # energy curve -> drive motion
quiet = librosa.effects.split(y, top_db=35)                                  # non-silent spans (samples) -> pauses between lines
f0, voiced, _ = librosa.pyin(y, fmin=60, fmax=400, sr=sr)                   # voice pitch
```

## Using it for animation
- Snap cuts to the nearest `beats` time; put text pops on `onsets`.
- Normalise `rms` to 0..1 and use it as a pure function of t (glow, camera shake, scale), so renders stay deterministic.
- Export the timings to JSON next to the scene (`{"beats":[...],"onsets":[...]}`) and read them from the render page.
- For a voiceover, `effects.split` gives the start and end of each line, which you can use to time captions.
