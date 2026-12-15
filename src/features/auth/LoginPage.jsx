import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { login, createCustomerProfile } from "../../services/authService";
import { useAuth } from "../../contexts/AuthContext";
import { showError } from "../../lib/alert";

export function LoginPage() {

  const [form, setForm] = useState({ email: "", password: "" });
  const [busy, setBusy] = useState(false);
  const { user, role, loading } = useAuth();

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await login(form.email, form.password);
    } catch {
      showError("No fue posible iniciar sesión. Revise sus datos.");
    } finally {
      setBusy(false);
    }
  }

  async function repair() {
    setBusy(true);
    try {
      await createCustomerProfile(
        user,
        user.displayName || user.email.split("@")[0],
      );
    } catch {
      showError("No se pudo crear el perfil. Revise las reglas de Firebase.");
    } finally {
      setBusy(false);
    }
  }
  
  if (loading) return <p>Cargando...</p>;
  if (user && role)
    return <Navigate to={role === "admin" ? "/admin" : "/"} replace />;
  if (user)
    return (
      <div className="auth-card card p-4">
        <h1 className="h4">Completar perfil</h1>
        <p>No se encontró un perfil disponible para esta cuenta.</p>
        <button disabled={busy} onClick={repair} className="btn btn-dark">
          Crear perfil de comprador
        </button>
      </div>
    );
  return (
    <div className="auth-card card p-4 p-md-5">
      <h1 className="h3">Iniciar sesión</h1>
      <p className="text-secondary">Bienvenido de nuevo a Kira Shop.</p>
      <form onSubmit={submit}>
        <label className="form-label" htmlFor="email">
          Correo electrónico
        </label>
        <input
          id="email"
          type="email"
          required
          autoComplete="email"
          className="form-control mb-3"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <label className="form-label" htmlFor="password">
          Contraseña
        </label>
        <input
          id="password"
          type="password"
          required
          autoComplete="current-password"
          className="form-control mb-4"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button disabled={busy} className="btn btn-dark w-100">
          {busy ? "Ingresando..." : "Ingresar"}
        </button>
      </form>
      <p className="mt-3 mb-0">
        ¿No tienes cuenta? <Link to="/registro">Registrarse</Link>
      </p>
    </div>
  );
}
