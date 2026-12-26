"""The return shops and the box trail."""
import json
from pathlib import Path

from fastapi import APIRouter, Depends

from app.db import connect, my_box

router = APIRouter()
SHOPS = json.loads(
    (Path(__file__).parents[1] / "shops.json").read_text(encoding="utf-8"))


@router.get("/shops")
def shops():
    return SHOPS


@router.get("/trail")
def trail(box=Depends(my_box)):
    with connect() as conn:
        return conn.execute(
            "SELECT event, shop_id, at FROM box_events WHERE box_code = %s ORDER BY id",
            (box["code"],)).fetchall()
