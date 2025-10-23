import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './PaymentSuccess.css';

const PaymentSuccess = () => {
  const { total, clearCart } = useCart();

  const handleContinueShopping = () => {
    clearCart();
  };

  return (
    <div className="payment-success">
      <div className="payment-success-content">
        <div className="success-icon">🎉</div>
        
        <h1 className="success-title">¡Pago Procesado con Éxito!</h1>
        
        <div className="success-message">
          <p>Tu pedido ha sido procesado correctamente en Tiendástica.</p>
          <p>Recibirás un email de confirmación en breve.</p>
        </div>
        
        <div className="order-summary">
          <h3>Resumen del Pedido</h3>
          <div className="order-total">
            <span>Total Pagado:</span>
            <span className="total-amount">${total.toFixed(2)}</span>
          </div>
        </div>
        
        <div className="success-actions">
          <Link 
            to="/products" 
            className="continue-shopping-btn"
            onClick={handleContinueShopping}
          >
            🛍️ Continuar Comprando
          </Link>
          <Link to="/" className="home-btn">
            🏠 Ir al Inicio
          </Link>
        </div>
        
        <div className="success-info">
          <h4>¿Qué sigue?</h4>
          <ul>
            <li>📧 Recibirás un email de confirmación</li>
            <li>📦 Tu pedido será preparado y enviado</li>
            <li>🚚 Recibirás información de seguimiento</li>
            <li>⏰ Tiempo estimado de entrega: 3-5 días hábiles</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
