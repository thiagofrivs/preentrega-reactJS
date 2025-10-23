import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './AdminPanel.css';

const AdminPanel = () => {
  const navigate = useNavigate();
  const { items, total, itemCount, clearCart } = useCart();
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalCustomers: 0,
    averageOrderValue: 0
  });

  useEffect(() => {
    // Simular datos de estadísticas
    setStats({
      totalOrders: Math.floor(Math.random() * 1000) + 500,
      totalRevenue: Math.floor(Math.random() * 50000) + 25000,
      totalCustomers: Math.floor(Math.random() * 500) + 200,
      averageOrderValue: Math.floor(Math.random() * 200) + 50
    });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/admin-login');
  };

  const handleClearCart = () => {
    clearCart();
  };

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <div className="admin-header-content">
          <h1>🛠️ Panel de Administración - Tiendástica</h1>
          <div className="admin-actions">
            <button onClick={handleLogout} className="logout-button">
              🚪 Cerrar Sesión
            </button>
          </div>
        </div>
      </div>

      <div className="admin-content">
        <div className="admin-stats">
          <h2>📊 Estadísticas Generales</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📦</div>
              <div className="stat-info">
                <h3>{stats.totalOrders}</h3>
                <p>Pedidos Totales</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💰</div>
              <div className="stat-info">
                <h3>${stats.totalRevenue.toLocaleString()}</h3>
                <p>Ingresos Totales</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-info">
                <h3>{stats.totalCustomers}</h3>
                <p>Clientes Registrados</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📈</div>
              <div className="stat-info">
                <h3>${stats.averageOrderValue}</h3>
                <p>Valor Promedio</p>
              </div>
            </div>
          </div>
        </div>

        <div className="admin-sections">
          <div className="admin-section">
            <h3>🛒 Carrito Actual</h3>
            <div className="cart-info">
              <p><strong>Productos en carrito:</strong> {itemCount}</p>
              <p><strong>Total:</strong> ${total.toFixed(2)}</p>
              <button onClick={handleClearCart} className="clear-cart-btn">
                🗑️ Limpiar Carrito
              </button>
            </div>
          </div>

          <div className="admin-section">
            <h3>⚙️ Acciones de Administración</h3>
            <div className="admin-buttons">
              <button className="admin-btn primary">
                📝 Gestionar Productos
              </button>
              <button className="admin-btn secondary">
                👥 Gestionar Usuarios
              </button>
              <button className="admin-btn tertiary">
                📊 Ver Reportes
              </button>
              <button className="admin-btn warning">
                ⚠️ Configuración
              </button>
            </div>
          </div>

          <div className="admin-section">
            <h3>📋 Actividad Reciente</h3>
            <div className="activity-list">
              <div className="activity-item">
                <span className="activity-time">Hace 5 minutos</span>
                <span className="activity-text">Nuevo pedido #1234 por $89.99</span>
              </div>
              <div className="activity-item">
                <span className="activity-time">Hace 12 minutos</span>
                <span className="activity-text">Usuario registrado: juan@email.com</span>
              </div>
              <div className="activity-item">
                <span className="activity-time">Hace 1 hora</span>
                <span className="activity-text">Producto "Laptop Gaming" actualizado</span>
              </div>
              <div className="activity-item">
                <span className="activity-time">Hace 2 horas</span>
                <span className="activity-text">Pedido #1233 completado</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
