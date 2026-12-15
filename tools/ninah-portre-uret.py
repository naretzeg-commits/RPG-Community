#!/usr/bin/env python3
"""
Gece Kapisi — Gercek fotograf -> 4 ifadeli No, I'm Not a Human / kapi deligi WebP ureticisi.
Kullanim:
  uv run --with pillow --with numpy python tools/ninah-portre-uret.py <karakter_id> <normal> <konus> <korku> <bozuk>
Cikti:
  img/sahne/gece-kapisi/<karakter_id>/{normal,konus,korku,bozuk}.webp
"""
import os
import sys
import numpy as np
from PIL import Image, ImageEnhance

BAYER4 = (np.array([
    [ 0,  8,  2, 10],
    [12,  4, 14,  6],
    [ 3, 11,  1,  9],
    [15,  7, 13,  5],
], dtype=np.float32) / 16.0) - 0.5

PALET_NINAH = np.array([
    [  4,   4,   5],
    [ 15,  17,  14],
    [ 36,  38,  28],
    [ 70,  72,  52],
    [116, 114,  84],
    [172, 166, 130],
    [224, 218, 184],
], dtype=np.uint8)

PALET_TAKLIT = np.array([
    [  4,   3,   4],
    [ 18,  10,  12],
    [ 44,  20,  22],
    [ 86,  42,  38],
    [136,  92,  76],
    [188, 164, 144],
    [232, 224, 208],
], dtype=np.uint8)


def kare_kirp(img, boyut=512):
    w, h = img.size
    kenar = min(w, h)
    sol = (w - kenar) // 2
    ust = max(0, int((h - kenar) * 0.18))
    return img.crop((sol, ust, sol + kenar, ust + kenar)).resize((boyut, boyut), Image.Resampling.LANCZOS)


def peephole_uncanny(img_rgb, palet, pix=168, kontrast=1.65, parlaklik=0.92, dither=0.18, balikgozu=0.34, gren=0.055, seed=1):
    boyut = img_rgb.size[0]
    g = img_rgb.convert("L")
    g = ImageEnhance.Brightness(g).enhance(parlaklik)
    g = ImageEnhance.Contrast(g).enhance(kontrast)
    kucuk = g.resize((pix, pix), Image.Resampling.BILINEAR)
    arr = np.asarray(kucuk, dtype=np.float32) / 255.0

    yy, xx = np.mgrid[0:pix, 0:pix]
    nx = (xx / float(pix)) * 2.0 - 1.0
    ny = (yy / float(pix)) * 2.0 - 1.0
    r2 = nx * nx + ny * ny
    scale = 1.0 - balikgozu * r2
    sx = np.clip(((nx * scale) * 0.5 + 0.5) * pix, 0, pix - 1).astype(np.int32)
    sy = np.clip(((ny * scale) * 0.5 + 0.5) * pix, 0, pix - 1).astype(np.int32)
    arr = arr[sy, sx]

    elips_r = np.sqrt((nx * 1.18) ** 2 + (ny * 1.02) ** 2)
    maske = np.clip(1.0 - np.power(np.clip(elips_r, 0.0, 1.5), 3.2) * 1.45, 0.0, 1.0)
    arr = arr * maske
    arr = np.where(arr < 0.34, arr * 0.62, np.clip((arr - 0.34) * 1.38 + 0.21, 0.0, 1.0))

    rng = np.random.default_rng(seed)
    arr = np.clip(arr + rng.normal(0, gren, arr.shape).astype(np.float32) * (0.3 + maske), 0.0, 1.0)

    bayer = np.tile(BAYER4, (pix // 4 + 1, pix // 4 + 1))[:pix, :pix]
    n = len(palet) - 1
    idx = np.clip(np.round((arr + bayer * dither) * n), 0, n).astype(np.int32)
    out = palet[idx]
    out[::2] = (out[::2].astype(np.float32) * 0.89).astype(np.uint8)
    return Image.fromarray(out, mode="RGB").resize((boyut, boyut), Image.Resampling.NEAREST)


def main():
    if len(sys.argv) != 6:
        print("Kullanim: python tools/ninah-portre-uret.py <karakter_id> <normal> <konus> <korku> <bozuk>")
        sys.exit(1)
    kar_id, p_norm, p_kon, p_kork, p_boz = sys.argv[1:]
    kok = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    hedef = os.path.join(kok, "img", "sahne", "gece-kapisi", kar_id)
    os.makedirs(hedef, exist_ok=True)
    ayarlar = [
        ("normal", p_norm, PALET_NINAH,  dict(kontrast=1.65, balikgozu=0.32, seed=11)),
        ("konus",  p_kon,  PALET_NINAH,  dict(kontrast=1.72, parlaklik=0.88, balikgozu=0.34, seed=22)),
        ("korku",  p_kork, PALET_NINAH,  dict(kontrast=1.82, parlaklik=0.85, balikgozu=0.40, gren=0.065, seed=44)),
        ("bozuk",  p_boz,  PALET_TAKLIT, dict(kontrast=1.88, parlaklik=0.86, balikgozu=0.38, gren=0.068, seed=33)),
    ]
    for ad, yol, palet, kw in ayarlar:
        ham = kare_kirp(Image.open(yol).convert("RGB"), 512)
        cik = os.path.join(hedef, f"{ad}.webp")
        peephole_uncanny(ham, palet, **kw).save(cik, "WEBP", quality=88)
        print(f"OK {cik} ({os.path.getsize(cik)} B)")


if __name__ == "__main__":
    main()
