"""Database helpers that every router uses."""
import hashlib
import os
from datetime import datetime, timedelta, timezone
from pathlib import Path

import psycopg
from dotenv import load_dotenv
from fastapi import Header, HTTPException
from psycopg.rows import dict_row

load_dotenv(Path(__file__).parent.parent / ".env")

INDIA = timezone(timedelta(hours=5, minutes=30))


def today():
    """Today's date in India, wherever the server runs."""
    return datetime.now(INDIA).date()


def connect():
    """Open the database. Use it as: with connect() as conn"""
    url = os.getenv("DATABASE_URL")
    if not url:
        raise RuntimeError("DATABASE_URL is missing from backend/.env")
    return psycopg.connect(url, row_factory=dict_row)


def create_tables():
    """Run every file in app/sql, in name order."""
    with connect() as conn:
        for file in sorted((Path(__file__).parent / "sql").glob("*.sql")):
            conn.execute(file.read_text(encoding="utf-8"))


def add_event(conn, box_code, event, shop_id=None):
    """Write one line in the box trail."""
    conn.execute(
        "INSERT INTO box_events (box_code, event, shop_id) VALUES (%s, %s, %s)",
        (box_code, event, shop_id),
    )


def hash_token(token):
    return hashlib.sha256(token.encode()).hexdigest()


def my_box(x_box_token: str = Header(default="")):
    """Find the box that belongs to this phone. Routers use Depends(my_box)."""
    with connect() as conn:
        box = conn.execute(
            "SELECT * FROM boxes WHERE token_hash = %s", (hash_token(x_box_token),)
        ).fetchone()
    if box is None:
        raise HTTPException(401, "No box is linked to this phone")
    return box
