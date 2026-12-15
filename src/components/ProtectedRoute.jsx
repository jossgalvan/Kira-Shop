import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export function ProtectedRoute({ role, children }) {

  const { user, role: currentRole, loading } = useAuth();
  
  if (loading) return <p>Cargando...</p>;
  if (!user) return <Navigate to="/ingresar" replace />;
  if (currentRole !== role) return <Navigate to="/" replace />;
  return children;
}
