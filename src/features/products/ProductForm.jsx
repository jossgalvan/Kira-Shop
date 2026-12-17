import { useState } from "react";

const emptyForm = {
  nombre: "",
  categoriaId: "",
  precio: "",
  stock: "",
  imagen: "",
  descripcion: "",
  activo: true,
};

export function ProductForm({ product, categories, busy, onSave, onCancel }) {

  const [form, setForm] = useState(() => {
    if (!product) return emptyForm;
    return {
      nombre: product.nombre,
      categoriaId: product.categoriaId,
      precio: String(product.precio),
      stock: String(product.stock),
      imagen: product.imagen,
      descripcion: product.descripcion,
      activo: product.activo,
    };
  });

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function submit(e) {
    e.preventDefault();
    onSave({
      nombre: form.nombre.trim(),
      categoriaId: form.categoriaId,
      precio: Number(form.precio),
      stock: Number(form.stock),
      imagen: form.imagen.trim(),
      descripcion: form.descripcion.trim(),
      activo: form.activo,
    });
  }

  return (
    <form className="card p-4 mb-4" onSubmit={submit}>
      <h2 className="h5 mb-3">
        {product ? "Modificar producto" : "Nuevo producto"}
      </h2>
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label" htmlFor="nombre">Nombre</label>
          <input
            id="nombre"
            name="nombre"
            className="form-control"
            required
            pattern=".*\S.*"
            title="Escriba el nombre del producto"
            maxLength={100}
            value={form.nombre}
            onChange={change}
          />
        </div>
        <div className="col-md-6">
          <label className="form-label" htmlFor="categoriaId">Categoría</label>
          <select
            id="categoriaId"
            name="categoriaId"
            className="form-select"
            required
            value={form.categoriaId}
            onChange={change}
          >
            <option value="">Seleccione una categoría</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.nombre}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-6">
          <label className="form-label" htmlFor="precio">Precio (₡)</label>
          <input
            id="precio"
            name="precio"
            type="number"
            min="1"
            step="0.01"
            className="form-control"
            required
            value={form.precio}
            onChange={change}
          />
        </div>
        <div className="col-md-6">
          <label className="form-label" htmlFor="stock">Existencias</label>
          <input
            id="stock"
            name="stock"
            type="number"
            min="0"
            step="1"
            className="form-control"
            required
            value={form.stock}
            onChange={change}
          />
        </div>
        <div className="col-12">
          <label className="form-label" htmlFor="imagen">
            Enlace de la imagen (opcional)
          </label>
          <input
            id="imagen"
            name="imagen"
            type="url"
            maxLength={500}
            placeholder="https://..."
            className="form-control"
            value={form.imagen}
            onChange={change}
          />
        </div>
        <div className="col-12">
          <label className="form-label" htmlFor="descripcion">Descripción</label>
          <textarea
            id="descripcion"
            name="descripcion"
            rows={3}
            maxLength={2000}
            className="form-control"
            value={form.descripcion}
            onChange={change}
          />
        </div>
        <div className="col-12 form-check ms-2">
          <input
            id="activo"
            type="checkbox"
            className="form-check-input"
            checked={form.activo}
            onChange={(e) => setForm({ ...form, activo: e.target.checked })}
          />
          <label className="form-check-label" htmlFor="activo">
            Visible en el catálogo
          </label>
        </div>
      </div>
      <div className="d-flex gap-2 mt-4">
        <button className="btn btn-dark" disabled={busy}>
          {busy ? "Guardando..." : "Guardar"}
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary"
          disabled={busy}
          onClick={onCancel}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
