#!/usr/bin/env python3
"""Reduce las imágenes públicas a tamaños razonables para móvil.

Convierte la galería y las ilustraciones a WebP, elimina los HEIC duplicados
de fotos que ya tienen versión JPG/WebP y deja miniatura.png como PNG para
la vista previa al compartir. Es idempotente: si ya está optimizado, no toca
nada.
"""

from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "data" / "public"
GALLERY = ROOT / "data" / "gallery"
LEGACY_GALLERY = PUBLIC / "nosotros"

ROOT_IMAGES = {
    "emoticono bus.png": ("emoticono-bus.webp", 900, 85),
    "emoticono chiscon.png": ("emoticono-chiscon.webp", 900, 85),
    "emoticono parking.png": ("emoticono-parking.webp", 900, 85),
    "emoticono traje.png": ("emoticono-traje.webp", 900, 85),
    "etxemendi.png": ("etxemendi.webp", 1600, 82),
    "portada.png": ("portada.webp", 1400, 82),
    "timeline.png": ("timeline.webp", 1600, 90),
}


def save_webp(source: Path, target: Path, max_side: int, quality: int) -> None:
    with Image.open(source) as image:
        image = ImageOps.exif_transpose(image)
        image.thumbnail((max_side, max_side), Image.LANCZOS)
        if image.mode not in ("RGB", "RGBA"):
            image = image.convert("RGBA" if "transparency" in image.info else "RGB")
        image.save(target, "WEBP", quality=quality, method=6)


def optimize_gallery() -> None:
    # La galería vive fuera de publicDir: si estuviera dentro, Vite copiaría
    # cada foto dos veces en dist (una pública y otra como asset importado).
    GALLERY.mkdir(parents=True, exist_ok=True)
    sources = []
    if LEGACY_GALLERY.exists():
        sources.extend(sorted(LEGACY_GALLERY.iterdir()))
    sources.extend(sorted(GALLERY.iterdir()))

    for source in sources:
        if source.suffix.lower() in {".jpg", ".jpeg"}:
            target = GALLERY / f"{source.stem}.webp"
            save_webp(source, target, 1600, 82)
            source.unlink()
            print(f"{source.name} -> data/gallery/{target.name}")
        elif source.parent == LEGACY_GALLERY and source.suffix.lower() == ".webp":
            source.replace(GALLERY / source.name)
            print(f"{source.name} -> data/gallery/{source.name}")

    for folder in (LEGACY_GALLERY, GALLERY):
        if not folder.exists():
            continue
        for source in sorted(folder.glob("*.HEIC")):
            if (GALLERY / f"{source.stem}.webp").exists():
                source.unlink()
                print(f"eliminado duplicado {source.name}")
    if LEGACY_GALLERY.exists() and not any(LEGACY_GALLERY.iterdir()):
        LEGACY_GALLERY.rmdir()


def optimize_root() -> None:
    for source_name, (target_name, max_side, quality) in ROOT_IMAGES.items():
        source = PUBLIC / source_name
        if source.exists():
            save_webp(source, PUBLIC / target_name, max_side, quality)
            source.unlink()
            print(f"{source_name} -> {target_name}")

    thumbnail = PUBLIC / "miniatura.png"
    if thumbnail.exists():
        with Image.open(thumbnail) as image:
            image = ImageOps.exif_transpose(image)
            if max(image.size) > 1200:
                image.thumbnail((1200, 1200), Image.LANCZOS)
                image.save(thumbnail, "PNG", optimize=True)
                print("miniatura.png redimensionada a 1200 px")


if __name__ == "__main__":
    optimize_gallery()
    optimize_root()
