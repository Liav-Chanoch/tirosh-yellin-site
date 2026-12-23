"""Shrink photos uploaded through the editor: at most 1600px, upright, sRGB, no metadata (phones store the location)."""
import io
import sys
from pathlib import Path

from PIL import Image, ImageCms, ImageOps

LONGEST = 1600
FORMATS = {".jpg": "JPEG", ".jpeg": "JPEG", ".png": "PNG", ".webp": "WEBP"}

for path in sorted(Path(sys.argv[1]).rglob("*")):
    fmt = FORMATS.get(path.suffix.lower())
    if not fmt:
        continue
    try:
        with Image.open(path) as im:
            if max(im.size) <= LONGEST and not im.getexif():
                continue
            profile = im.info.get("icc_profile")
            im = ImageOps.exif_transpose(im)
            if im.mode not in ("RGB", "RGBA"):
                im = im.convert("RGBA" if fmt != "JPEG" and "transparency" in im.info else "RGB")
                profile = None
            if fmt == "JPEG":
                im = im.convert("RGB")
            if profile:
                try:
                    im = ImageCms.profileToProfile(im, ImageCms.ImageCmsProfile(io.BytesIO(profile)), ImageCms.createProfile("sRGB"))
                except ImageCms.PyCMSError:
                    pass
            im.thumbnail((LONGEST, LONGEST), Image.LANCZOS)
            im.info.clear()
            before = path.stat().st_size
            im.save(path, fmt, **({} if fmt == "PNG" else {"quality": 84}))
            print(f"{path}: {before // 1024} KB -> {path.stat().st_size // 1024} KB, {im.size}")
    except OSError as e:   # one unreadable file must not hold back the others
        print(f"::warning::{path}: {e}")
