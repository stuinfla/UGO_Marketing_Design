#!/usr/bin/env python3
"""Put a photo, or bands of colour, inside a U-GO profile silhouette and save one PNG.

The result is an ordinary transparent image, so it looks the same in a deck, a PDF,
a web page and a PowerPoint export. Needs Pillow (pip install pillow).

  A photo inside the profile:
    python3 silhouette.py --profile p03.png --photo cover.jpg --out cover-silhouette.png
    (optional: --focus 0.5,0.4  = where the subject is in the photo, x,y from 0 to 1)

  Bands of colour inside the profile (for two or three figures in a series):
    python3 silhouette.py --profile p01.png --bands 80deba,ffa3e5,94b2ff --out bands.png
    (bands run top to bottom; --splits 0.42,0.68 sets where they change, 0 to 1)

The profile files are assets/profiles/p01.png to p05.png in the U-GO design system.
Output is 1400x1400. Put text over it in the layout, never inside the image.
"""
import argparse
from PIL import Image

def main():
    a = argparse.ArgumentParser()
    a.add_argument('--profile', required=True)
    a.add_argument('--photo')
    a.add_argument('--bands')
    a.add_argument('--splits')
    a.add_argument('--focus', default='0.5,0.45')
    a.add_argument('--out', required=True)
    a.add_argument('--size', type=int, default=1400)
    o = a.parse_args()
    S = o.size
    prof = Image.open(o.profile).convert('RGBA').resize((S, S), Image.LANCZOS)
    alpha = prof.getchannel('A')
    box = alpha.getbbox() or (0, 0, S, S)
    if o.photo:
        ph = Image.open(o.photo).convert('RGB')
        bw, bh = box[2] - box[0], box[3] - box[1]
        k = max(bw / ph.width, bh / ph.height)
        ph = ph.resize((max(1, round(ph.width * k)), max(1, round(ph.height * k))), Image.LANCZOS)
        fx, fy = [float(v) for v in o.focus.split(',')]
        left = min(max(round(ph.width * fx - bw / 2), 0), ph.width - bw)
        top = min(max(round(ph.height * fy - bh / 2), 0), ph.height - bh)
        fill = Image.new('RGB', (S, S), (241, 241, 236))
        fill.paste(ph.crop((left, top, left + bw, top + bh)), (box[0], box[1]))
    elif o.bands:
        cols = [tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) for h in o.bands.replace('#', '').split(',')]
        n = len(cols)
        cuts = [float(v) for v in o.splits.split(',')] if o.splits else [(i + 1) / n for i in range(n - 1)]
        edges = [box[1]] + [round(box[1] + c * (box[3] - box[1])) for c in cuts] + [box[3]]
        fill = Image.new('RGB', (S, S), cols[-1])
        for i, c in enumerate(cols):
            fill.paste(Image.new('RGB', (S, max(1, edges[i + 1] - edges[i])), c), (0, edges[i]))
    else:
        raise SystemExit('Give --photo or --bands')
    out = fill.convert('RGBA')
    out.putalpha(alpha)
    out.save(o.out)
    print('saved', o.out, 'profile box', box)

if __name__ == '__main__':
    main()
