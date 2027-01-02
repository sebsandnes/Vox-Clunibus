#!/usr/bin/env python3
"""Makes a picture for Pinterest (1000 x 1500) from one of Sebastian's own pictures, with one line of text at the top.

  python3 scripts/pin.py hytta "eight friends, four pairs|who belongs together?" hytta [top]      ( | starts a new line)

top: how far down in the picture the crop starts, from 0 to 1 (0 = from the very top). Or fit:0.84 to show the top 84 % of
the picture in its full width, with white at the sides, when the shirts reach far down. The pictures lie in
innlegg/kilder. The pin ends up in innlegg/pin/<name>.jpg, and after publishing Metricool reads it from
https://www.voxclunibus.com/innlegg/pin/<name>.jpg. LOOK AT IT before it goes out: no shirt or face may be covered or cut."""
import os, sys
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H, BAR = 1000, 1500, 0
source, text, name = sys.argv[1:4]
arg = sys.argv[4] if len(sys.argv) > 4 else '0'
fit = float(arg[4:]) if arg.startswith('fit:') else None
top = 0 if fit else float(arg)
font = lambda s: ImageFont.truetype(os.path.join(ROOT, 'scripts', 'Inter-SemiBold.otf'), s)
pic = Image.open(os.path.join(ROOT, 'innlegg', 'kilder', source + '.jpg')).convert('RGB')
lines = text.split('|')
size = 58
probe = ImageDraw.Draw(pic)
while max(probe.textlength(l, font=font(size)) for l in lines) > W - 100: size -= 2
BAR = 56 + len(lines) * (size + 14)                      # the text stands on white above the picture, never on a face
room = H - BAR - 84                                      # and the address under it
k = min(W / pic.width, room / (pic.height * fit)) if fit else max(W / pic.width, room / pic.height)
pic = pic.resize((round(pic.width * k), round(pic.height * k)), Image.LANCZOS)
wide = min(W, pic.width)
x0, y0 = (pic.width - wide) // 2, round((pic.height - room) * top)
sheet = Image.new('RGB', (W, H), 'white')
sheet.paste(pic.crop((x0, y0, x0 + wide, y0 + room)), ((W - wide) // 2, BAR))
d = ImageDraw.Draw(sheet)
for i, l in enumerate(lines): d.text((W / 2, 34 + (size + 14) * (i + .5)), l, font=font(size), fill='black', anchor='mm')
d.text((W / 2, H - 42), 'voxclunibus.com', font=font(36), fill='#c8102e', anchor='mm')
os.makedirs(os.path.join(ROOT, 'innlegg', 'pin'), exist_ok=True)
out = os.path.join(ROOT, 'innlegg', 'pin', name + '.jpg')
sheet.save(out, quality=88)
print(out, os.path.getsize(out) // 1000, 'kB')
