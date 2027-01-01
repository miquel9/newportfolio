"""Convierte una foto recortada (PNG con transparencia) en la nube de puntos del retrato.

Uso: python3 scripts/portrait.py foto.png public/models/portrait.bin
Salida: int16 little-endian [x, y, z, brillo] por punto, en orden aleatorio, así que
leer solo el principio del archivo da el mismo retrato con menos puntos.
"""
import sys

import numpy as np
from PIL import Image
from scipy import ndimage

POINTS = 110_000
# Posición de la cara en la foto, en píxeles de una imagen de 950 x 940
FACE = dict(x=459, y=215, rx=142, ry=232)

src, out = sys.argv[1:3]
im = Image.open(src).convert("RGBA")
im = im.resize((950, round(im.height * 950 / im.width)))
rgba = np.asarray(im).astype(float) / 255
lum = rgba[..., :3] @ [0.3, 0.59, 0.11]
mask = rgba[..., 3] > 0.5
h, w = lum.shape
yy, xx = np.mgrid[0:h, 0:w].astype(float)

# Contraste local: el pelo y la camiseta negra enseñan sus pliegues y mechones
m = mask.astype(float)
def blur(a, s):
    return ndimage.gaussian_filter(a * m, s) / np.maximum(ndimage.gaussian_filter(m, s), 1e-3)
mean = blur(lum, 22)
std = np.sqrt(np.maximum(blur((lum - mean) ** 2, 22), 0))
local = np.clip(0.5 + (lum - mean) / (std * 3.4 + 0.035), 0, 1)
dark = np.clip((0.34 - mean) / 0.2, 0, 1)
fine = lum - blur(lum, 5)
bright = np.clip((lum - 0.12) / 0.8, 0, 1) ** 1.9 + fine * 3.2
tone = (1 - dark) * (0.04 + 0.96 * np.clip(bright, 0, 1)) + dark * (0.03 + 0.4 * local**2.6)
# El logotipo de la camiseta es casi blanco sobre negro: que destaque
tone = np.where((dark > 0.5) & (lum > 0.5), 1.0, tone)

# Un borde tenue separa la silueta del fondo
inside = ndimage.distance_transform_edt(mask)
tone = np.maximum(tone, 0.42 * np.exp(-inside / 4))
tone = np.where(mask, np.clip(tone, 0.02, 1), 0)

# Profundidad aproximada con volúmenes simples: cráneo, nariz y hombros
def dome(cx, cy, rx, ry):
    return np.sqrt(np.clip(1 - ((xx - cx) / rx) ** 2 - ((yy - cy) / ry) ** 2, 0, 1))
def bump(cx, cy, sx, sy):
    return np.exp(-(((xx - cx) / sx) ** 2) - ((yy - cy) / sy) ** 2)
f = FACE
head = 150 * dome(f["x"], f["y"] + 5, f["rx"] + 8, f["ry"])
head += 34 * bump(f["x"] - 3, f["y"] + 55, 17, 34) + 10 * bump(f["x"], f["y"] + 115, 50, 22)
head -= 12 * (bump(f["x"] - 62, f["y"] + 5, 30, 18) + bump(f["x"] + 55, f["y"], 30, 18))
body = 120 * np.sqrt(np.clip(1 - ((xx - 475) / 490) ** 2, 0, 1)) * np.clip((yy - 380) / 190, 0, 1) ** 0.6 - 40
depth = np.maximum(head, body)
depth = blur(depth, 4)

rng = np.random.default_rng(7)
p = tone.ravel() / tone.sum()
pick = rng.choice(p.size, POINTS, p=p)
px = xx.ravel()[pick] + rng.random(POINTS) - 0.5
py = yy.ravel()[pick] + rng.random(POINTS) - 0.5
pz = depth.ravel()[pick] + rng.normal(0, 1.6, POINTS)
# 1 unidad = altura de la foto; el origen queda en el centro de la base
xyz = np.stack([(px - 475) / h, (h - py) / h, pz / h], 1)
data = np.concatenate([xyz, tone.ravel()[pick][:, None]], 1)
(np.clip(data, -1, 1) * 32767).astype("<i2").tofile(out)
print(POINTS, "puntos")
