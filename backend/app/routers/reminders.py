"""Decides who needs a reminder and stores what they answered."""
import os
import secrets
from datetime import timedelta
from typing import Literal

from fastapi import APIRouter, Depends, Header, HTTPException
from pydantic import BaseModel

from app.db import add_event, connect, hash_token, my_box, today
from app.estimate import estimate
from app.push import is_push_service, send_reminder

router = APIRouter()


def level(box):
    return estimate(box["capacity"], box["needles_per_week"], box["started_on"],
                    today(), box["full_now"])


@router.get("/reminders/status")
def status(box=Depends(my_box)):
    return level(box)


@router.post("/reminders/full-now")
def full_now(box=Depends(my_box)):
    with connect() as conn:
        conn.execute("UPDATE boxes SET full_now = true WHERE code = %s", (box["code"],))
    return {"ok": True}


@router.post("/reminders/tomorrow")
def remind_tomorrow(box=Depends(my_box)):
    with connect() as conn:
        conn.execute(
            "UPDATE boxes SET remind_on = %s, remind_done = false WHERE code = %s",
            (today() + timedelta(days=1), box["code"]))
    return {"ok": True}


@router.post("/reminders/returned")
def i_returned_it(box=Depends(my_box)):
    """Stops the reminders. Only the pharmacy can mark the box as received."""
    with connect() as conn:
        conn.execute("UPDATE boxes SET remind_done = true WHERE code = %s", (box["code"],))
        if not box["remind_done"]:
            add_event(conn, box["code"], "user_says_returned")
    return {"ok": True}


@router.post("/reminders/run")
def run_reminders(x_cron_secret: str = Header(default="")):
    """GitHub calls this every morning. The secret keeps strangers out."""
    secret = os.getenv("CRON_SECRET", "")
    if not secret or not secrets.compare_digest(x_cron_secret.encode(), secret.encode()):
        raise HTTPException(403, "Wrong secret")
    phones = 0
    with connect() as conn:
        boxes = conn.execute(
            """SELECT * FROM boxes WHERE status = 'given' AND NOT remind_done
               AND (remind_on IS NULL OR remind_on <= %s)""", (today(),)).fetchall()
        due = [box for box in boxes if level(box)["due"]]
        for box in due:
            phones += send_reminder(conn, box["code"])
            # If nobody answers, remind again after 3 days, not every day.
            conn.execute("UPDATE boxes SET remind_on = %s WHERE code = %s",
                         (today() + timedelta(days=3), box["code"]))
    return {"boxes_due": len(due), "phones_reached": phones}


class Keys(BaseModel):
    p256dh: str
    auth: str


class PhoneRequest(BaseModel):
    endpoint: str
    keys: Keys
    lang: Literal["en", "kn"]


def save_phone(box_code, role, phone):
    if not is_push_service(phone.endpoint):
        raise HTTPException(400, "Unknown notification service")
    with connect() as conn:
        if role == "helper":  # one family helper only, so the newest one stays
            conn.execute("DELETE FROM push_phones WHERE box_code = %s AND role = 'helper'",
                         (box_code,))
        conn.execute(
            """INSERT INTO push_phones (endpoint, box_code, role, lang, p256dh, auth)
               VALUES (%s, %s, %s, %s, %s, %s)
               ON CONFLICT (endpoint) DO UPDATE SET box_code = EXCLUDED.box_code,
               role = EXCLUDED.role, lang = EXCLUDED.lang,
               p256dh = EXCLUDED.p256dh, auth = EXCLUDED.auth""",
            (phone.endpoint, box_code, role, phone.lang, phone.keys.p256dh, phone.keys.auth))
    return {"ok": True}


@router.get("/push/key")
def push_key():
    return {"key": os.getenv("VAPID_PUBLIC_KEY", "")}


@router.post("/push/me")
def remind_me(phone: PhoneRequest, box=Depends(my_box)):
    return save_phone(box["code"], "owner", phone)


@router.post("/helper/invite")
def invite_helper(box=Depends(my_box)):
    """Makes a private link. A new link cancels the old one."""
    token = secrets.token_urlsafe(16)
    with connect() as conn:
        conn.execute("UPDATE boxes SET helper_hash = %s WHERE code = %s",
                     (hash_token(token), box["code"]))
    return {"token": token}


@router.post("/helper/{token}/join")
def join_as_helper(token: str, phone: PhoneRequest):
    with connect() as conn:
        box = conn.execute("SELECT code FROM boxes WHERE helper_hash = %s",
                           (hash_token(token),)).fetchone()
    if box is None:
        raise HTTPException(404, "This link has expired")
    return save_phone(box["code"], "helper", phone)


@router.post("/helper/stop")
def stop_helper(box=Depends(my_box)):
    with connect() as conn:
        conn.execute("UPDATE boxes SET helper_hash = NULL WHERE code = %s", (box["code"],))
        conn.execute("DELETE FROM push_phones WHERE box_code = %s AND role = 'helper'",
                     (box["code"],))
    return {"ok": True}
