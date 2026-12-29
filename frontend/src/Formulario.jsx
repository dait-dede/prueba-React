import { useState } from 'react'

const VACIO = { sku: '', nombre: '', categoria_id: '', precio: '', stock: '' }

export default function Formulario({ producto, categorias, alGuardar }) {
  const [datos, setDatos] = useState(
    producto ? { ...producto, categoria_id: producto.categoria_id ?? '' } : VACIO,
  )

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value })

  async function enviar(e) {
    e.preventDefault()
    const guardado = await alGuardar({
      sku: datos.sku,
      nombre: datos.nombre,
      categoria_id: datos.categoria_id ? Number(datos.categoria_id) : null,
      precio: datos.precio,
      stock: Number(datos.stock),
    })
    if (guardado) setDatos(VACIO)
  }

  return (
    <form onSubmit={enviar}>
      <h2>{producto ? 'Editar producto' : 'Nuevo producto'}</h2>
      <input name="sku" placeholder="SKU" value={datos.sku} onChange={cambiar} required />
      <input name="nombre" placeholder="Nombre" value={datos.nombre} onChange={cambiar} required />
      <select name="categoria_id" value={datos.categoria_id} onChange={cambiar}>
        <option value="">Sin categoría</option>
        {categorias.map((c) => (
          <option key={c.id} value={c.id}>{c.nombre}</option>
        ))}
      </select>
      <input name="precio" type="number" step="0.01" min="0" placeholder="Precio" value={datos.precio} onChange={cambiar} required />
      <input name="stock" type="number" min="0" placeholder="Stock" value={datos.stock} onChange={cambiar} required />
      <button>Guardar</button>
    </form>
  )
}
