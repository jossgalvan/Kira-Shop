import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ProductImage } from "./ProductImage";
import { formatPrice } from "../../lib/format";
import { watchCatalog, watchCategories } from "../../services/productService";

export function Catalog() {

  const [products, setProducts] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loadError, setLoadError] = useState(false);
  // La categoría elegida queda en la dirección (?categoria=...) para no
  // perderla al regresar desde el detalle de un producto.
  const [params, setParams] = useSearchParams();
  const selected = params.get("categoria") ?? "";

  useEffect(() => {
    const fail = (error) => {
      console.error(error);
      setLoadError(true);
    };
    const stopProducts = watchCatalog(setProducts, fail);
    const stopCategories = watchCategories(setCategories, fail);
    return () => {
      stopProducts();
      stopCategories();
    };
  }, []);

  const visible = (products ?? []).filter(
    (product) => !selected || product.categoriaId === selected,
  );

  return (
    <section id="catalogo" className="py-5">
      <h2>Catálogo</h2>

      <div className="d-flex flex-wrap gap-2 my-3">
        {[{ id: "", nombre: "Todos" }, ...categories].map((category) => (
          <button
            key={category.id}
            className={`btn btn-sm ${
              selected === category.id ? "btn-dark" : "btn-outline-dark"
            }`}
            aria-pressed={selected === category.id}
            onClick={() =>
              setParams(category.id ? { categoria: category.id } : {}, {
                replace: true,
              })
            }
          >
            {category.nombre}
          </button>
        ))}
      </div>

      {loadError ? (
        <div className="alert alert-danger">
          No se pudo cargar el catálogo. Intente de nuevo más tarde.
        </div>
      ) : !products ? (
        <p>Cargando...</p>
      ) : !visible.length ? (
        <p className="text-secondary">
          {selected
            ? "Todavía no hay productos en esta categoría."
            : "Todavía no hay productos en el catálogo."}
        </p>
      ) : (
        <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3">
          {visible.map((product) => (
            <div className="col" key={product.id}>
              <div className="card product-card h-100 overflow-hidden">
                <ProductImage product={product} />
                <div className="card-body d-flex flex-column">
                  <h3 className="h6">
                    <Link
                      to={`/producto/${product.id}`}
                      className="stretched-link text-reset text-decoration-none"
                    >
                      {product.nombre}
                    </Link>
                  </h3>
                  <p className="fw-bold mt-auto mb-1">
                    {formatPrice(product.precio)}
                  </p>
                  {product.stock > 0 ? (
                    <small className="text-success">Disponible</small>
                  ) : (
                    <small className="text-danger">Agotado</small>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
