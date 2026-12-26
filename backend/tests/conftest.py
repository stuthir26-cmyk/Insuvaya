"""Shared test tools: a test server and a throwaway box."""
import secrets

import pytest
from fastapi.testclient import TestClient

from app.db import connect
from app.main import app


@pytest.fixture(scope="session")
def client():
    with TestClient(app) as test_client:
        yield test_client


@pytest.fixture
def new_box(client):
    """A box that nobody has linked yet. It is deleted after the test."""
    code = "TEST" + secrets.token_hex(4).upper()
    with connect() as conn:
        conn.execute("INSERT INTO boxes (code) VALUES (%s)", (code,))
    yield code
    with connect() as conn:
        conn.execute("DELETE FROM boxes WHERE code = %s", (code,))


@pytest.fixture
def phone(client, new_box):
    """The headers of a phone that has linked the box, at 14 needles a week."""
    reply = client.post(f"/api/boxes/{new_box}/link", json={"needles_per_week": 14})
    return {"X-Box-Token": reply.json()["token"]}
