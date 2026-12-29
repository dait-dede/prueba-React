from decimal import Decimal

from fastapi import APIRouter
from pydantic import BaseModel, Field

from app.db import conexion, consultar

router = APIRouter()


class Producto(BaseModel):
    sku: str = Field(min_length=1, max_length=20)
    nombre: str = Field(min_length=1, max_length=120)
    categoria_id: int | None = None
    precio: Decimal = Field(ge=0)
    stock: int = Field(ge=0)


@router.get("/categorias")
def listar_categorias():
    return consultar("SELECT id, nombre FROM categorias ORDER BY nombre")


@router.get("/productos")
def listar_productos():
    return consultar(
        """
        SELECT p.id, p.sku, p.nombre, p.categoria_id, c.nombre AS categoria,
               p.precio, p.stock
        FROM productos p
        JOIN categorias c ON c.id = p.categoria_id
        ORDER BY p.sku
        """
    )


@router.post("/productos", status_code=201)
def crear_producto(producto: Producto):
    with conexion() as conn, conn.cursor() as cursor:
        cursor.execute(
            """
            INSERT INTO productos (sku, nombre, categoria_id, precio, stock)
            VALUES (%(sku)s, %(nombre)s, %(categoria_id)s, %(precio)s, %(stock)s)
            """,
            producto.model_dump(),
        )
        return {"id": cursor.lastrowid}


@router.put("/productos/{producto_id}")
def editar_producto(producto_id: int, producto: Producto):
    with conexion() as conn, conn.cursor() as cursor:
        cursor.execute(
            """
            UPDATE productos
            SET sku = %(sku)s, nombre = %(nombre)s, categoria_id = %(categoria_id)s,
                precio = %(precio)s, stock = %(stock)s
            WHERE id = %(id)s
            """,
            {**producto.model_dump(), "id": producto_id},
        )
        conn.commit()
        return {"id": producto_id}


@router.delete("/productos/{producto_id}")
def eliminar_producto(producto_id: int):
    with conexion() as conn, conn.cursor() as cursor:
        cursor.execute("DELETE FROM productos WHERE id = %s", (producto_id,))
        conn.commit()
        return {"id": producto_id}
