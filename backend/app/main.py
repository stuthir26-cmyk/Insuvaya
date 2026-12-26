"""Starts the server and plugs in every teammate's router."""
import importlib
import pkgutil
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse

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
    if path.startswith("api/") or not WEBSITE.exists():
        raise HTTPException(404, "Not found")
    if file.is_file() and file.is_relative_to(WEBSITE.resolve()):
        return FileResponse(file)
    return FileResponse(WEBSITE / "index.html")
