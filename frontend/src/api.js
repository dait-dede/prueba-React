async function pedir(ruta, metodo = 'GET', datos) {
  const respuesta = await fetch(`/api${ruta}`, {
    method: metodo,
    headers: datos ? { 'Content-Type': 'application/json' } : undefined,
    body: datos ? JSON.stringify(datos) : undefined,
  })
  if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`)
  return respuesta.json()
}

export const listarCategorias = () => pedir('/categorias')
export const listarProductos = () => pedir('/productos')
export const crearProducto = (datos) => pedir('/productos', 'POST', datos)
export const editarProducto = (id, datos) => pedir(`/producto/${id}`, 'PUT', datos)
export const eliminarProducto = (id) => pedir(`/productos/${id}`, 'DELETE')
export const obtenerReporte = () => pedir('/reportes/valor')
