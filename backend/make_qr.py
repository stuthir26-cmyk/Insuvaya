"""Makes new boxes and their QR labels. Run: python make_qr.py 5"""
import os
import secrets
import sys
from pathlib import Path

import qrcode
from PIL import Image, ImageDraw, ImageFont

from app.db import connect, create_tables

LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"  # no 0, O, 1, I or L
count = int(sys.argv[1]) if len(sys.argv) > 1 else 1
folder = Path(__file__).parent / "qr_labels"
folder.mkdir(exist_ok=True)
create_tables()

for _ in range(count):
    code = "".join(secrets.choice(LETTERS) for _ in range(8))
    with connect() as conn:
        conn.execute("INSERT INTO boxes (code) VALUES (%s)", (code,))
    link = f"{os.environ['PUBLIC_URL'].rstrip('/')}/b/{code}"
    qr = qrcode.make(link, box_size=12).convert("RGB")
    label = Image.new("RGB", (qr.width, qr.height + 60), "white")
    label.paste(qr, (0, 0))
    ImageDraw.Draw(label).text(
        (qr.width / 2, qr.height + 15), f"Insuvaya {code}", fill="black",
        font=ImageFont.load_default(size=32), anchor="mm")
    label.save(folder / f"{code}.png")
    print(code, link)
