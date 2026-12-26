"""Links a box to a phone. No name or phone number is asked for."""
import secrets

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field

from app.db import add_event, connect, hash_token, my_box, today

router = APIRouter()


class LinkRequest(BaseModel):
    needles_per_week: int = Field(ge=1, le=70)


@router.post("/boxes/{code}/link")
def link_box(code: str, body: LinkRequest):
    code = code.upper()
    token = secrets.token_urlsafe(24)
    with connect() as conn:
        # Only a new box can be linked, so a second phone cannot take it over.
        linked = conn.execute(
            """UPDATE boxes SET token_hash = %s, needles_per_week = %s,
                      started_on = %s, status = 'given'
               WHERE code = %s AND status = 'new' RETURNING code""",
            (hash_token(token), body.needles_per_week, today(), code),
        ).fetchone()
        if linked is None:
            known = conn.execute(
                "SELECT 1 FROM boxes WHERE code = %s", (code,)
            ).fetchone()
            if known:
                raise HTTPException(409, "This box is already linked")
            raise HTTPException(404, "Box not found")
        add_event(conn, code, "given")
    return {"code": code, "token": token}


@router.get("/my-box")
def read_my_box(box=Depends(my_box)):
    return {key: box[key] for key in
            ("code", "capacity", "needles_per_week", "started_on", "status")}
