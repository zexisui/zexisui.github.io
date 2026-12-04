from pathlib import Path
from PIL import Image, ImageOps
from pillow_heif import register_heif_opener
import hashlib
import json

register_heif_opener()

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "assets" / "Gallery"
OUTPUT = ROOT / "assets" / "gallery-web"

OUTPUT.mkdir(parents=True, exist_ok=True)

formats = {".heic", ".heif", ".jpg", ".jpeg", ".png", ".webp"}
photos = []
errors = []

for folder in sorted(SOURCE.iterdir()):
    if not folder.is_dir() or folder.name.startswith("."):
        continue

    for file in sorted(folder.rglob("*")):
        if not file.is_file() or file.suffix.lower() not in formats:
            continue

        try:
            key = hashlib.sha256(
                str(file.relative_to(SOURCE)).encode()
                + file.read_bytes()
            ).hexdigest()[:20]

            name = key + ".webp"
            target = OUTPUT / name

            with Image.open(file) as img:
                img = ImageOps.exif_transpose(img)
                img.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
                img = img.convert("RGB")

                clean = Image.new("RGB", img.size)
                clean.paste(img)
                clean.save(target, "WEBP", quality=85, method=6)

            photos.append({
                "src": "assets/gallery-web/" + name,
                "category": folder.name
            })

            print("Converted:", folder.name, file.name)

        except Exception as e:
            errors.append(str(file))
            print("Error:", file, e)

if errors:
    raise SystemExit("Some photos failed. Check errors before continuing.")

(ROOT / "gallery-data.js").write_text(
    "window.GALLERY_PHOTOS = "
    + json.dumps(photos, ensure_ascii=False, indent=2)
    + ";\n",
    encoding="utf-8"
)

print("\nGallery ready!")
print("Photos:", len(photos))
print("Categories:", len(set(p["category"] for p in photos)))
