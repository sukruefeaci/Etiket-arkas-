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

# Logo: etiket yapışır (0,2), köşe kalkar (0,62), yazı çıkar ve kısa bir ezgi çalar (0,95)
s = np.zeros(int(SR * 2.8))


def ekle(an, parca, duzey):
    i = int(an * SR)
    p = parca[:len(s) - i]
    s[i:i + len(p)] += duzey * p


def birim(p):
    return p / np.abs(p).max()


ekle(0.0, birim(hisirti(0.24, 300, 1800)), 0.22)
x = t(0.4)
ekle(0.2, np.sin(2 * np.pi * (62 * x + 3.2 * (1 - np.exp(-x * 30)))) * np.exp(-x * 13), 0.95)
ekle(0.2, birim(hisirti(0.06, 1500, 900)), 0.3)
ekle(0.6, birim(hisirti(0.26, 900, 5200)), 0.3)
ekle(0.88, birim(hisirti(0.4, 400, 2400)), 0.16)
x = t(1.8)
for an, f in [(0.96, 523.25), (1.06, 659.25), (1.18, 783.99), (1.18, 392.0), (1.18, 1046.5)]:
    ekle(an, (ton(f, x, 3.4) + 0.35 * ton(2 * f, x, 5) + 0.12 * ton(3.01 * f, x, 9)) * (1 - np.exp(-x * 400)), 0.2)
yaz("logo", s, 0.7)
