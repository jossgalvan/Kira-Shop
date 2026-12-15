import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { logout } from "../services/authService";
import { showError } from "../lib/alert";

export function AppNavbar() {

  const { user, role, loading } = useAuth();
  const navigate = useNavigate();

  async function close() {
    try {
      await logout();
      navigate("/");
    } catch {
      showError("No se pudo cerrar sesión");
    }
  }
  
  return (
    <nav className="navbar shop-nav sticky-top">
      <div className="container d-flex flex-wrap gap-3">
        <Link className="navbar-brand text-white fw-bold" to="/">
          KIRA<span> SHOP</span>
        </Link>
        <div className="d-flex flex-wrap align-items-center gap-2">
          <Link className="btn btn-sm text-white" to="/">
            Inicio
          </Link>
          {!loading &&
            (!user ? (
              <>
                <Link className="btn btn-outline-light btn-sm" to="/ingresar">
                  Iniciar sesión
                </Link>
                <Link className="btn btn-accent btn-sm" to="/registro">
                  Registrarse
                </Link>
              </>
            ) : (
              <>
                {role && (
                  <Link
                    className="btn btn-outline-light btn-sm"
                    to={role === "admin" ? "/admin" : "/mi-cuenta"}
                  >
                    {role === "admin" ? "Administración" : "Mi cuenta"}
                  </Link>
                )}
                <button className="btn btn-sm text-white" onClick={close}>
                  Cerrar sesión
                </button>
              </>
            ))}
        </div>
      </div>
    </nav>
  );
}
