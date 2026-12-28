# Pista original para los reels de Aizenbot, compuesta por código (sin muestras ni
# grabaciones de terceros). Licencia: CC0 / dominio público (obra propia de Grupo Verzay).
# Uso: python3 componer.py salida.wav [segundos]
import sys, wave
import numpy as np

SR = 44100
BPM = 96
SEG = float(sys.argv[2]) if len(sys.argv) > 2 else 16.0
N = int(SR * SEG)
beat = 60 / BPM
t = np.arange(N) / SR
out = np.zeros(N)

def nota(m):  # MIDI -> Hz
    return 440 * 2 ** ((m - 69) / 12)

def env(n, a=0.01, r=0.3):
    e = np.ones(n)
    ai, ri = int(a * SR), int(r * SR)
    e[:ai] = np.linspace(0, 1, ai)
    e[-ri:] *= np.linspace(1, 0, ri)
    return e

def poner(sig, inicio):
    i = int(inicio * SR)
    if i >= N: return
    j = min(N, i + len(sig))
    out[i:j] += sig[: j - i]

# Progresión: Fmaj7 - Am7 - Dm9 - Cmaj7 (una por compás de 4 tiempos)
acordes = [[53, 57, 60, 64], [57, 60, 64, 67], [50, 53, 57, 60, 64], [48, 52, 55, 59]]
compas = 4 * beat
k = 0
while k * compas < SEG:
    ac = acordes[k % 4]
    n = int(compas * SR)
    tt = np.arange(n) / SR
    pad = sum(np.sin(2 * np.pi * nota(m) * tt) * 0.5 + np.sin(2 * np.pi * nota(m) * 1.003 * tt) * 0.5 for m in ac)
    poner(pad * env(n, 0.4, 0.6) * 0.045, k * compas)
    # bajo
    bn = int(beat * 2 * SR)
    for b in (0, 2):
        tb = np.arange(bn) / SR
        poner(np.sin(2 * np.pi * nota(ac[0] - 12) * tb) * np.exp(-tb * 3) * 0.22, k * compas + b * beat)
    # arpegio en corcheas (tipo marimba suave)
    arp = ac + [ac[1] + 12]
    for c in range(8):
        m = arp[c % len(arp)] + 12
        an = int(0.35 * SR)
        ta = np.arange(an) / SR
        s = (np.sin(2 * np.pi * nota(m) * ta) + 0.3 * np.sin(2 * np.pi * nota(m) * 4 * ta) * np.exp(-ta * 30)) * np.exp(-ta * 9)
        poner(s * 0.09, k * compas + c * beat / 2)
    k += 1

# Percusión suave: bombo en 1 y 3, chasquido en 2 y 4, hi-hat en corcheas
rng = np.random.default_rng(7)
i = 0
while i * beat < SEG:
    kn = int(0.25 * SR); tk = np.arange(kn) / SR
    if i % 2 == 0:
        f = 110 * np.exp(-tk * 18) + 45
        poner(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tk * 12) * 0.35, i * beat)
    else:
        sn = int(0.12 * SR)
        poner(rng.standard_normal(sn) * np.exp(-np.arange(sn) / SR * 40) * 0.06, i * beat)
    for h in (0, 0.5):
        hn = int(0.04 * SR)
        hh = np.diff(rng.standard_normal(hn + 1)) * np.exp(-np.arange(hn) / SR * 120) * 0.025
        poner(hh, (i + h) * beat)
    i += 1

# Entrada y salida suaves, normalizar
fade = int(0.6 * SR)
out[:fade] *= np.linspace(0, 1, fade)
out[-int(1.2 * SR):] *= np.linspace(1, 0, int(1.2 * SR))
out = out / np.max(np.abs(out)) * 0.8
st = np.stack([out, np.roll(out, 220)], axis=1)
pcm = (st * 32767).astype(np.int16)
with wave.open(sys.argv[1], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
