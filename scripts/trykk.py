#!/usr/bin/env python3
"""Puts our real print on the shirts in a picture, when the picture tool has used another font or another line break.
The old red text is painted out, and the right text is drawn with the font, the colour and the lines we sell.

  python3 scripts/trykk.py <picture.jpg> <out.jpg> '<json>'

json: a list with one entry per shirt: {"box": [x0,y0,x1,y1], "lines": ["I SMASH","GOALS"], "at": [x,y], "width": 130, "turn": 3}
box: where the old text stands. Leave it out when the shirt is plain white, which is the best way to order pictures.
at: the middle of the new text. width: of the widest line. turn: degrees clockwise.
LOOK at the result at full size: no trace of the old letters, and no print on an arm, a hand or hair."""
import json, sys
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
FONT = '/usr/share/fonts/opentype/inter/Inter-Bold.otf'
RED = np.array([190, 28, 58], float)
src, out, spec = sys.argv[1:4]
pic = np.array(Image.open(src).convert('RGB'))
H, W = pic.shape[:2]
for s in json.loads(spec):
    if 'box' not in s:                                    # a plain shirt: nothing to paint out
        r = int(s['width'] * .8); cx, cy = s['at']
        s['plain'] = True; s['box'] = [max(0, cx - r), max(0, cy - r), min(W, cx + r), min(H, cy + r)]
    x0, y0, x1, y1 = s['box']
    big = pic.astype(float)
    r, g, b = (pic[..., i].astype(int) for i in range(3))
    inside = np.zeros((H, W), bool); inside[y0:y1, x0:x1] = True
    strong = (r - g > 75) & (r - b > 60) & (g < 90) & inside       # the letters, but not skin
    old = cv2.dilate(strong.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13)))
    cloth = (r - b < 48) & (r > 125) & (old == 0)                   # plain shirt, used to fill the holes
    w = cloth.astype(float)
    fill, seen = np.zeros_like(big), np.zeros((H, W))
    for sigma in (5, 10, 22):                                       # the nearest cloth counts most
        d0 = cv2.GaussianBlur(w, (0, 0), sigma)
        part = cv2.GaussianBlur(big * w[..., None], (0, 0), sigma)
        weight = d0 ** 2 * {5: 3, 10: 1, 22: .25}[sigma]
        fill += part / np.maximum(d0, 1e-4)[..., None] * weight[..., None]; seen += weight
    fill /= np.maximum(seen, 1e-9)[..., None]
    fill = cv2.GaussianBlur(fill, (0, 0), 2.5)
    weave = (big - cv2.GaussianBlur(big, (0, 0), 4)).mean(2)        # the weave of the cloth, borrowed from another place on the shirt
    usable = cv2.erode(w, np.ones((9, 9))) > 0
    here, have, far = np.zeros((H, W)), np.zeros((H, W), bool), y1 - y0
    for dy, dx in ((far, 0), (far // 2, 0), (far, 40), (far, -60), (-far, 0), (far * 3 // 4, -110), (far, -110), (far, 110), (far // 2, 60), (far * 2, 0)):
        u, t = (np.roll(a, (-dy, -dx), axis=(0, 1)) for a in (usable, weave))
        new = u & ~have
        here[new] = t[new]; have |= new
    weave = cv2.GaussianBlur(here.clip(-9, 9), (0, 0), .5)
    m = np.clip(cv2.GaussianBlur(cv2.dilate(old, np.ones((3, 3), np.uint8)).astype(float), (0, 0), 1.3), 0, 1)
    m = np.where(cloth | (old > 0), m, 0)[..., None]
    if not s.get('plain'): pic = np.clip(big * (1 - m) + (fill + weave[..., None]) * m, 0, 255).astype(np.uint8)
    k = 4                                                 # the print is drawn four times as large and made smaller
    size = 100
    f = ImageFont.truetype(FONT, size)
    size = size * s['width'] * k / max(f.getlength(l) for l in s['lines'])
    f = ImageFont.truetype(FONT, size)
    sheet = Image.new('L', (W * k, H * k), 0)
    d = ImageDraw.Draw(sheet)
    cx, cy = s['at'][0] * k, s['at'][1] * k
    step = size * 1.06
    for i, l in enumerate(s['lines']):
        d.text((cx, cy + (i - (len(s['lines']) - 1) / 2) * step), l, font=f, fill=255, anchor='mm')
    sheet = sheet.rotate(-s.get('turn', 0), resample=Image.BICUBIC, center=(cx, cy)).resize((W, H), Image.LANCZOS)
    a = cv2.GaussianBlur(np.array(sheet, float) / 255, (0, 0), .42)[..., None] * .96
    light = cv2.GaussianBlur(pic.astype(float).mean(2), (0, 0), 1.0)[..., None]
    ref = np.percentile(light[y0:y1, x0:x1], 85)
    ink = RED * np.clip(light / ref, .55, 1.08)
    pic = np.clip(pic * (1 - a) + ink * a, 0, 255).astype(np.uint8)
Image.fromarray(pic).save(out, quality=94)
print(out, W, 'x', H)
