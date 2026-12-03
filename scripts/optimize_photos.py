#!/usr/bin/env python3
"""
Tối ưu ảnh cưới cho web: tạo ảnh lớn (assets/photos) và ảnh nhỏ (assets/thumbs).

  pip install pillow
  python scripts/optimize_photos.py "D:/duong-dan/thu-muc-anh-goc"
  python scripts/optimize_photos.py "D:/anh" --keep-names     # giữ nguyên tên file
  python scripts/optimize_photos.py "D:/anh" --start 23       # đánh số tiếp từ 23.jpg

Mặc định ảnh được đánh số 01.jpg, 02.jpg… theo thứ tự tên file gốc.
Sau khi chạy, thêm tên file vào photos.album trong config.js.
"""
import argparse
import sys
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Cần cài Pillow:  pip install pillow")

ROOT = Path(__file__).resolve().parent.parent
EXTS = {".jpg", ".jpeg", ".png", ".webp", ".heic"}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("source", type=Path, help="thư mục chứa ảnh gốc")
    ap.add_argument("--big", type=int, default=1800, help="cạnh dài ảnh lớn (px)")
    ap.add_argument("--thumb", type=int, default=900, help="cạnh dài ảnh nhỏ (px)")
    ap.add_argument("--quality", type=int, default=84)
    ap.add_argument("--keep-names", action="store_true")
    ap.add_argument("--start", type=int, default=1)
    a = ap.parse_args()

    files = sorted(p for p in a.source.iterdir() if p.suffix.lower() in EXTS)
    if not files:
        sys.exit(f"Không tìm thấy ảnh trong {a.source}")
    out_big, out_th = ROOT / "assets/photos", ROOT / "assets/thumbs"
    out_big.mkdir(parents=True, exist_ok=True)
    out_th.mkdir(parents=True, exist_ok=True)

    names = []
    for i, f in enumerate(files, a.start):
        name = f"{f.stem}.jpg" if a.keep_names else f"{i:02d}.jpg"
        im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
        for size, folder, q in ((a.big, out_big, a.quality), (a.thumb, out_th, a.quality - 4)):
            c = im.copy()
            c.thumbnail((size, size), Image.LANCZOS)
            c.save(folder / name, quality=q, optimize=True, progressive=True)
        names.append(name)
        print(f"  ✓ {f.name} → {name}")
    print("\nDán vào photos.album trong config.js:\n")
    print("  " + ", ".join(f'"{n}"' for n in names))


if __name__ == "__main__":
    main()
