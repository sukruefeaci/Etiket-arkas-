"""Arayüz ses efektlerini sıfırdan üretir (telif sorunu yok): public/efekt/*.wav"""
import wave
from pathlib import Path

import numpy as np

SR = 48000
CIKIS = Path(__file__).resolve().parent.parent / "public" / "efekt"
rng = np.random.default_rng(7)


def t(sn):
    return np.arange(int(SR * sn)) / SR


def ton(f, x, sonum):
    return np.sin(2 * np.pi * f * x) * np.exp(-x * sonum)


def hisirti(sn, f0, f1):
    """Bant geçiren gürültü: merkez frekansı f0'dan f1'e kayar."""
    x = t(sn)
    f = np.geomspace(f0, f1, len(x))
    g, d1, d2 = rng.standard_normal(len(x)), 0.0, 0.0
    c = np.empty(len(x))
    for i in range(len(x)):  # durum değişkenli süzgeç
        k = 2 * np.sin(np.pi * f[i] / SR)
        d1 += k * d2
        d2 += k * (g[i] - d1 - 0.7 * d2)
        c[i] = d2
    return c * np.sin(np.pi * np.linspace(0, 1, len(x))) ** 2


def yaz(ad, s, tepe=0.7):
    s = s / np.abs(s).max() * tepe
    n = 96
    s[:n] *= np.linspace(0, 1, n)
    s[-n:] *= np.linspace(1, 0, n)
    with wave.open(str(CIKIS / f"{ad}.wav"), "wb") as w:
        w.setparams((1, 2, SR, 0, "NONE", ""))
        w.writeframes((s * 32767).astype("<i2").tobytes())


CIKIS.mkdir(parents=True, exist_ok=True)
x = t(0.18)
yaz("pop", np.sin(2 * np.pi * (420 * x + 90 * (1 - np.exp(-x * 40)) / 4)) * np.exp(-x * 32))
x = t(0.05)
yaz("tik", ton(2100, x, 140) + 0.4 * ton(3600, x, 200), 0.5)
yaz("gec", hisirti(0.5, 350, 2200), 0.5)
yaz("cevir", np.concatenate([hisirti(0.32, 500, 3000), np.zeros(2400)]), 0.6)
x = t(0.9)
yaz("para", sum(a * ton(f, x, s) for f, a, s in [(3150, 1, 9), (4720, .7, 12), (6980, .4, 18), (8900, .2, 25)]), 0.45)
x = t(0.7)
s = 0.8 * ton(587, x, 9)
s[int(.09 * SR):] += ton(880, x[:len(x) - int(.09 * SR)], 7)
yaz("art", s, 0.6)
