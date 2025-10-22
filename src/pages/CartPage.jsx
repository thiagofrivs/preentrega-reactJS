import Cart from '../components/Cart';
import './CartPage.css';

const CartPage = () => {
  return (
    <div className="cart-page">
      <div className="cart-page-header">
        <h1>Mi Carrito</h1>
        <p>Revisa tus productos antes de finalizar la compra</p>
      </div>
      
      <Cart />
    </div>
  );
};

export default CartPage;
