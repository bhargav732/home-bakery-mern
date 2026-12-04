import React, { useEffect, useState } from 'react';
import api from '../api/axios';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/orders/stats').then((res) => setStats(res.data));
  }, []);

  if (!stats) return <p>Loading dashboard...</p>;

  return (
    <div>
      <h1>Baker Dashboard</h1>
      <div className="grid" style={{ marginBottom: 24 }}>
        <div className="card">
          <div style={{ color: 'var(--muted)' }}>Total Revenue</div>
          <h2>₹{stats.totalRevenue}</h2>
        </div>
        <div className="card">
          <div style={{ color: 'var(--muted)' }}>Active Orders</div>
          <h2>{stats.activeOrders}</h2>
        </div>
        <div className="card">
          <div style={{ color: 'var(--muted)' }}>Total Orders</div>
          <h2>{stats.totalOrders}</h2>
        </div>
        <div className="card">
          <div style={{ color: 'var(--muted)' }}>Low Stock Alerts</div>
          <h2 style={{ color: stats.lowStockCount > 0 ? 'var(--danger)' : 'var(--success)' }}>
            {stats.lowStockCount}
          </h2>
        </div>
      </div>

      {stats.lowStockItems.length > 0 && (
        <div className="card">
          <h3>Ingredients Needing Restock</h3>
          <ul>
            {stats.lowStockItems.map((item) => (
              <li key={item._id}>
                <strong>{item.name}</strong> — {item.quantityInStock} {item.unit} left (Reorder at {item.reorderLevel} {item.unit})
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
