import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ProductImage } from "./ProductImage";
import { formatPrice } from "../../lib/format";
import { watchCategories, watchProduct } from "../../services/productService";

export function ProductDetailPage() {

  const { id } = useParams();
  // undefined: cargando, null: no existe o no está visible
  const [product, setProduct] = useState(undefined);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setProduct(undefined);
    // Las reglas de Firebase rechazan los productos ocultos, por eso
    // un error aquí se trata como "no disponible".
    const stopProduct = watchProduct(id, setProduct, () => setProduct(null));
    const stopCategories = watchCategories(setCategories, console.error);
    return () => {
      stopProduct();
      stopCategories();
    };
  }, [id]);

  if (product === undefined) return <p>Cargando...</p>;
  if (!product || !product.activo)
    return (
      <div className="card p-4">
        <h1 className="h4">Este producto no está disponible</h1>
        <Link to="/">Volver al catálogo</Link>
      </div>
    );

  const category = categories.find((item) => item.id === product.categoriaId);

  return (
    <>
      <Link to="/">← Volver al catálogo</Link>
      <div className="card p-4 mt-3">
        <div className="row g-4">
          <div className="col-md-5">
            <ProductImage product={product} />
          </div>
          <div className="col-md-7">
            {category && <p className="eyebrow mb-2">{category.nombre}</p>}
            <h1 className="h2">{product.nombre}</h1>
            <p className="fs-3 fw-bold">{formatPrice(product.precio)}</p>
            {product.stock > 0 ? (
              <p className="text-success">
                {product.stock === 1
                  ? "Queda 1 unidad"
                  : `${product.stock} unidades disponibles`}
              </p>
            ) : (
              <p className="text-danger">Agotado</p>
            )}
            {product.descripcion && (
              <>
                <h2 className="h6 mt-4">Descripción</h2>
                <p className="product-description">{product.descripcion}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
