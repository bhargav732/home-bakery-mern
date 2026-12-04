import React, { useEffect, useState } from 'react';
import api from '../api/axios';

export default function InventoryPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    name: '',
    unit: 'kg',
    quantityInStock: 0,
    reorderLevel: 2,
    costPerUnit: 0,
    supplier: ''
  });

  const load = () => api.get('/ingredients').then((res) => setItems(res.data));

  useEffect(() => {
    load();
  }, []);

  const addIngredient = async (e) => {
    e.preventDefault();
    await api.post('/ingredients', form);
    setForm({ name: '', unit: 'kg', quantityInStock: 0, reorderLevel: 2, costPerUnit: 0, supplier: '' });
    load();
  };

  const adjustStock = async (item, delta) => {
    const nextQty = Math.max(0, Number(item.quantityInStock) + delta);
    await api.put(`/ingredients/${item._id}`, { quantityInStock: nextQty });
    load();
  };

  return (
    <div>
      <h1>Ingredient Inventory</h1>
      <form onSubmit={addIngredient} className="card" style={{ marginBottom: 20, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        <input placeholder="Ingredient Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <select value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}>
          <option value="kg">kg</option>
          <option value="g">g</option>
          <option value="L">L</option>
          <option value="ml">ml</option>
          <option value="pcs">pcs</option>
          <option value="pack">pack</option>
        </select>
        <input type="number" step="0.1" placeholder="Stock Qty" required value={form.quantityInStock} onChange={(e) => setForm({ ...form, quantityInStock: e.target.value })} />
        <input type="number" step="0.1" placeholder="Reorder Level" required value={form.reorderLevel} onChange={(e) => setForm({ ...form, reorderLevel: e.target.value })} />
        <input type="number" placeholder="Cost per Unit (₹)" required value={form.costPerUnit} onChange={(e) => setForm({ ...form, costPerUnit: e.target.value })} />
        <input placeholder="Supplier" value={form.supplier} onChange={(e) => setForm({ ...form, supplier: e.target.value })} />
        <button className="btn" type="submit">Add Ingredient</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Ingredient</th>
            <th>Stock</th>
            <th>Reorder Level</th>
            <th>Status</th>
            <th>Quick Adjust</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item._id}>
              <td>{item.name}</td>
              <td>{item.quantityInStock} {item.unit}</td>
              <td>{item.reorderLevel} {item.unit}</td>
              <td>
                <span className={`badge ${item.isLowStock ? 'badge-warn' : 'badge-ok'}`}>
                  {item.isLowStock ? 'Low Stock' : 'In Stock'}
                </span>
              </td>
              <td style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-outline" onClick={() => adjustStock(item, -1)}>-1</button>
                <button className="btn" onClick={() => adjustStock(item, 1)}>+1</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
