import { useState } from "react";

// Muestra la foto del producto. Si no tiene o el enlace falla, muestra un símbolo.
export function ProductImage({ product }) {

  const [failedUrl, setFailedUrl] = useState(null);

  if (!product.imagen || failedUrl === product.imagen)
    return (
      <div className="product-image product-image-empty" aria-hidden="true">
        ✦
      </div>
    );
  return (
    <img
      src={product.imagen}
      alt={product.nombre}
      loading="lazy"
      className="product-image"
      onError={() => setFailedUrl(product.imagen)}
    />
  );
}
