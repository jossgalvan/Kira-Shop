import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { ProductForm } from "./ProductForm";
import { confirmDelete, showError, showSuccess } from "../../lib/alert";
import {
  createCategory,
  createProduct,
  deleteProduct,
  updateProduct,
  watchCategories,
  watchProducts,
} from "../../services/productService";

const initialCategories = ["Figuras", "Coleccionables", "Accesorios"];

const formatPrice = (value) =>
  `₡${value.toLocaleString("es-CR", {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;

export function ProductsPage() {

  const [products, setProducts] = useState(null);
  const [categories, setCategories] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [busy, setBusy] = useState(false);
  // null: formulario cerrado, "new": producto nuevo, objeto: producto por modificar
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    const fail = (error) => {
      console.error(error);
      setLoadError(true);
    };
    const stopProducts = watchProducts(setProducts, fail);
    const stopCategories = watchCategories(setCategories, fail);
    return () => {
      stopProducts();
      stopCategories();
    };
  }, []);

  // Ejecuta una acción en Firebase y avisa si salió bien o mal.
  async function run(action, successMessage) {
    setBusy(true);
    try {
      await action();
      showSuccess(successMessage);
      return true;
    } catch (error) {
      console.error(error);
      showError("No se pudo guardar. Revise la conexión y las reglas de Firebase.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function save(data) {
    const saved =
      editing === "new"
        ? await run(() => createProduct(data), "Producto registrado")
        : await run(() => updateProduct(editing.id, data), "Producto modificado");
    if (saved) setEditing(null);
  }

  async function addCategory() {
    const { value } = await Swal.fire({
      title: "Nueva categoría",
      input: "text",
      inputAttributes: { maxlength: "100" },
      showCancelButton: true,
      confirmButtonText: "Guardar",
      cancelButtonText: "Cancelar",
      inputValidator: (text) => {
        const name = text.trim().toLowerCase();
        if (!name) return "Escriba el nombre de la categoría";
        if (categories.some((item) => item.nombre.toLowerCase() === name))
          return "Esa categoría ya existe";
      },
    });
    if (value) await run(() => createCategory(value), "Categoría creada");
  }

  async function remove(product) {
    const { isConfirmed } = await confirmDelete(product.nombre);
    if (isConfirmed)
      await run(() => deleteProduct(product.id), "Producto eliminado");
  }

  if (loadError)
    return (
      <div className="alert alert-danger">
        No se pudieron cargar los productos. Revise que las reglas de Firestore
        estén publicadas.
      </div>
    );
  if (!products || !categories) return <p>Cargando...</p>;

  const categoryName = (id) =>
    categories.find((category) => category.id === id)?.nombre ?? "Sin categoría";

  return (
    <>
      <Link to="/admin">← Volver al panel</Link>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 my-3">
        <h1 className="mb-0">Productos</h1>
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-dark"
            disabled={busy}
            onClick={addCategory}
          >
            Nueva categoría
          </button>
          <button
            className="btn btn-accent"
            disabled={busy || !categories.length}
            onClick={() => setEditing("new")}
          >
            Nuevo producto
          </button>
        </div>
      </div>

      {!categories.length && (
        <div className="alert alert-info">
          <p>Antes de registrar productos hace falta al menos una categoría.</p>
          <button
            className="btn btn-dark btn-sm"
            disabled={busy}
            onClick={() =>
              run(
                () => Promise.all(initialCategories.map(createCategory)),
                "Categorías creadas",
              )
            }
          >
            Crear Figuras, Coleccionables y Accesorios
          </button>
        </div>
      )}

      {editing && (
        <ProductForm
          key={editing === "new" ? "new" : editing.id}
          product={editing === "new" ? null : editing}
          categories={categories}
          busy={busy}
          onSave={save}
          onCancel={() => setEditing(null)}
        />
      )}

      {!products.length ? (
        <p className="text-secondary">Todavía no hay productos registrados.</p>
      ) : (
        <div className="card table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Categoría</th>
                <th className="text-end">Precio</th>
                <th className="text-end">Existencias</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      {product.imagen && (
                        <img
                          src={product.imagen}
                          alt=""
                          width="48"
                          height="48"
                          className="rounded object-fit-cover"
                        />
                      )}
                      {product.nombre}
                    </div>
                  </td>
                  <td>{categoryName(product.categoriaId)}</td>
                  <td className="text-end">{formatPrice(product.precio)}</td>
                  <td className="text-end">
                    {product.stock > 0 ? (
                      product.stock
                    ) : (
                      <span className="badge text-bg-danger">Agotado</span>
                    )}
                  </td>
                  <td>{product.activo ? "Visible" : "Oculto"}</td>
                  <td>
                    <div className="d-flex gap-1">
                      <button
                        className="btn btn-sm btn-outline-dark"
                        disabled={busy}
                        onClick={() => {
                          setEditing(product);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                      >
                        Modificar
                      </button>
                      <button
                        className="btn btn-sm btn-outline-secondary"
                        disabled={busy}
                        onClick={() =>
                          run(
                            () =>
                              updateProduct(product.id, {
                                activo: !product.activo,
                              }),
                            product.activo
                              ? "Producto oculto"
                              : "Producto visible",
                          )
                        }
                      >
                        {product.activo ? "Ocultar" : "Mostrar"}
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        disabled={busy}
                        onClick={() => remove(product)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
