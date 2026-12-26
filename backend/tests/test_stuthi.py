import pytest

from app.routers import pharmacy

SHOP = {"X-Shop-Id": "TS1", "X-Shop-Pin": "482913"}


@pytest.fixture(autouse=True)
def pins(monkeypatch):
    monkeypatch.setenv("PHARMACY_PINS", "TS1:482913,TS2:730562")
    pharmacy.wrong_tries.clear()


def test_box_goes_from_patient_to_waste_company(client, phone, new_box):
    receive = f"/api/pharmacy/boxes/{new_box}/receive"
    discount = client.post(receive, headers=SHOP).json()["discount"]
    assert client.post(receive, headers=SHOP).status_code == 409  # no second discount
    assert client.get("/api/my-discount", headers=phone).json() == {"code": discount, "used": False}

    use = f"/api/pharmacy/discounts/{discount}/use"
    other = {"X-Shop-Id": "TS2", "X-Shop-Pin": "730562"}
    assert client.post(use, headers=other).status_code == 404
    assert client.post(use, headers=SHOP).is_success
    assert client.post(use, headers=SHOP).status_code == 404  # works only once

    assert new_box in client.get("/api/pharmacy/boxes", headers=SHOP).json()
    client.post("/api/pharmacy/collected", headers=SHOP)
    assert new_box not in client.get("/api/pharmacy/boxes", headers=SHOP).json()
    assert client.get("/api/my-box", headers=phone).json()["status"] == "collected"


def test_box_nobody_linked_is_refused(client, new_box):
    reply = client.post(f"/api/pharmacy/boxes/{new_box}/receive", headers=SHOP)
    assert reply.status_code == 409


def test_wrong_pin_locks_the_shop(client):
    wrong = SHOP | {"X-Shop-Pin": "000000"}
    for _ in range(5):
        assert client.get("/api/pharmacy/boxes", headers=wrong).status_code == 401
    assert client.get("/api/pharmacy/boxes", headers=SHOP).status_code == 429
