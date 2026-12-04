import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const STATUSES = ['Pending', 'Confirmed', 'Baking', 'Ready', 'Delivered', 'Cancelled'];

export default function OrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const endpoint = user?.role === 'baker' ? '/orders' : '/orders/my';
    const { data } = await api.get(endpoint);
    setOrders(data);
  };

  useEffect(() => {
    if (user) fetchOrders();
  }, [user]);

  const updateStatus = async (id, status) => {
    await api.patch(`/orders/${id}/status`, { status });
    fetchOrders();
  };

  return (
    <div>
      <h1>{user?.role === 'baker' ? 'All Bakery Orders' : 'My Orders'}</h1>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            {user?.role === 'baker' && <th>Customer</th>}
            <th>Items</th>
            <th>Total</th>
            <th>Fulfillment</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id}>
              <td>{new Date(o.scheduledDate).toLocaleDateString()}</td>
              {user?.role === 'baker' && <td>{o.customer?.name}</td>}
              <td>
                {o.items.map((i, idx) => (
                  <div key={idx}>{i.name} × {i.quantity}</div>
                ))}
                {o.customNotes && <small style={{ color: 'var(--muted)' }}>Note: {o.customNotes}</small>}
              </td>
              <td>₹{o.totalAmount}</td>
              <td>{o.deliveryType}</td>
              <td>
                {user?.role === 'baker' ? (
                  <select value={o.status} onChange={(e) => updateStatus(o._id, e.target.value)}>
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                ) : (
                  <span className="badge">{o.status}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
