"""Female narration: neural TTS (edge-tts, en-US-AvaMultilingualNeural) placed on the picture's cues,
then mixed with the score with the music ducked under the voice."""
import asyncio, os, subprocess, sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import fftconvolve
import edge_tts

SR = 44100
VOICE = 'en-US-AvaMultilingualNeural'
RATE = '-6%'
# (start second, text, latest end second)
LINES = [
    (0.95, 'Marketing is invisible.', 3.0),
    (3.25, 'Until you watch it move.', 5.0),
    (6.25, 'So we made it move.', 9.2),
    (10.65, 'Every idea, in motion.', 14.6),
    (15.55, '81 lessons.', 19.3),
    (20.15, 'Eight courses.', 22.8),
    (23.0, 'From pricing to production.', 25.0),
    (25.75, 'Pick an answer.', 27.5),
    (28.6, 'Watch what it does.', 32.3),
    (33.0, 'English.', 35.1),
    (35.25, 'Français.', 37.4),
    (37.65, 'العربية.', 39.8),
    (40.2, 'One course. Three languages.', 42.4),
    (43.1, 'Marketing. Selling. Persuasion. Video.', 49.0),
    (51.15, 'Bloko.', 52.3),
    (52.5, 'Learn marketing by watching it move.', 56.0),
]
os.makedirs('voice', exist_ok=True)


async def synth(i, text):
    path = f'voice/v{i:02d}.mp3'
    if os.path.exists(path):
        return path
    voice = VOICE
    if text.startswith('Fran'):
        voice = 'fr-FR-DeniseNeural'
    elif any('؀' <= c <= 'ۿ' for c in text):
        voice = 'ar-SA-ZariyahNeural'
    last = None
    for attempt in range(6):
        try:
            await edge_tts.Communicate(text, voice, rate=RATE).save(path)
            return path
        except Exception as e:  # the service sometimes drops a request; wait and retry
            last = e
            await asyncio.sleep(1.5 + attempt)
    raise last


async def main():
    return [await synth(i, t) for i, (_, t, _) in enumerate(LINES)]


paths = asyncio.run(main())
voice = np.zeros(int(61 * SR))
for (t0, text, tmax), p in zip(LINES, paths):
    TRIM = 'highpass=f=90,silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse'
    raw = subprocess.run(
        ['ffmpeg', '-loglevel', 'error', '-i', p, '-af', TRIM, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
        capture_output=True, check=True).stdout
    x = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
    dur = len(x) / SR
    room = tmax - t0
    if dur > room:  # squeeze a little if a line runs past its slot
        k = min(1.18, dur / room)
        raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-af', f'{TRIM},atempo={k:.3f}', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
        x = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
        dur = len(x) / SR
    i = int(t0 * SR)
    voice[i:i + len(x)] += x
    print(f'{t0:6.2f}s  {dur:4.2f}s (slot {room:.2f})  {text}')

voice /= np.abs(voice).max()
# a touch of room so the voice sits in the same space as the score
rng = np.random.default_rng(3)
t = np.arange(int(0.9 * SR)) / SR
ir = rng.standard_normal(len(t)) * np.exp(-t * 7)
ir[0] = 1.0 * 25
ir /= np.abs(ir).sum() / 1.7
voice_wet = fftconvolve(voice, ir)[: len(voice)]
voice = 0.82 * voice + 0.18 * voice_wet

# duck the music under the voice (fast attack, slow release)
env = np.abs(voice)
win = int(0.05 * SR)
env = np.convolve(env, np.ones(win) / win, mode='same')
duck = np.zeros_like(env)
a, r = np.exp(-1 / (0.03 * SR)), np.exp(-1 / (0.45 * SR))
g = 0.0
step = 32
for i in range(0, len(env), step):
    target = 1.0 if env[i:i + step].max() > 0.02 else 0.0
    g = target + (g - target) * (a if target > g else r) ** step
    duck[i:i + step] = g
music_gain = 1.0 - 0.62 * duck  # about -8 dB while she speaks

sr, score = wavfile.read('score.wav')
score = score.astype(np.float64) / 32767
n = min(len(score), len(voice))
mix = score[:n] * music_gain[:n, None] + voice[:n, None] * 1.0
for (t0, text, tmax) in LINES[::4]:
    sl = slice(int(t0 * SR), int((t0 + 1.2) * SR))
    rv = np.sqrt(((voice[sl] * 1.0) ** 2).mean()); rm = np.sqrt(((score[sl].mean(1) * music_gain[sl]) ** 2).mean())
    print('voice vs music at', t0, round(20 * np.log10(rv / rm), 1), 'dB')
mix /= np.abs(mix).max() / 0.89
wavfile.write('mix.wav', SR, (mix * 32767).astype(np.int16))
print('mix.wav ok')
