import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export function HomePage() {

  const { user, role } = useAuth();
  
  return (
    <>
      <section className="hero p-5 rounded-4">
        <p className="eyebrow">TU ESPACIO PARA COLECCIONAR</p>
        <h1 className="display-4 fw-bold">Encuentra tu próximo favorito.</h1>
        <p className="lead">
          Descubre el mundo de Kira Shop, tu tienda de hobbies en San José.
        </p>
        <a href="#catalogo" className="btn btn-accent">
          Explorar tienda
        </a>
      </section>
      <section id="catalogo" className="py-5">
        <h2>Categorías</h2>
        <p className="text-secondary">
          Una muestra de las secciones que tendrá nuestra tienda.
        </p>
        <div className="row g-3">
          {["Figuras", "Coleccionables", "Accesorios"].map((name, i) => (
            <div className="col-md-4" key={name}>
              <div className="card category p-4">
                <div className="category-icon">{["✦", "◇", "☆"][i]}</div>
                <h3 className="h5">{name}</h3>
                <small>Próximamente</small>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="p-4 bg-white rounded-3">
        <h2 className="h4">
          {user ? "Bienvenido a Kira Shop" : "Forma parte de Kira Shop"}
        </h2>
        {!user ? (
          <Link to="/registro" className="btn btn-dark">
            Crear cuenta
          </Link>
        ) : role ? (
          <Link
            to={role === "admin" ? "/admin" : "/mi-cuenta"}
            className="btn btn-dark"
          >
            {role === "admin" ? "Panel administrativo" : "Mi cuenta"}
          </Link>
        ) : (
          <Link to="/ingresar">Completar perfil</Link>
        )}
      </section>
    </>
  );
}
