"""Decode real screenshot pixels in an isolated helper. One result per input file."""
import hashlib
import json
import sys
from PIL import Image

def inspect(path):
    try:
        with Image.open(path, formats=["JPEG", "PNG", "WEBP"]) as image:
            if image.width * image.height > 32000000 or getattr(image, "n_frames", 1) != 1:
                raise ValueError("Require one still frame up to 32 MP")
            image.verify()
        with Image.open(path, formats=["JPEG", "PNG", "WEBP"]) as image:
            image.load()
            rgb = image.convert("RGBA")
            if rgb.getextrema()[3][1] == 0 or all(lo == hi for lo, hi in rgb.getextrema()):
                raise ValueError("Empty or flat image")
            digest = hashlib.sha256(rgb.tobytes()).hexdigest()
            return dict(width=image.width, height=image.height, pixels=digest)
    except (OSError, ValueError, SyntaxError, Image.DecompressionBombError) as exc:
        return dict(error=str(exc)[:180])

if __name__ == "__main__":
    print(json.dumps([inspect(path) for path in json.load(sys.stdin)]))
