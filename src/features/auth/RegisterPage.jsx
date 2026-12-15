import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../../services/authService";
import { showError, showSuccess } from "../../lib/alert";
import { useAuth } from "../../contexts/AuthContext";

export function RegisterPage() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  async function submit(e) {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      showError("Las contraseñas no coinciden");
      return;
    }
    setBusy(true);
    try {
      await register(form);
      await showSuccess("Cuenta creada exitosamente");
      navigate("/", { replace: true });
    } catch {
      showError(
        "No se pudo completar el registro. Si ya se creó la cuenta, ingrese para completar su perfil.",
      );
    } finally {
      setBusy(false);
    }
  }

  if (user && !busy)
    return (
      <div className="card p-4">
        <p>Ya tienes una sesión iniciada.</p>
        <Link to="/ingresar">Continuar</Link>
      </div>
    );
    
  return (
    <div className="auth-card card p-4 p-md-5">
      <h1 className="h3">Crear cuenta</h1>
      <p className="text-secondary">Únete a Kira Shop.</p>
      <form onSubmit={submit}>
        {[
          ["name", "Nombre", "text"],
          ["email", "Correo electrónico", "email"],
          ["password", "Contraseña", "password"],
          ["confirmPassword", "Confirmar contraseña", "password"],
        ].map(([key, label, type]) => (
          <div className="mb-3" key={key}>
            <label className="form-label" htmlFor={key}>
              {label}
            </label>
            <input
              id={key}
              type={type}
              required
              minLength={
                type === "password" ? 6 : key === "name" ? 2 : undefined
              }
              className="form-control"
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            />
          </div>
        ))}
        <button disabled={busy} className="btn btn-dark w-100">
          {busy ? "Creando..." : "Registrarse"}
        </button>
      </form>
      <p className="mt-3 mb-0">
        ¿Ya tienes cuenta? <Link to="/ingresar">Iniciar sesión</Link>
      </p>
    </div>
  );
}
