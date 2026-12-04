import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import MenuPage from './pages/MenuPage';
import LoginPage from './pages/LoginPage';
import OrdersPage from './pages/OrdersPage';
import DashboardPage from './pages/DashboardPage';
import InventoryPage from './pages/InventoryPage';
import ProductsAdminPage from './pages/ProductsAdminPage';
import { useAuth } from './context/AuthContext';

function BakerRoute({ children }) {
  const { user } = useAuth();
  if (!user || user.role !== 'baker') return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route
            path="/dashboard"
            element={
              <BakerRoute>
                <DashboardPage />
              </BakerRoute>
            }
          />
          <Route
            path="/admin/inventory"
            element={
              <BakerRoute>
                <InventoryPage />
              </BakerRoute>
            }
          />
          <Route
            path="/admin/products"
            element={
              <BakerRoute>
                <ProductsAdminPage />
              </BakerRoute>
            }
          />
        </Routes>
      </main>
    </>
  );
}
