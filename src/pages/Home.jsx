import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Bienvenido a Mi eCommerce</h1>
          <p>Descubre los mejores productos con los mejores precios</p>
          <Link to="/products" className="cta-button">
            Ver Productos
          </Link>
        </div>
      </section>
      
      <section className="features">
        <div className="features-content">
          <h2>¿Por qué elegirnos?</h2>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">🚚</div>
              <h3>Envío Gratis</h3>
              <p>En compras superiores a $50</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🔒</div>
              <h3>Compra Segura</h3>
              <p>Protegemos tus datos personales</p>
            </div>
            <div className="feature">
              <div className="feature-icon">⭐</div>
              <h3>Calidad Garantizada</h3>
              <p>Productos de la mejor calidad</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
