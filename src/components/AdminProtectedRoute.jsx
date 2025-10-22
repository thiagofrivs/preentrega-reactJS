import { Navigate } from 'react-router-dom';

const AdminProtectedRoute = ({ children }) => {
  // Verificar si el usuario está autenticado como admin
  const isAdminAuthenticated = localStorage.getItem('adminAuth') === 'true';

  // Si no está autenticado, redirigir al login de admin
  if (!isAdminAuthenticated) {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
};

export default AdminProtectedRoute;
