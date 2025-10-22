import { useState, useEffect } from 'react';
import ProductList from '../components/ProductList';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Usando Fake Store API para obtener productos
        const response = await fetch('https://fakestoreapi.com/products');
        
        if (!response.ok) {
          throw new Error('Error al cargar los productos');
        }
        
        const data = await response.json();
        
        // Transformar los datos para que coincidan con nuestra estructura
        const transformedProducts = data.map(product => ({
          id: product.id,
          title: product.title,
          description: product.description,
          price: product.price,
          image: product.image,
          category: product.category
        }));
        
        setProducts(transformedProducts);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Nuestros Productos</h1>
        <p>Descubre nuestra amplia gama de productos de calidad</p>
      </div>
      
      <ProductList 
        products={products} 
        loading={loading} 
        error={error} 
      />
    </div>
  );
};

export default Products;
