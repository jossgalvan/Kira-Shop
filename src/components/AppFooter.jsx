export default function AppFooter() {
  return (
    <footer
      className="text-light mt-auto pt-4 pb-3"
      style={{ backgroundColor: "#24212a" }}
    >
      <div className="container">
        <div className="row">

          {/* Información de la tienda */}
          <div className="col-md-4 mb-3">
            <h5>Kira Shop</h5>
            <p>
              El lugar ideal para coleccionistas y apasionados
              de los Funko Pop, TCG y Beyblade X.
            </p>
          </div>

          {/* Información de contacto */}
          <div className="col-md-4 mb-3">
            <h5>Contáctanos</h5>

            <p>
              <i className="bi bi-geo-alt me-2"></i>
              San José Centro, Barrio Chino, Costa Rica. Plaza Boulevard, 2do piso, local 21.
            </p>

            <p>
              <i className="bi bi-telephone me-2"></i>
              +506 2201-9184
            </p>

            <p>
              <a
                href="mailto:kirashop@gmail.com"
                className="text-light text-decoration-none"
              >
                <i className="bi bi-envelope me-2"></i>
                kirashop@gmail.com
              </a>
            </p>
          </div>

          {/* Redes sociales */}
          <div className="col-md-4 mb-3">
            <h5>Redes sociales</h5>

            <p>
              <a
                href="https://www.facebook.com/thekirashop/?locale=es_LA"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light text-decoration-none"
              >
                <i className="bi bi-facebook me-2"></i>
                Facebook
              </a>
            </p>

            <p>
              <a
                href="https://www.instagram.com/the_kira_shop/?hl=es"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light text-decoration-none"
              >
                <i className="bi bi-instagram me-2"></i>
                Instagram
              </a>
            </p>

            <p>
              <a
                href="https://www.youtube.com/thekirashop"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light text-decoration-none"
              >
                <i className="bi bi-youtube me-2"></i>
                YouTube
              </a>
            </p>
          </div>

        </div>

        <hr />

        <p className="text-center small mb-0">
          © {new Date().getFullYear()} Kira Shop.
          Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}