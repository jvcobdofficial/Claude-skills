"""make_voice.py <script.txt> <out.wav> [preset=deep-narrator] [speed]
Kokoro TTS with saved voice presets (blends of Kokoro voices). Needs kokoro-onnx + model files
(StickStory-Pack/00-setup/setup.sh downloads them to StickStory-Pack/01-assets/tts)."""
import sys, os, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
H = os.path.dirname(os.path.abspath(__file__)); P = json.load(open(os.path.join(H, 'presets.json')))
M = os.environ.get('KOKORO_DIR', os.path.join(H, '..', 'StickStory-Pack', '01-assets', 'tts'))
src, out = sys.argv[1], sys.argv[2]; name = sys.argv[3] if len(sys.argv) > 3 else 'deep-narrator'; p = P[name]
k = Kokoro(os.path.join(M, 'kokoro-v1.0.int8.onnx'), os.path.join(M, 'voices-v1.0.bin'))
style = sum(w * k.get_voice_style(v) for v, w in p['mix'].items())
speed = float(sys.argv[4]) if len(sys.argv) > 4 else p['speed']
paras = [x.strip() for x in open(src).read().split('\n') if x.strip()]; gap = np.zeros(int(24000 * p.get('para_pause', 0.5)), np.float32); parts = []
for t in paras: a, sr = k.create(t, voice=style, speed=speed, lang=p.get('lang', 'en-us')); parts += [a, gap]
sf.write(out, np.concatenate(parts), 24000); print(name, out, round(sum(len(x) for x in parts) / 24000, 1), 's')
