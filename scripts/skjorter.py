#!/usr/bin/env python3
"""Lager trykkfiler og butikkbilder for skjortene i fourthwall.json.

Bruk (fra roten av repoet):
  python3 scripts/skjorter.py design     lager designs/<key>.png for hver skjorte som har "text" og mangler fil
  python3 scripts/skjorter.py bilder     lager butikkbildene for hver skjorte som har bilder i images/fw-raw
  python3 scripts/skjorter.py modell     lager modellbildene paa nytt for skjortene som har "text"
  python3 scripts/skjorter.py vis        lager /tmp/skjorter-vis.png, alle nye trykk vist paa en skjorte

En skjorte i fourthwall.json kan ha:
  "text":  linjene som skal staa paa brystet, skilt med |   ("I'M HARD|AT WORK")
  "small": en liten linje under (enkeltskjorter med to linjer)
  "mate":  noekkelen til skjorte B, naar flere skjorter A deler den samme (dessertene)
Krever Pillow og numpy, og skriften Inter Bold (INTER under). Merkenavnet over teksten
settes med butikkens egen skrift (fonts/bricolage.woff2, gjort om til TTF med fontTools).
"""
import json, os, sys, glob
from PIL import Image, ImageDraw, ImageFont
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INTER = os.environ.get('INTER', '/usr/share/fonts/opentype/inter/Inter-Bold.otf')
RED = (200, 16, 46, 255)
W, H = 3600, 4800          # trykkfilen, samme maal som de forste skjortene
TOP = 866                  # overkant av forste tekstlinje
CAP2, PITCH2 = 299, 450    # to linjer: hoyde paa store bokstaver og linjeavstand
CAP1 = 389                 # en linje (skjorte B)
MAXW = 3250                # bredeste linje
WHITE = (255, 255, 255)

def brand_font(size):
    ttf = '/tmp/bricolage.ttf'
    if not os.path.exists(ttf):
        from fontTools.ttLib import TTFont
        f = TTFont(os.path.join(ROOT, 'fonts', 'bricolage.woff2')); f.flavor = None; f.save(ttf)
    f = ImageFont.truetype(ttf, size)
    try: f.set_variation_by_axes([96, 800, 75])   # opsz, wght, wdth: som logoen paa nettsiden
    except Exception: pass
    return f

def font_for_cap(cap):
    """Inter i den storrelsen som gir store bokstaver med hoyde cap."""
    size = int(cap / 0.727)
    for _ in range(6):
        f = ImageFont.truetype(INTER, size)
        b = f.getbbox('H'); h = b[3] - b[1]
        if h == cap: break
        size += 1 if h < cap else -1
    return ImageFont.truetype(INTER, size)

def draw_lines(d, lines, cap, top, pitch):
    f = font_for_cap(cap)
    while max(d.textlength(l, font=f) for l in lines) > MAXW:   # for lang linje: mindre skrift
        cap -= 6; f = font_for_cap(cap)
    asc = f.getbbox('H')[1]
    for i, l in enumerate(lines):
        w = d.textlength(l, font=f)
        d.text(((W - w) / 2, top + i * pitch - asc), l, font=f, fill=RED)
    return top + (len(lines) - 1) * pitch + cap   # underkant av siste linje

def make_arrow_design(p):
    """Tekst oeverst og en lang pil ned. For trykk paa ryggen ("region": "back", "arrow": true)."""
    lines = [l.strip().upper() for l in p['text'].split('|')]
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im); cap = 380
    y = draw_lines(d, lines, cap, 760, round(cap * 1.38)) + 330
    cx, half, wing, head, tip = W / 2, 125, 520, 560, H - 60
    d.polygon([(cx - half, y), (cx + half, y), (cx + half, tip - head), (cx + wing, tip - head), (cx, tip), (cx - wing, tip - head), (cx - half, tip - head)], fill=RED)
    im.save(os.path.join(ROOT, p['design']), optimize=False)

def make_spread_design(p):
    """To ord paa samme linje, ett over hver side av brystet ("spread": true). Proevd paa modellbildet 27. desember 2026."""
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im); f = font_for_cap(CAP2); y = 1480 - f.getbbox('H')[1]
    for word, cx in zip(p['text'].upper().split('|'), (W / 2 - 960, W / 2 + 960)):
        d.text((cx - d.textlength(word, font=f) / 2, y), word, font=f, fill=RED)
    im.save(os.path.join(ROOT, p['design']), optimize=False)

def make_design(p):
    if p.get('arrow'): return make_arrow_design(p)
    if p.get('spread'): return make_spread_design(p)
    lines = [l.strip().upper() for l in p['text'].split('|')]
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    # Ikke noe merkenavn paa brystet. Sebastian 18. desember 2026: det skal ikke ta fokus fra teksten.
    # en linje faar krympe til den passer, men ikke under 270 i bokstavhoyde: da deles den i to
    one = len(lines) == 1 and d.textlength(lines[0], font=font_for_cap(270)) <= MAXW
    if one: bottom = draw_lines(d, lines, CAP1, TOP - 4, 0)
    else:
        if len(lines) == 1:   # for lang for en linje: del paa midten
            w = lines[0].split(); k = min(range(1, len(w)), key=lambda i: abs(len(' '.join(w[:i])) - len(' '.join(w[i:]))))
            lines = [' '.join(w[:k]), ' '.join(w[k:])]
        bottom = draw_lines(d, lines, CAP2, TOP, PITCH2)
    if p.get('small'):
        sf = font_for_cap(118); s = p['small'].upper(); sw = d.textlength(s, font=sf)
        d.text(((W - sw) / 2, bottom + 150 - sf.getbbox('H')[1]), s, font=sf, fill=RED)
    im.save(os.path.join(ROOT, p['design']), optimize=False)

def on_white(path):
    im = Image.open(path).convert('RGBA'); bg = Image.new('RGBA', im.size, WHITE + (255,)); bg.alpha_composite(im)
    return bg.convert('RGB')

def scaled(raw, s):
    return raw.resize((round(raw.width * s), round(raw.height * s)), Image.LANCZOS)

def printed_on_back(key):
    return any(p['key'] == key and p.get('region') == 'back' for p in json.load(open(f'{ROOT}/fourthwall.json'))['products'])

def model_photos(key):
    """Modellbildene: de to forste av plass 3, 4 og 6 som er ekte bilder. Fourthwall blander dem med utklipte skjorter uten bakgrunn."""
    names = iter(('m1', 'm2'))
    # Med trykk paa ryggen er rekkefolgen en annen: 2 er hele personen bakfra, 1 er naert bakfra.
    for n in ((2, 1) if printed_on_back(key) else (3, 4, 6)):
        src = f'{ROOT}/images/fw-raw/{key}-{n}.webp'
        if not os.path.exists(src): continue
        ph = Image.open(src)
        if ph.mode == 'RGBA' and (np.array(ph)[:, :, 3] < 250).mean() > 0.05: continue
        m = next(names, None)
        if not m: break
        ph.convert('RGB').resize((900, 1200), Image.LANCZOS).save(f'{ROOT}/images/fw/{key}-{m}.webp', quality=82)

def make_images(key, mate=None, single=False):
    """Butikkbilder fra Fourthwalls bilder (images/fw-raw/<key>-0/4/6.webp). Maalene er de samme som for de forste skjortene."""
    raw = on_white(f'{ROOT}/images/fw-raw/{key}-0.webp')
    out = Image.new('RGB', (1000, 1000), WHITE); out.paste(scaled(raw, 0.5844), (51, -111)); out.save(f'{ROOT}/images/fw/{key}-0.webp', quality=86)
    model_photos(key)
    name = key
    raw.crop((311, 343, 1232, 1264)).save(f'{ROOT}/images/crop/{name}.webp', quality=86)
    share = Image.new('RGB', (1200, 630), WHITE)
    if mate:
        a_key, b_key = (key, mate) if key.endswith('_a') else (mate, key)
        ra, rb = on_white(f'{ROOT}/images/fw-raw/{a_key}-0.webp'), on_white(f'{ROOT}/images/fw-raw/{b_key}-0.webp')
        share.paste(scaled(ra, 0.35), (31, -52)); share.paste(scaled(rb, 0.35), (631, -52))
        if key.endswith('_a'):
            pair = Image.new('RGB', (1000, 1000), WHITE)
            a = Image.open(f'{ROOT}/images/fw-raw/{a_key}-0.webp').convert('RGBA'); b = Image.open(f'{ROOT}/images/fw-raw/{b_key}-0.webp').convert('RGBA')
            pair.paste(scaled(a, 0.3835), (26, -62), scaled(a, 0.3835)); pair.paste(scaled(b, 0.3835), (386, 258), scaled(b, 0.3835))
            pair.save(f'{ROOT}/images/pair/{key[:-2]}.webp', quality=86)
    else:
        share.paste(scaled(raw, 0.3613), (323, -65))
    share.save(f'{ROOT}/images/share/{name}.jpg', quality=88)

def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    cfg = json.load(open(f'{ROOT}/fourthwall.json')); prods = cfg['products']
    if cmd == 'design':
        for p in prods:
            if p.get('text') and not os.path.exists(os.path.join(ROOT, p['design'])): make_design(p); print('design', p['design'])
    elif cmd == 'bilder':
        keys = {p['key'] for p in prods}
        for p in prods:
            k = p['key']
            if not os.path.exists(f'{ROOT}/images/fw-raw/{k}-0.webp') or os.path.exists(f'{ROOT}/images/fw/{k}-0.webp'): continue
            mate = p.get('mate') or ((k[:-1] + ('b' if k.endswith('a') else 'a')) if k[-2:] in ('_a', '_b') and (k[:-1] + ('b' if k.endswith('a') else 'a')) in keys else None)
            if mate and not os.path.exists(f'{ROOT}/images/fw-raw/{mate}-0.webp'): print('venter paa', mate); continue
            make_images(k, mate, single=not mate); print('bilder', k)
    elif cmd == 'modell':   # lag modellbildene paa nytt for skjortene som har "text"
        for p in prods:
            if p.get('text') and os.path.exists(f"{ROOT}/images/fw-raw/{p['key']}-0.webp"): model_photos(p['key']); print('modell', p['key'])
    elif cmd == 'vis':
        blank = Image.open(f'{ROOT}/images/fw-raw/bedok_a-1.webp').convert('RGBA')   # ryggen: en skjorte uten trykk
        new = [p for p in prods if p.get('text')]
        cell = (614, 620); cols = 4; rows = (len(new) + cols - 1) // cols
        sheet = Image.new('RGB', (cols * cell[0], rows * cell[1]), WHITE)
        for i, p in enumerate(new):
            s = blank.copy(); d = Image.open(os.path.join(ROOT, p['design'])).convert('RGBA')
            d = d.resize((round(W * 0.1685), round(H * 0.1685)), Image.LANCZOS); s.alpha_composite(d, (465, 554))
            bg = Image.new('RGBA', s.size, (236, 236, 238, 255)); bg.alpha_composite(s)
            sheet.paste(bg.convert('RGB').crop((0, 290, 1536, 1840)).resize((614, 620), Image.LANCZOS), ((i % cols) * cell[0], (i // cols) * cell[1]))
        sheet.save('/tmp/skjorter-vis.png'); print('/tmp/skjorter-vis.png', sheet.size)
    else:
        print(__doc__)

if __name__ == '__main__': main()
