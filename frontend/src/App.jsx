import { useEffect, useState } from 'react'
import * as api from './api.js'
import Formulario from './Formulario.jsx'

export default function App() {
  const [productos, setProductos] = useState([])
  const [categorias, setCategorias] = useState([])
  const [reporte, setReporte] = useState(null)
  const [editando, setEditando] = useState(null)
  const [mensaje, setMensaje] = useState('')

  async function cargar() {
    try {
      setProductos(await api.listarProductos())
      setReporte(await api.obtenerReporte())
    } catch (e) {
      setMensaje(e.message)
    }
  }

  useEffect(() => {
    api.listarCategorias().then(setCategorias).catch((e) => setMensaje(e.message))
    cargar()
  }, [])

  async function guardar(datos) {
    try {
      if (editando) await api.editarProducto(editando.id, datos)
      else await api.crearProducto(datos)
      setEditando(null)
      setMensaje('Producto guardado')
      await cargar()
      return true
    } catch (e) {
      setMensaje(e.message)
      return false
    }
  }

  async function eliminar(id) {
    try {
      await api.eliminarProducto(id)
      setMensaje('Producto eliminado')
    } catch (e) {
      setMensaje(e.message)
    }
  }

  return (
    <main>
      <h1>Inventario</h1>
      {mensaje && <p className="mensaje">{mensaje}</p>}

      <Formulario
        key={editando?.id ?? 'nuevo'}
        producto={editando}
        categorias={categorias}
        alGuardar={guardar}
      />

      <table>
        <thead>
          <tr>
            <th>SKU</th><th>Nombre</th><th>Categoría</th>
            <th>Precio</th><th>Stock</th><th></th>
          </tr>
        </thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p.id}>
              <td>{p.sku}</td>
              <td>{p.nombre}</td>
              <td>{p.categoria ?? 'Sin categoría'}</td>
              <td>{p.precio.toFixed(2)}</td>
              <td>{p.stock}</td>
              <td>
                <button onClick={() => setEditando(p)}>Editar</button>
                <button onClick={() => eliminar(p.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>{productos.length} productos</p>

      {reporte && (
        <section>
          <h2>Valor del inventario</h2>
          <ul>
            {reporte.categorias.map((c) => (
              <li key={c.categoria}>{c.categoria}: ${c.valor.toFixed(2)}</li>
            ))}
          </ul>
          <p><strong>Total: ${reporte.total.toFixed(2)}</strong></p>
        </section>
      )}
    </main>
  )
}
