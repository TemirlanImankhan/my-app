import React, { useState } from 'react';
import { useFilter } from '../hooks/useFilter';

const Products = ({ products, setProducts, addLog }) => {
  const [search, setSearch] = useState("");
  const filtered = useFilter(products, search);

  const handleAdd = () => {
    const name = prompt("Название товара:");
    const price = prompt("Цена товара:");
    if (!name || !price) return;
    
    setProducts([...products, { id: Date.now(), name, price: Number(price) }]);
    addLog(`Добавлен товар: ${name}`);
  };

  const handleEdit = (product) => {
    const newName = prompt("Новое название:", product.name);
    const newPrice = prompt("Новая цена:", product.price);
    if (!newName || !newPrice) return;

    setProducts(products.map(p => p.id === product.id ? { ...p, name: newName, price: Number(newPrice) } : p));
    addLog(`Обновлен товар: ${newName}`);
  };

  const handleDelete = (id) => {
    if (window.confirm("Удалить этот товар?")) {
      setProducts(products.filter(p => p.id !== id));
      addLog("Товар удален");
    }
  };

  return (
    <div style={{ padding: '25px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>📦 Управление товарами</h2>
        <button onClick={handleAdd} style={btnStyle}>+ Добавить товар</button>
      </div>

      <input 
        style={inputStyle} 
        placeholder="Поиск товаров..." 
        onChange={e => setSearch(e.target.value)} 
      />

      <div style={tableCard}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', background: '#f8fafc' }}>
              <th style={thStyle}>Название</th>
              <th style={thStyle}>Цена</th>
              <th style={thStyle}>Действия</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} style={{ borderTop: '1px solid #f1f5f9' }}>
                <td style={tdStyle}>{p.name}</td>
                <td style={tdStyle}>${p.price}</td>
                <td style={tdStyle}>
                  <button onClick={() => handleEdit(p)} style={{ ...actionBtn, color: '#4f46e5' }}>Редактировать</button>
                  <button onClick={() => handleDelete(p.id)} style={{ ...actionBtn, color: '#ef4444' }}>Удалить</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const btnStyle = { background: '#4f46e5', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };
const inputStyle = { width: '100%', padding: '12px', margin: '20px 0', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' };
const tableCard = { background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' };
const thStyle = { padding: '15px', color: '#64748b' };
const tdStyle = { padding: '15px' };
const actionBtn = { background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold', marginRight: '15px' };

export default Products;