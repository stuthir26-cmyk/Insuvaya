from datetime import date, timedelta

import pytest

from app import push
from app.db import connect, today
from app.estimate import estimate


@pytest.mark.parametrize("days, used, days_left, due", [
    (0, 0, 19, False),
    (17, 34, 2, False),
    (19, 38, 0, True),
    (90, 50, 0, True),
])
def test_estimate(days, used, days_left, due):
    start = date(2027, 1, 1)
    result = estimate(50, 14, start, start + timedelta(days=days))
    assert (result["used"], result["days_left"], result["due"]) == (used, days_left, due)


def fake_phone(name):
    return {"endpoint": f"https://fcm.googleapis.com/{name}", "lang": "kn",
            "keys": {"p256dh": "x", "auth": "y"}}


def test_reminder_reaches_owner_and_helper(client, phone, new_box, monkeypatch):
    sent = []
    monkeypatch.setattr(push, "webpush", lambda **options: sent.append(options))
    monkeypatch.setenv("CRON_SECRET", "test-secret")
    monkeypatch.setenv("VAPID_PRIVATE_KEY", "x")
    monkeypatch.setenv("VAPID_EMAIL", "x@example.com")

    assert client.post("/api/push/me", json=fake_phone(new_box), headers=phone).is_success
    token = client.post("/api/helper/invite", headers=phone).json()["token"]
    join = f"/api/helper/{token}/join"
    assert client.post(join, json=fake_phone(new_box + "-helper")).is_success

    def run():
        sent.clear()
        reply = client.post("/api/reminders/run", headers={"X-Cron-Secret": "test-secret"})
        assert reply.is_success
        return len([s for s in sent if new_box in s["subscription_info"]["endpoint"]])

    assert run() == 0  # the box is still empty
    client.post("/api/reminders/full-now", headers=phone)
    assert run() == 2  # the owner and the helper
    assert run() == 0  # not twice on the same day

    client.post("/api/reminders/tomorrow", headers=phone)
    assert run() == 0
    with connect() as conn:  # pretend that tomorrow has come
        conn.execute("UPDATE boxes SET remind_on = %s WHERE code = %s", (today(), new_box))
    assert run() == 2

    client.post("/api/reminders/returned", headers=phone)
    with connect() as conn:
        conn.execute("UPDATE boxes SET remind_on = NULL WHERE code = %s", (new_box,))
    assert run() == 0
    events = [line["event"] for line in client.get("/api/trail", headers=phone).json()]
    assert events == ["given", "user_says_returned"]


def test_strangers_are_refused(client, phone):
    assert client.post("/api/reminders/run").status_code == 403
    assert client.post("/api/helper/wrong/join", json=fake_phone("a")).status_code == 404
    bad = fake_phone("a") | {"endpoint": "https://example.com/steal"}
    assert client.post("/api/push/me", json=bad, headers=phone).status_code == 400
