import pandas as pd
from fastapi import APIRouter

from app.db import consultar

router = APIRouter()


@router.get("/reportes/valor")
def valor_por_categoria():
    """Valor del inventario (precio x stock) por categoría."""
    datos = pd.DataFrame(
        consultar(
            """
            SELECT p.precio, p.stock, c.nombre AS categoria
            FROM productos p
            LEFT JOIN categorias c ON c.id = p.categoria_id
            """
        ),
        columns=["precio", "stock", "categoria"],
    )
    datos["valor"] = datos["precio"].astype(float) * datos["stock"]
    resumen = datos.groupby("categoria")["valor"].sum().reset_index()
    return {
        "categorias": resumen.to_dict(orient="records"),
        "total": round(float(resumen["valor"].sum()), 2),
    }
