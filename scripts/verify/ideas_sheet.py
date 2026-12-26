"""Contact sheet: cut tall screenshots into columns. uv run --with pillow python scripts/verify/ideas_sheet.py out.png a.png [b.png ...]"""
import sys
from PIL import Image
H = 1700
cols = []
for f in sys.argv[2:]:
    im = Image.open(f).convert('RGB')
    if im.width > 1000: im = im.crop((150, 0, 1230, im.height))
    cols += [im.crop((0, y, im.width, min(y + H, im.height))) for y in range(0, im.height, H)]
W = sum(c.width + 12 for c in cols); sheet = Image.new('RGB', (W, H), '#888'); x = 0
for c in cols: sheet.paste(c, (x, 0)); x += c.width + 12
sheet.save(sys.argv[1])
