import Navbar from './Navbar';
import Notification from './Notification';
import { useCart } from '../context/CartContext';
import './Layout.css';

const Layout = ({ children }) => {
  const { notification, hideNotification } = useCart();

  return (
    <div className="layout">
      <Navbar />
      
      <main className="main-content">
        {children}
      </main>
      
      <footer className="footer">
        <p>&copy; 2024 Mi eCommerce. Todos los derechos reservados.</p>
      </footer>
      
      <Notification
        message={notification.message}
        type={notification.type}
        isVisible={notification.isVisible}
        onClose={hideNotification}
      />
    </div>
  );
};

export default Layout;
