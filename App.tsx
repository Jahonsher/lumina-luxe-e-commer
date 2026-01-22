
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { ClientLayout, AdminLayout } from './components/Layout';
import { UserRole } from './types';

// Pages
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';
import { Login, Register } from './pages/Auth';
import Dashboard from './pages/admin/Dashboard';
import ProductManager from './pages/admin/ProductManager';
import OrderManager from './pages/admin/OrderManager';

const ProtectedRoute: React.FC<{ children: React.ReactNode; role?: UserRole }> = ({ children, role }) => {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Customer Routes */}
      <Route path="/" element={<ClientLayout><Home /></ClientLayout>} />
      <Route path="/product/:id" element={<ClientLayout><ProductDetail /></ClientLayout>} />
      <Route path="/cart" element={<ClientLayout><Cart /></ClientLayout>} />
      <Route path="/checkout" element={<ProtectedRoute><ClientLayout><Checkout /></ClientLayout></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><ClientLayout><Profile /></ClientLayout></ProtectedRoute>} />
      <Route path="/login" element={<ClientLayout><Login /></ClientLayout>} />
      <Route path="/register" element={<ClientLayout><Register /></ClientLayout>} />

      {/* Admin Routes */}
      <Route path="/admin" element={<ProtectedRoute role={UserRole.ADMIN}><AdminLayout><Dashboard /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/products" element={<ProtectedRoute role={UserRole.ADMIN}><AdminLayout><ProductManager /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/orders" element={<ProtectedRoute role={UserRole.ADMIN}><AdminLayout><OrderManager /></AdminLayout></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <AppRoutes />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
