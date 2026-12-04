import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const CATEGORIES = ['All', 'Cakes', 'Bread', 'Pastries', 'Cookies', 'Cupcakes', 'Custom'];

export default function MenuPage() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [orderForm, setOrderForm] = useState({
    deliveryType: 'pickup',
    deliveryAddress: '',
    scheduledDate: '',
    customNotes: ''
  });
  const [message, setMessage] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/products', { params: { category, available: true } }).then((res) => {
      setProducts(res.data);
    });
  }, [category]);

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((i) => i.product === product._id);
      if (found) {
        return prev.map((i) =>
          i.product === product._id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product: product._id, name: product.name, price: product.price, quantity: 1 }];
    });
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const placeOrder = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    try {
      await api.post('/orders', {
        items: cart,
        ...orderForm
      });
      setCart([]);
      setMessage('Order placed! You can track its status under Orders.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not place order');
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24, alignItems: 'start' }}>
      <div>
        <h1>Fresh From Our Home Oven</h1>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={`btn ${category === c ? '' : 'btn-outline'}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid">
          {products.map((p) => (
            <div key={p._id} className="card">
              <span className="badge">{p.category}</span>
              <h3 style={{ margin: '10px 0 6px' }}>{p.name}</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>{p.description}</p>
              <p style={{ fontWeight: 700 }}>
                ₹{p.price} <span style={{ fontWeight: 400, color: 'var(--muted)' }}>/ {p.unit}</span>
              </p>
              <button className="btn" onClick={() => addToCart(p)}>
                Add to Order
              </button>
            </div>
          ))}
        </div>
      </div>

      <aside className="card">
        <h3>Your Order Basket</h3>
        {message && <p style={{ color: 'var(--success)', fontWeight: 600 }}>{message}</p>}
        {cart.length === 0 ? (
          <p style={{ color: 'var(--muted)' }}>No items selected yet.</p>
        ) : (
          <form onSubmit={placeOrder} style={{ display: 'grid', gap: 10 }}>
            {cart.map((item) => (
              <div key={item.product} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{item.name} × {item.quantity}</span>
                <strong>₹{item.price * item.quantity}</strong>
              </div>
            ))}
            <hr style={{ width: '100%', border: 'none', borderTop: '1px solid var(--border)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem' }}>
              <strong>Total</strong>
              <strong>₹{total}</strong>
            </div>

            <label>
              Fulfillment
              <select
                value={orderForm.deliveryType}
                onChange={(e) => setOrderForm({ ...orderForm, deliveryType: e.target.value })}
              >
                <option value="pickup">Self Pickup</option>
                <option value="delivery">Local Delivery</option>
              </select>
            </label>

            {orderForm.deliveryType === 'delivery' && (
              <label>
                Delivery Address
                <input
                  required
                  value={orderForm.deliveryAddress}
                  onChange={(e) => setOrderForm({ ...orderForm, deliveryAddress: e.target.value })}
                />
              </label>
            )}

            <label>
              Pickup / Delivery Date
              <input
                type="date"
                required
                value={orderForm.scheduledDate}
                onChange={(e) => setOrderForm({ ...orderForm, scheduledDate: e.target.value })}
              />
            </label>

            <label>
              Custom Cake / Allergy Notes
              <textarea
                rows={3}
                value={orderForm.customNotes}
                onChange={(e) => setOrderForm({ ...orderForm, customNotes: e.target.value })}
              />
            </label>

            <button className="btn" type="submit">Place Order</button>
          </form>
        )}
      </aside>
    </div>
  );
}
