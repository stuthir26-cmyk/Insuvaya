import pytest

from app import main


@pytest.fixture(autouse=True)
def website(monkeypatch, tmp_path):
    (tmp_path / "assets").mkdir()
    (tmp_path / "index.html").write_text("home page", encoding="utf-8")
    (tmp_path / "assets" / "app-new.js").write_text("script", encoding="utf-8")
    monkeypatch.setattr(main, "WEBSITE", tmp_path)


@pytest.mark.parametrize("path", ["/", "/index.html", "/pharmacy", "/b/ABCD2345"])
def test_browsers_never_keep_an_old_page(client, path):
    reply = client.get(path)
    assert reply.text == "home page"
    assert reply.headers["cache-control"] == "no-store"
    assert "etag" not in reply.headers


def test_script_from_an_older_version_is_not_found(client):
    assert client.get("/assets/app-new.js").text == "script"
    assert client.get("/assets/app-old.js").status_code == 404
    assert client.get("/api/nothing-here").status_code == 404
