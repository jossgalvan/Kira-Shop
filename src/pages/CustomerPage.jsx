import { useAuth } from "../contexts/AuthContext";
import { Link } from "react-router-dom";

export function CustomerPage() {

  const { user } = useAuth();
  
  return (
    <>
      <h1>Mi cuenta</h1>
      <p>Hola, {user.displayName || user.email}</p>
      <div className="card p-4">
        <h2 className="h5">Mis pedidos</h2>
        <p>Esta sección se implementará en la siguiente etapa.</p>
        <Link to="/">Volver a la tienda</Link>
      </div>
    </>
  );
}
