# Voiceover + dark electronic score + effects, all timed from beats.json.  usage: ./py audio/audio.py build/audio.wav
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from audiolib import *
from scipy.io import wavfile as wf
B = beats(); q = B['cues']; D = B['duration']; mx = Mix(D)
_, v = wf.read('audio/vo.wav'); vo = v.astype(float) / 32768; vo = vo / np.abs(vo).max()

# ---- score: 120 bpm, F minor; drums drop out for the warning, return for the CTA ----
b = 0.5; bar = 2.0; roots = [(53, 'madd9'), (49, 'M7'), (56, 'add9'), (51, 'add9')]
prog = [(i * bar, bar, *roots[(i // 2) % 4]) for i in range(int(D / bar) + 1) if i * bar < D]
mx.pads(prog, 0.16, cut=1300)
quiet = lambda t: 48.1 <= t < 55.25
hold = lambda t: any(a <= t < z for a, z in [(6.7, 6.86), (20.4, 20.92), (31.6, 31.95), (46.44, 47.02), (57.4, 58.0), (59.3, 59.7)])
for (t0, d, r, c) in prog:
    n = chord(r, c, 64, 84)
    for i in range(16):
        t = t0 + i * b / 4
        if quiet(t) or hold(t): continue
        mx.music(t, pluck(mf(n[[0, 2, 1, 3, 2, 4, 1, 3][i % 8] % len(n)]), 0.35), 0.10 * (1 if i % 4 == 0 else 0.65), 0.35 if i % 2 else -0.35)
    for i in range(8):
        t = t0 + i * b / 2
        if hold(t): continue
        mx.music(t, bass(mf(r - 24 if r >= 50 else r - 12), 0.24, 6), (0.22 if quiet(t) else 0.42) * (0.55 if i % 2 == 0 else 1))
for i in range(int(D / b)):
    t = i * b
    if quiet(t) or hold(t) or t < 2.5: continue
    mx.music(t, kick(0.62)); mx.music(t + b / 2, hat(0.7), 1, 0.2); mx.music(t + b / 4, hat(0.3), 1, -0.2); mx.music(t + 3 * b / 4, hat(0.35), 1, -0.1)
    if i % 2: mx.music(t, clap(0.42)); mx.music(t, snare(0.22))
for i in range(12): mx.music(48.3 + i * 0.6, kick(0.4)); mx.music(48.45 + i * 0.6, kick(0.22))   # heartbeat

# ---- effects ----
def boom(t, g=1.0): mx.sfx(t, thud(0.9 * g, 46, 1.0), 1, 0, 0.35); mx.sfx(t, bp(noise(0.25), 800, 6000) * np.exp(-tt(0.25) * 22) * 0.3 * g, 1, 0, 0.3)
def swish(t, g=0.32, d=0.45): mx.sfx(t - d * 0.6, whoosh(d, True, g), 1, rng.uniform(-0.3, 0.3))
def riser(t, d, g=0.3): mx.sfx(t - d, sweep_noise(d, 250, 7000, 1, 0.7) * np.linspace(0, 1, int(SR * d)) ** 2 * g, 1)
def zap(t, g=0.35): u = tt(0.5); mx.sfx(t, (np.sign(np.sin(2 * np.pi * 95 * u)) * 0.3 + bp(noise(0.5), 2000, 9000)) * (lp(noise(0.5), 40) > 0) * np.exp(-u * 7) * g, 1, 0.1, 0.2)
def ticks(a, z, every, g=0.16):
    t = a
    while t < z: mx.sfx(t, click(g * rng.uniform(0.7, 1)), 1, rng.uniform(-0.2, 0.2)); t += every
mx.sfx(0, rumble(2.2, 0.5) * np.linspace(1, 0, int(SR * 2.2))); boom(0.02, 0.9); mx.sfx(0.85, powerup(0.7, 0.2)); zap(1.55, 0.3); boom(q['free'], 1.0); mx.sfx(q['free'], shimmer(0.7, 0.14), 1, 0, 0.2)
for k in ['gpu', 'corridor', 'path', 's1', 'devices', 'claude', 's2', 'browser', 's3', 'ui', 's4', 'nemo', 'race', 's5', 'plan', 'trial', 'lens', 'nopw', 'giant', 'one', 'cta']: swish(q[k])
for i, t in enumerate(q['slam']): boom(t, 0.62 + i * 0.05); mx.sfx(t, clunk(0.35), 1, -0.35 if i % 2 == 0 else 0.35, 0.2)
riser(6.86, 0.3, 0.3); boom(6.86, 1.15); mx.sfx(7.95, pop(0.7)); mx.sfx(8.5, whoosh(2.2, True, 0.4), 1)
for i in range(5): mx.sfx(10.95 + i * 0.13, clunk(0.4), 1, -0.4 if i % 2 == 0 else 0.4, 0.3)
ticks(13.35, 14.0, 0.05); mx.sfx(14.05, powerup(0.5, 0.14)); mx.sfx(14.6, bell(mf(84), 1.2), 0.3)
for k in ['mac', 'win', 'lin']: mx.sfx(q[k], pop(0.7)); mx.sfx(q[k] + 0.1, clunk(0.22), 1, 0, 0.2)
ticks(17.8, 19.2, 0.055, 0.1); riser(20.92, 1.4, 0.34); boom(20.92, 0.95); mx.sfx(20.92, shimmer(0.7, 0.24), 1, 0, 0.3); mx.sfx(20.92, bell(mf(77), 2), 0.4)
ticks(21.95, 22.85, 0.06); mx.sfx(q['signin'], click(0.7)); mx.sfx(q['gen'], click(0.9)); boom(q['gen'], 0.7); mx.sfx(q['gen'] + 0.05, shimmer(0.6, 0.2), 1, 0, 0.3)
riser(q['plug'], 0.5, 0.25); mx.sfx(q['plug'], clunk(0.9), 1, 0.2, 0.3); boom(q['plug'], 0.9); zap(q['plug'], 0.6)
mx.sfx(28.62, click(0.6)); mx.sfx(q['paste'], click(0.6)); mx.sfx(30.42, bell(mf(80), 1.2), 0.3); mx.sfx(30.5, bell(mf(87), 1.2), 0.3)
for i in range(13): mx.sfx(30.95 + 1.0 * (i / 13) ** 1.7, click(0.45), 1, 0.3 if i % 2 else -0.3)
boom(q['lock'], 1.0); mx.sfx(q['lock'], bell(mf(72), 2), 0.35); boom(33.24, 0.7); boom(34.04, 1.0); mx.sfx(32.75, rumble(1.9, 0.3))
ticks(34.9, 35.95, 0.035, 0.13); mx.sfx(34.7, whoosh(2.6, True, 0.3)); boom(36.0, 0.9); mx.sfx(36.0, shimmer(0.7, 0.18), 1, 0, 0.3)
mx.sfx(37.6, powerup(2.1, 0.22)); mx.sfx(38.7, whoosh(1.3, True, 0.5)); boom(q['five'], 1.1); mx.sfx(40.2, whoosh(1.2, False, 0.3))
ticks(41.85, 42.95, 0.05); mx.sfx(q['enter'], click(0.9)); boom(q['enter'], 0.8)
mx.sfx(43.45, powerup(0.8, 0.12)); ticks(44.55, 45.3, 0.03, 0.12); mx.sfx(45.45, rumble(1.0, 0.45)); boom(q['break'], 1.0); u = tt(0.4); mx.sfx(q['break'], np.sign(np.sin(2 * np.pi * 130 * u)) * np.exp(-u * 5) * 0.22); zap(46.5, 0.5)
mx.sfx(q['fix'], bell(mf(84), 1.5), 0.4); mx.sfx(q['fix'], powerup(0.3, 0.2)); mx.sfx(47.2, rumble(1.3, 0.9)); mx.sfx(47.2, whoosh(1.2, True, 0.55))
for i in range(2): u = tt(0.32); mx.sfx(48.2 + i * 0.42, np.sin(2 * np.pi * (520 if i else 660) * u) * np.exp(-u * 5) * 0.2, 1, 0, 0.3)
mx.sfx(q['log'], click(0.9)); boom(q['log'], 0.5); boom(53.36, 0.95); boom(54.24, 0.95); mx.sfx(55.4, rumble(2.4, 0.4)); mx.sfx(57.25, whoosh(0.9, False, 0.5)); boom(58.02, 0.8); mx.sfx(58.02, shimmer(0.7, 0.2), 1, 0, 0.3)
for i, t in enumerate(q['borrow']): boom(t + 0.2, 0.6); mx.sfx(t + 0.2, bell(mf([65, 68, 72, 77, 80, 84][i]), 1.4), 0.25)
for i in range(5): mx.sfx(60.75 + i * 0.16, pop(0.5)); mx.sfx(60.8 + i * 0.16, bell(mf(77 + i * 2), 0.8), 0.12)
mx.sfx(61.95, bell(mf(77), 1.6), 0.35); mx.sfx(61.95, bell(mf(84), 1.6), 0.25)

# ---- mixdown: duck the bed under the voice, voice stays untouched and on top ----
mx.write('build/bed.wav', fade_out=0.8)
_, bed = wf.read('build/bed.wav'); bed = bed.astype(float) / 32768; N = len(bed); V = np.zeros(N); V[:min(N, len(vo))] = vo[:N]
env = np.sqrt(lp(V ** 2, 7, 1).clip(0)); env = np.clip(env / (np.percentile(env[env > 0.01], 60) + 1e-9), 0, 1); duck = 10 ** (-7.5 * env / 20)
rms = lambda x: np.sqrt((x ** 2).mean()); bed *= rms(V) / rms(bed) * 10 ** (-6.5 / 20)
low = lp(bed.T, 200).T; carve = bed - 0.35 * bp((bed - low).T, 1200, 3800).T * env[:, None]
out = carve * duck[:, None] + V[:, None]; out = np.tanh(out / np.abs(out).max() * 1.25) / np.tanh(1.25) * 0.95
wf.write(sys.argv[1], SR, (out * 32000).astype(np.int16))
act = env > 0.6; print('voice over bed while speaking: %.1f dB' % (20 * np.log10(rms(V[act]) / rms((carve * duck[:, None])[act]))))
