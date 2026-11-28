# Convert a PNG screenshot to JPEG under the 256 KiB cap (dev tooling).
import sys
from PIL import Image

src, dst = sys.argv[1], sys.argv[2]
img = Image.open(src).convert('RGB')
# Headless Chrome screenshots the whole 888px window; the game viewport is the
# top 800 rows, so crop the 88px browser strip off the bottom.
if img.size[1] > 800:
    img = img.crop((0, 0, img.size[0], 800))
quality = 85
img.save(dst, 'JPEG', quality=quality)
import os
while os.path.getsize(dst) > 250 * 1024 and quality > 40:
    quality -= 10
    img.save(dst, 'JPEG', quality=quality)
print(dst, os.path.getsize(dst), 'bytes, quality', quality)
