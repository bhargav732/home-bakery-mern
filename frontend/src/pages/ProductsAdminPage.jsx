import React, { useEffect, useState } from 'react';
import api from '../api/axios';

export default function ProductsAdminPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: '',
    description: '',
    category: 'Cakes',
    price: 0,
    unit: 'piece'
  });

  const load = () => api.get('/products').then((res) => setProducts(res.data));

  useEffect(() => {
    load();
  }, []);

  const addProduct = async (e) => {
    e.preventDefault();
    await api.post('/products', form);
    setForm({ name: '', description: '', category: 'Cakes', price: 0, unit: 'piece' });
    load();
  };

  const toggleAvailability = async (product) => {
    await api.put(`/products/${product._id}`, { isAvailable: !product.isAvailable });
    load();
  };

  return (
    <div>
      <h1>Manage Bakery Menu</h1>
      <form onSubmit={addProduct} className="card" style={{ marginBottom: 20, display: 'grid', gap: 10 }}>
        <input placeholder="Product Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Description" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option value="Cakes">Cakes</option>
            <option value="Bread">Bread</option>
            <option value="Pastries">Pastries</option>
            <option value="Cookies">Cookies</option>
            <option value="Cupcakes">Cupcakes</option>
            <option value="Custom">Custom</option>
          </select>
          <input type="number" placeholder="Price (₹)" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <input placeholder="Unit (e.g. 500g, box)" required value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} />
        </div>
        <button className="btn" type="submit">Add Menu Item</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Category</th>
            <th>Price</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>₹{p.price} / {p.unit}</td>
              <td>
                <span className={`badge ${p.isAvailable ? 'badge-ok' : 'badge-warn'}`}>
                  {p.isAvailable ? 'Available' : 'Paused'}
                </span>
              </td>
              <td>
                <button className="btn btn-outline" onClick={() => toggleAvailability(p)}>
                  {p.isAvailable ? 'Pause' : 'Enable'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
