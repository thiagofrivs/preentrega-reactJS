import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found">
      <div className="not-found-content">
        <div className="not-found-icon">🚫</div>
        <h1 className="not-found-title">404</h1>
        <h2 className="not-found-subtitle">Página No Encontrada</h2>
        <p className="not-found-description">
          Lo sentimos, la página que estás buscando no existe o ha sido movida.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="home-button">
            🏠 Ir al Inicio
          </Link>
          <Link to="/products" className="products-button">
            🛍️ Ver Productos
          </Link>
        </div>
        <div className="not-found-suggestions">
          <h3>¿Qué puedes hacer?</h3>
          <ul>
            <li>Verificar que la URL esté escrita correctamente</li>
            <li>Usar el menú de navegación para encontrar lo que buscas</li>
            <li>Volver a la página anterior</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
