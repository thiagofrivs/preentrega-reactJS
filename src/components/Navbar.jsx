import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { itemCount } = useCart();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="brand-link">
          <span className="brand-icon">🛒</span>
          <span className="brand-text">Mi eCommerce</span>
        </Link>
      </div>
      
      <div className="navbar-menu">
        <Link 
          to="/" 
          className={`navbar-link ${isActive('/') ? 'active' : ''}`}
        >
          Inicio
        </Link>
        <Link 
          to="/products" 
          className={`navbar-link ${isActive('/products') ? 'active' : ''}`}
        >
          Productos
        </Link>
        <Link 
          to="/cart" 
          className={`navbar-link cart-link ${isActive('/cart') ? 'active' : ''}`}
        >
          <span className="cart-icon">🛍️</span>
          <span className="cart-text">Carrito</span>
          {itemCount > 0 && (
            <span className="cart-badge">{itemCount}</span>
          )}
        </Link>
        <Link 
          to="/admin-login" 
          className={`navbar-link admin-link ${isActive('/admin-login') || isActive('/admin') ? 'active' : ''}`}
        >
          <span className="admin-icon">🛠️</span>
          <span className="admin-text">Admin</span>
        </Link>
      </div>
      
      <div className="navbar-mobile-toggle">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
};

export default Navbar;
