"""Starts the server and plugs in every teammate's router."""
import importlib
import pkgutil
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse, HTMLResponse

from app import routers
from app.db import connect, create_tables

WEBSITE = Path(__file__).parents[2] / "frontend" / "dist"


@asynccontextmanager
async def lifespan(app):
    create_tables()
    yield


app = FastAPI(title="Insuvaya", lifespan=lifespan)

# Any file placed in app/routers is added by itself, so nobody edits this file.
for module in pkgutil.iter_modules(routers.__path__):
    router = importlib.import_module(f"app.routers.{module.name}").router
    app.include_router(router, prefix="/api")


@app.get("/api/health")
def health():
    with connect() as conn:
        conn.execute("SELECT 1")
    return {"ok": True}


@app.get("/{path:path}", include_in_schema=False)
def website(path: str):
    """On the live site, this server also sends out Siri's web pages."""
    file = (WEBSITE / path).resolve()
    page = WEBSITE.resolve() / "index.html"
    if path.startswith("api/") or not page.exists():
        raise HTTPException(404, "Not found")
    if file != page and file.is_file() and file.is_relative_to(page.parent):
        return FileResponse(file)
    if path.startswith("assets/"):
        raise HTTPException(404, "Not found")  # a script from an older version
    # Browsers must not keep this page. An old copy asks for scripts that are gone.
    return HTMLResponse(page.read_text(encoding="utf-8"), headers={"Cache-Control": "no-store"})
