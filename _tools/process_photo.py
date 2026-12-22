#!/usr/bin/env python3
"""Prepare one photo for the website.

    python3 -I _tools/process_photo.py <input-photo> <output-name.jpg> [--force]

- Reads JPG, PNG, WEBP and iPhone HEIC/HEIF (HEIC via ImageMagick's `convert`).
- Rotates it upright (phones store rotation separately).
- Shrinks it so the longest side is at most 1600px (never enlarges).
- Saves it as photos/<output-name.jpg> (JPEG, quality 85) with ALL metadata removed,
  including GPS location, phone model and date.
- Refuses to overwrite an existing file unless --force is given.
"""
import os
import re
import subprocess
import sys
import tempfile

from PIL import Image, ImageOps

MAX_SIDE = 1600
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PHOTOS = os.path.join(ROOT, "photos")


def fail(msg):
    print("ERROR:", msg)
    sys.exit(1)


def load(path):
    ext = os.path.splitext(path)[1].lower()
    if ext in (".heic", ".heif"):
        tmp = tempfile.NamedTemporaryFile(suffix=".png", delete=False).name
        try:
            subprocess.run(["convert", path, "-auto-orient", tmp], check=True, capture_output=True)
        except (OSError, subprocess.CalledProcessError) as e:
            fail(f"could not convert HEIC ({e}). Ask for a JPG export instead.")
        img = Image.open(tmp)
        img.load()
        os.unlink(tmp)
        return img
    img = Image.open(path)
    return ImageOps.exif_transpose(img)  # upright, based on the phone's rotation flag


def main():
    args = [a for a in sys.argv[1:] if a != "--force"]
    force = "--force" in sys.argv
    if len(args) != 2:
        fail(__doc__)
    src, name = args
    if not os.path.isfile(src):
        fail(f"input not found: {src}")
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*\.jpg", name):
        fail(f"bad output name '{name}': use lowercase letters, digits and hyphens, ending in .jpg")
    out = os.path.join(PHOTOS, name)
    if os.path.exists(out) and not force:
        fail(f"photos/{name} already exists (pick another name, or pass --force to replace it)")

    img = load(src).convert("RGB")
    before = img.size
    img.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
    img.save(out, "JPEG", quality=85, optimize=True, progressive=True)  # no exif= -> metadata stripped

    w, h = img.size
    shape = "landscape" if w > h * 1.05 else "portrait" if h > w * 1.05 else "square"
    kb = os.path.getsize(out) // 1024
    print(f"OK photos/{name}  {before[0]}x{before[1]} -> {w}x{h}  {shape}  {kb} KB  (metadata removed)")


if __name__ == "__main__":
    main()
