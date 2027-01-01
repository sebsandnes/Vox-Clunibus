#!/usr/bin/env python3
"""Makes a post from one of Sebastian's own pictures: the picture with one line of text, as a still video of seven
seconds in 1080 x 1920. It is a video because Metricool can only set TikTok's AI label on video.
He does not want camera movement or sound effects.

  python3 scripts/innlegg.py hytta "I got all four couples way too fast" navn-paa-innlegget
  python3 scripts/innlegg.py kake "he says he was looking|at the cake" kake          ( | starts a new line)

The pictures lie in innlegg/kilder. The video ends up in innlegg/<name>.mp4, and after publishing Metricool reads it from
https://www.voxclunibus.com/innlegg/<name>.mp4. A small picture to look at is written to /tmp/<name>.jpg.
LOOK AT IT before it goes out: the text must not cover a face or a shirt.
A tall picture keeps its size and gets the text near the top. Any other shape is put on black with the text above."""
import os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1080, 1920
source, text, name = sys.argv[1:4]
y = int(sys.argv[4]) if len(sys.argv) > 4 else None      # where the middle of the text goes, if the usual place is bad
font = lambda size: ImageFont.truetype(os.path.join(ROOT, 'scripts', 'Inter-SemiBold.otf'), size)

pic = Image.open(os.path.join(ROOT, 'innlegg', 'kilder', source + '.jpg')).convert('RGB')
text = text.replace('|', '\n')
tall = pic.height / pic.width > 1.7
if tall:
    k = max(W / pic.width, H / pic.height)
    pic = pic.resize((round(pic.width * k), round(pic.height * k)), Image.LANCZOS)
    x0 = (pic.width - W) // 2
    sheet = pic.crop((x0, 0, x0 + W, H))
else:
    sheet = Image.new('RGB', (W, H), 'black')
    pic = pic.resize((W, round(pic.height * W / pic.width)), Image.LANCZOS)
    sheet.paste(pic, (0, max(330, (H - pic.height) // 2)))
d = ImageDraw.Draw(sheet)
size = 54
while max(d.textlength(l, font=font(size)) for l in text.split('\n')) > W - 130: size -= 2
d.multiline_text((W / 2, y or (142 if tall else 210)), text, font=font(size), fill='white', anchor='mm', align='center',
                 spacing=14, stroke_width=6 if tall else 0, stroke_fill='black')
still = f'/tmp/{name}.png'
sheet.save(still)
out = os.path.join(ROOT, 'innlegg', name + '.mp4')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', still, '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo',
                '-vf', 'format=yuv420p,loop=-1:1,trim=duration=7', '-c:v', 'libx264', '-crf', '17', '-preset', 'slow',
                '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-t', '7', '-movflags', '+faststart', out], check=True)
sheet.thumbnail((540, 960)); sheet.save(f'/tmp/{name}.jpg', quality=85)
print(out, os.path.getsize(out) // 1000, 'kB. Look at', f'/tmp/{name}.jpg')
