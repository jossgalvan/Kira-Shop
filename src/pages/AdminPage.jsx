import { useAuth } from "../contexts/AuthContext";

export function AdminPage() {

  const { user } = useAuth();
  
  return (
    <>
      <p className="eyebrow">ADMINISTRACIÓN</p>
      <h1>Panel de Kira Shop</h1>
      <p>Bienvenido, {user.displayName || user.email}</p>
      <div className="row g-3">
        {["Productos", "Inventario", "Ventas", "Reportes"].map((name) => (
          <div className="col-md-6" key={name}>
            <div className="card p-4">
              <h2 className="h5">{name}</h2>
              <p className="text-secondary mb-0">
                Módulo pendiente de implementación.
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
