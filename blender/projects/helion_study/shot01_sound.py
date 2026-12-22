"""Synthesised fire crackle and a soft bell on the idea (3.0 s). python3 shot01_sound.py out.wav"""
import sys
import wave

import numpy as np

SR, DUR, IDEA = 48000, 5.0, 3.05
rng = np.random.default_rng(4)
n = int(SR * DUR)
t = np.arange(n) / SR


def lowpass(x, hz):
    f = np.fft.rfft(x)
    fr = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(f / (1 + (fr / hz) ** 4), len(x))


rumble = lowpass(rng.normal(size=n), 260)
rumble *= .05 / rumble.std() * (1 + .3 * np.sin(2 * np.pi * .7 * t))
crackle = np.zeros(n)
for at in np.sort(rng.uniform(0, DUR - .1, 46)):
    i, m = int(at * SR), int(SR * rng.uniform(.004, .022))
    crackle[i:i + m] += rng.normal(size=m) * np.exp(-np.linspace(0, 7, m)) * rng.uniform(.05, .32)
crackle = lowpass(crackle, 5200)
bell = np.zeros(n)
for f, a, d in ((1318.5, .10, .7), (1975.5, .06, .5), (2637, .03, .35)):
    k = np.clip(t - IDEA, 0, None)
    bell += a * np.sin(2 * np.pi * f * k) * np.exp(-k / d) * (t >= IDEA) * np.clip(k / .004, 0, 1)
mix = (rumble + crackle + bell) * np.clip(t / .25, 0, 1) * np.clip((DUR - t) / .35, 0, 1)
mix = np.tanh(mix * 1.6) * .8
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
print("peak", round(float(abs(mix).max()), 2))
