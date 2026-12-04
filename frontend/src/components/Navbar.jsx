import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logoutUser } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="brand">Hearth & Crumb Bakery</Link>
      <div className="nav-links">
        <Link to="/">Menu</Link>
        {user && <Link to="/orders">Orders</Link>}
        {user?.role === 'baker' && (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/admin/products">Manage Menu</Link>
            <Link to="/admin/inventory">Inventory</Link>
          </>
        )}
        {user ? (
          <button className="btn btn-outline" onClick={logoutUser}>
            Logout ({user.name})
          </button>
        ) : (
          <Link to="/login" className="btn">Sign In</Link>
        )}
      </div>
    </nav>
  );
}
