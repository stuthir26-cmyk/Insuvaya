"""The pharmacy side: receive a box, give a discount, hand boxes over."""
import os
import secrets
import time

from fastapi import APIRouter, Depends, Header, HTTPException

from app.db import add_event, connect, my_box

router = APIRouter()
LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"  # easy to read aloud
wrong_tries = {}  # shop id -> times of recent wrong PINs


def shop(x_shop_id: str = Header(default=""), x_shop_pin: str = Header(default="")):
    """Checks the PIN. Five wrong tries lock the shop for ten minutes."""
    pins = dict(pair.strip().split(":")
                for pair in os.getenv("PHARMACY_PINS", "").split(",") if pair.strip())
    if x_shop_id not in pins:
        raise HTTPException(401, "Wrong shop or PIN")
    recent = [t for t in wrong_tries.get(x_shop_id, []) if time.time() - t < 600]
    if len(recent) >= 5:
        raise HTTPException(429, "Too many wrong PINs")
    if not secrets.compare_digest(x_shop_pin.encode(), pins[x_shop_id].encode()):
        wrong_tries[x_shop_id] = recent + [time.time()]
        raise HTTPException(401, "Wrong shop or PIN")
    wrong_tries.pop(x_shop_id, None)
    return x_shop_id


@router.get("/pharmacy/boxes")
def boxes_in_shop(shop_id=Depends(shop)):
    """Boxes this shop has received and the waste company has not collected."""
    with connect() as conn:
        rows = conn.execute(
            """SELECT b.code FROM boxes b JOIN box_events e ON e.box_code = b.code
               WHERE b.status = 'returned' AND e.event = 'returned' AND e.shop_id = %s
               ORDER BY e.id""", (shop_id,)).fetchall()
    return [row["code"] for row in rows]


@router.post("/pharmacy/boxes/{code}/receive")
def receive(code: str, shop_id=Depends(shop)):
    code = code.upper()
    discount = "".join(secrets.choice(LETTERS) for _ in range(6))
    with connect() as conn:
        # The status check makes sure one box can never earn two discounts.
        box = conn.execute(
            """UPDATE boxes SET status = 'returned'
               WHERE code = %s AND status = 'given' RETURNING code""", (code,)).fetchone()
        if box is None:
            known = conn.execute("SELECT status FROM boxes WHERE code = %s", (code,)).fetchone()
            raise HTTPException(409 if known else 404, "This box cannot be received")
        add_event(conn, code, "returned", shop_id)
        conn.execute("INSERT INTO discounts (code, box_code, shop_id) VALUES (%s, %s, %s)",
                     (discount, code, shop_id))
    return {"discount": discount}


@router.post("/pharmacy/collected")
def collected(shop_id=Depends(shop)):
    """The authorised waste company has taken every box in this shop."""
    with connect() as conn:
        rows = conn.execute(
            """UPDATE boxes SET status = 'collected' WHERE status = 'returned'
               AND code IN (SELECT box_code FROM box_events
                            WHERE event = 'returned' AND shop_id = %s)
               RETURNING code""", (shop_id,)).fetchall()
        for row in rows:
            add_event(conn, row["code"], "collected", shop_id)
    return {"count": len(rows)}


@router.post("/pharmacy/discounts/{code}/use")
def use_discount(code: str, shop_id=Depends(shop)):
    with connect() as conn:
        used = conn.execute(
            """UPDATE discounts SET used_at = now()
               WHERE code = %s AND shop_id = %s AND used_at IS NULL RETURNING code""",
            (code.upper(), shop_id)).fetchone()
    if used is None:
        raise HTTPException(404, "Code not found or already used")
    return {"ok": True}


@router.get("/my-discount")
def my_discount(box=Depends(my_box)):
    """Siri's My box screen shows this to the patient."""
    with connect() as conn:
        row = conn.execute("SELECT code, used_at FROM discounts WHERE box_code = %s",
                           (box["code"],)).fetchone()
    return {"code": row["code"], "used": row["used_at"] is not None} if row else {"code": None}
