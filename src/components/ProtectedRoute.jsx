import { Navigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProtectedRoute = ({ children }) => {
  const { itemCount } = useCart();

  // Si no hay productos en el carrito, redirigir a productos
  if (itemCount === 0) {
    return <Navigate to="/products" replace />;
  }

  return children;
};

export default ProtectedRoute;
