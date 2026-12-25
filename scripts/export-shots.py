"""Turns the raw captures in .shots/ into the web pictures under static/shots/.

    python scripts/export-shots.py            every capture
    python scripts/export-shots.py jobs job   only these

Needs Pillow. Sizes must match SHOT_SIZES in src/lib/shots.ts: the pages ask for
these exact files. Pictures that no capture replaces are left alone.
"""

from __future__ import annotations

import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / ".shots"
OUT = ROOT / "static" / "shots"

# Full size, then the narrower copies.
SIZES = {
    "desktop": ((1920, 1200), (1120, 800, 640)),
    "phone": ((780, 1560), (390,)),
}
QUALITY = 82


def export(src: Path) -> str:
    device = src.stem.split("-")[0]
    full, smaller = SIZES[device]
    dest = OUT / src.parent.name
    dest.mkdir(parents=True, exist_ok=True)
    with Image.open(src) as raw:
        picture = raw.convert("RGB")
    if picture.size != full:
        raise SystemExit(f"{src} is {picture.size}, not {full}. Take it again.")
    picture.save(dest / f"{src.stem}.webp", quality=QUALITY, method=6)
    for width in smaller:
        height = round(picture.height * width / picture.width)
        small = picture.resize((width, height), Image.Resampling.LANCZOS)
        small.save(dest / f"{src.stem}-{width}.webp", quality=QUALITY, method=6)
    return f"{src.parent.name}/{src.stem}"


def main() -> None:
    wanted = set(sys.argv[1:])
    captures = [p for p in sorted(SRC.glob("*/*.png")) if not wanted or p.parent.name in wanted]
    if not captures:
        raise SystemExit("Nothing in .shots/. Run scripts/capture-shots.mjs first.")
    with ThreadPoolExecutor() as pool:
        done = list(pool.map(export, captures))
    print(f"{len(done)} captures exported to {OUT.relative_to(ROOT).as_posix()}")


if __name__ == "__main__":
    main()
