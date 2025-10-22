import ProductCard from './ProductCard';
import './ProductList.css';

const ProductList = ({ products, loading, error }) => {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Cargando productos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Error al cargar los productos</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="no-products">
        <h2>No hay productos disponibles</h2>
        <p>Intenta recargar la página más tarde.</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      <h2 className="product-list-title">Nuestros Productos</h2>
      <div className="products-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
