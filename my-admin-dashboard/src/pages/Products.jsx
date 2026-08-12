import React, { useState } from 'react';
import { useDataManager } from '../hooks/useDataManager';

const Products = ({ data = [], setData, addLog }) => {
  const [filters, setFilters] = useState({ search: "", category: "All", sort: { key: 'name', dir: 'asc' } });
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  const filtered = useDataManager(data, filters);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((page - 1) * itemsPerPage, page * itemsPerPage);

 
  const exportToCSV = () => {
    const headers = ["Name,Category,Price,Stock\n"];
    const rows = data.map(p => `${p.name},${p.category},${p.price},${p.stock || 0}`).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "inventory_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addLog("Inventory data exported to CSV");
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const newP = {
      id: Date.now(),
      name: fd.get('name'),
      price: Number(fd.get('price')),
      category: fd.get('category'),
      stock: fd.get('stock') || 0
    };
    setData([...data, newP]);
    addLog(`Product added: ${newP.name}`);
    e.target.reset();
  };

  const startEdit = (p) => { 
    setEditId(p.id); 
    setEditForm(p); 
  };

  const saveEdit = () => {
    setData(data.map(x => x.id === editId ? editForm : x));
    addLog(`Product updated: ${editForm.name}`);
    setEditId(null);
  };

  return (
    <div style={st.page}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#1e293b', fontSize: '28px' }}>💍 Wedding Inventory</h1>
        <button onClick={exportToCSV} style={st.btnExport}>📥 Export CSV</button>
      </div>
      
      {/*  */}
      <form onSubmit={handleAdd} style={st.addForm}>
        <div style={st.inputGroup}>
          <input name="name" placeholder="Service/Item Name" required style={st.in} />
          <select name="category" style={st.in}>
            <option value="Venue">Venue</option>
            <option value="Catering">Catering</option>
            <option value="Decor">Decor & Flowers</option>
            <option value="Photography">Photography</option>
            <option value="Entertainment">Entertainment</option>
          </select>
          <input name="price" type="number" placeholder="Price ($)" required style={st.in} />
          <button type="submit" style={st.btnSave}>+ Add Item</button>
        </div>
      </form>

      {/*  */}
      <input 
        style={st.searchIn} 
        placeholder="🔍 Search items by name or category..." 
        onChange={e => { setFilters({...filters, search: e.target.value}); setPage(1); }} 
      />

      <div style={st.card}>
        <table style={st.table}>
          <thead>
            <tr style={st.trH}>
              <th style={st.th}>Name</th>
              <th style={st.th}>Category</th>
              <th style={st.th}>Price</th>
              <th style={st.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map(p => (
              <tr key={p.id} style={st.tr}>
                {editId === p.id ? (
                  <>
                    <td style={st.td}><input value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} style={st.inTable}/></td>
                    <td style={st.td}>
                      <select value={editForm.category} onChange={e => setEditForm({...editForm, category: e.target.value})} style={st.inTable}>
                        <option value="Venue">Venue</option>
                        <option value="Catering">Catering</option>
                        <option value="Decor">Decor</option>
                        <option value="Photography">Photography</option>
                      </select>
                    </td>
                    <td style={st.td}><input type="number" value={editForm.price} onChange={e => setEditForm({...editForm, price: Number(e.target.value)})} style={st.inTable}/></td>
                    <td style={st.td}>
                      <button onClick={saveEdit} style={st.btnOk}>Save</button>
                      <button onClick={() => setEditId(null)} style={{...st.btnDel, color: '#94a3b8', marginLeft: '10px'}}>Cancel</button>
                    </td>
                  </>
                ) : (
                  <>
                    <td style={{...st.td, fontWeight: '600'}}>{p.name}</td>
                    <td style={st.td}><span style={st.badge}>{p.category}</span></td>
                    <td style={{...st.td, color: '#10b981', fontWeight: '700'}}>${p.price}</td>
                    <td style={st.td}>
                      <button onClick={() => startEdit(p)} style={st.btnEdit}>✎ Edit</button>
                      <button onClick={() => { if(window.confirm("Delete item?")) { setData(data.filter(x => x.id !== p.id)); addLog(`Deleted: ${p.name}`); } }} style={st.btnDel}>✕ Remove</button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {/*  */}
        {totalPages > 1 && (
          <div style={st.pagination}>
            {Array.from({length: totalPages}, (_, i) => (
              <button 
                key={i} 
                onClick={() => setPage(i+1)} 
                style={{...st.pageBtn, background: page === i+1 ? '#6366f1' : '#e2e8f0', color: page === i+1 ? 'white' : '#64748b'}}
              >
                {i+1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const st = {
  page: { animation: 'fadeIn 0.5s ease' },
  addForm: { marginBottom: '25px', background: 'white', padding: '20px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' },
  inputGroup: { display: 'flex', gap: '10px', flexWrap: 'wrap' },
  in: { background: '#f8fafc', border: '1px solid #e2e8f0', color: '#1e293b', padding: '12px', borderRadius: '10px', flex: 1, outline: 'none' },
  searchIn: { width: '100%', padding: '14px', marginBottom: '25px', borderRadius: '12px', border: '1px solid #e2e8f0', background: 'white', color: '#1e293b', outline: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' },
  inTable: { background: 'white', border: '1px solid #6366f1', color: '#1e293b', padding: '5px', borderRadius: '6px', width: '90%' },
  card: { background: 'white', borderRadius: '16px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' },
  table: { width: '100%', borderCollapse: 'collapse' },
  trH: { background: '#f8fafc', textAlign: 'left' },
  th: { padding: '18px', color: '#64748b', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' },
  td: { padding: '18px', borderBottom: '1px solid #f1f5f9', color: '#334155' },
  tr: { transition: '0.2s' },
  btnSave: { background: '#6366f1', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' },
  btnExport: { background: '#10b981', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 4px 12px rgba(16, 185, 129, 0.2)' },
  btnEdit: { background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer', fontWeight: '600', marginRight: '15px' },
  btnDel: { background: 'none', border: 'none', color: '#f43f5e', cursor: 'pointer', fontWeight: '600' },
  btnOk: { background: '#10b981', color: 'white', border: 'none', padding: '6px 15px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  badge: { background: 'rgba(99, 102, 241, 0.1)', color: '#6366f1', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: '600' },
  pagination: { padding: '20px', display: 'flex', justifyContent: 'center', gap: '8px', background: 'white' },
  pageBtn: { border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }
};

export default Products;