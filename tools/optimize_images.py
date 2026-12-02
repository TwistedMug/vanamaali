#!/usr/bin/env python3
"""
Optimize photos for the website.

For every .jpg / .jpeg / .png in images/gallery, images/hero and images/
(portrait), this script:
  1. Resizes so the longest side is at most MAX_SIDE pixels.
  2. Fixes phone-camera rotation (EXIF).
  3. Saves a compressed  <name>.jpg  (fallback for old browsers)
     and a                <name>.webp (small, modern format).
  4. Prints the width/height to paste into js/gallery-data.js.

Original files are moved to  originals/  (not uploaded to GitHub — see .gitignore).

Usage (from the project folder):
    pip install Pillow
    python3 tools/optimize_images.py
"""
from pathlib import Path
import shutil
from PIL import Image, ImageOps

MAX_SIDE = 1600      # pixels; big enough for the lightbox, small enough to load fast
JPG_QUALITY = 82
WEBP_QUALITY = 80

ROOT = Path(__file__).resolve().parent.parent
FOLDERS = [ROOT / "images" / "gallery", ROOT / "images" / "hero", ROOT / "images"]
ORIGINALS = ROOT / "originals"


def process(path: Path) -> None:
    out_jpg = path.with_suffix(".jpg")
    out_webp = path.with_suffix(".webp")

    # Skip files that were already processed (webp exists and is newer)
    if out_webp.exists() and out_webp.stat().st_mtime >= path.stat().st_mtime and path.suffix.lower() == ".jpg":
        return

    with Image.open(path) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        im.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
        w, h = im.size

        # Keep the untouched original outside the site
        ORIGINALS.mkdir(exist_ok=True)
        shutil.copy2(path, ORIGINALS / path.name)

        im.save(out_jpg, "JPEG", quality=JPG_QUALITY, optimize=True, progressive=True)
        im.save(out_webp, "WEBP", quality=WEBP_QUALITY, method=6)

    if path.suffix.lower() != ".jpg":
        path.unlink()  # remove .jpeg/.png source after converting

    rel = out_jpg.relative_to(ROOT).with_suffix("")
    print(f'  src: "{rel.as_posix()}", w: {w}, h: {h}')


def main() -> None:
    print("Optimizing images…")
    for folder in FOLDERS:
        if not folder.exists():
            continue
        for p in sorted(folder.iterdir()):
            if p.is_file() and p.suffix.lower() in {".jpg", ".jpeg", ".png"} and p.name not in {"og-image.jpg", "apple-touch-icon.png"}:
                process(p)
    print("Done. Paste the src/w/h values into js/gallery-data.js.")


if __name__ == "__main__":
    main()
