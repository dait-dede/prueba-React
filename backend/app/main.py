from fastapi import FastAPI

from app import productos, reportes

app = FastAPI(title="Inventario")
app.include_router(productos.router, prefix="/api")
app.include_router(reportes.router, prefix="/api")


@app.get("/api/salud")
def salud():
    return {"estado": "ok"}
