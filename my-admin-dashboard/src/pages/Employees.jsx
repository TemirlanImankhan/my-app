import React, { useState } from 'react';
import { useFilter } from '../hooks/useDataManager';

const Employees = ({ data = [], setData, addLog }) => {
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", position: "" });
  
 
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  const filtered = useFilter(data, search);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((page - 1) * itemsPerPage, page * itemsPerPage);

 
  const handleAdd = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const pos = formData.get('pos');
    
    if (name && pos) {
      setData([...data, { id: Date.now(), name, position: pos, status: 'Active' }]);
      addLog(`Staff member ${name} added to the team`);
      e.target.reset();
    }
  };


  const startEdit = (e) => {
    setEditId(e.id);
    setEditForm({ name: e.name, position: e.position });
  };

  const saveEdit = (id) => {
    setData(data.map(item => item.id === id ? { ...item, ...editForm } : item));
    setEditId(null);
    addLog(`Staff member ${editForm.name} updated`);
  };

  return (
    <div style={st.container}>
      <div style={st.header}>
        <h1>👥 Staff Management</h1>
      </div>

      {/*  */}
      <form onSubmit={handleAdd} style={st.addForm}>
        <input name="name" placeholder="Full Name" required style={st.shortInput} />
        <input name="pos" placeholder="Position (e.g. Planner)" required style={st.shortInput} />
        <button type="submit" style={st.btn}>+ Hire Staff</button>
      </form>
      
      <input 
        style={st.input} 
        placeholder="🔍 Search staff members..." 
        onChange={e => { setSearch(e.target.value); setPage(1); }} 
      />

      <div style={st.card}>
        <table style={st.table}>
          <thead>
            <tr style={{background: '#2d345e', borderBottom: '2px solid #313655'}}>
              <th style={st.th}>Full Name</th>
              <th style={st.th}>Position</th>
              <th style={st.th}>Status</th>
              <th style={st.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map(e => (
              <tr key={e.id} style={st.tr}>
                {editId === e.id ? (
                  <>
                    <td style={st.td}>
                      <input 
                        value={editForm.name} 
                        onChange={val => setEditForm({...editForm, name: val.target.value})}
                        style={st.tableInput}
                      />
                    </td>
                    <td style={st.td}>
                      <input 
                        value={editForm.position} 
                        onChange={val => setEditForm({...editForm, position: val.target.value})}
                        style={st.tableInput}
                      />
                    </td>
                    <td style={st.td}><span style={st.badge}>{e.status}</span></td>
                    <td style={st.td}>
                      <button onClick={() => saveEdit(e.id)} style={{...st.delBtn, color: '#10b981'}}>Save</button>
                      <button onClick={() => setEditId(null)} style={{...st.delBtn, marginLeft: '10px'}}>Cancel</button>
                    </td>
                  </>
                ) : (
                  <>
                    <td style={st.td}>{e.name}</td>
                    <td style={st.td}>{e.position}</td>
                    <td style={st.td}><span style={st.badge}>{e.status}</span></td>
                    <td style={st.td}>
                      <button onClick={() => startEdit(e)} style={{...st.delBtn, color: '#818cf8', marginRight: '10px'}}>✎ Edit</button>
                      <button 
                        onClick={() => { if(window.confirm("Remove this staff member?")) { setData(data.filter(x => x.id !== e.id)); addLog(`Staff ${e.name} removed`); } }}
                        style={st.delBtn}
                      >✕ Remove</button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        
        {/* */}
        {totalPages > 1 && (
          <div style={st.pagination}>
            {Array.from({ length: totalPages }, (_, i) => (
              <button 
                key={i} 
                onClick={() => setPage(i + 1)}
                style={{
                  ...st.pageBtn,
                  background: page === i + 1 ? '#6366f1' : '#334155'
                }}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 && <p style={{padding:'20px', textAlign:'center', color:'#3f4753'}}>No staff found</p>}
      </div>
    </div>
  );
};

const st = {
  container: { animation: 'fadeIn 0.5s ease' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
  addForm: { display: 'flex', gap: '10px', marginBottom: '20px', background: '#1e293b', padding: '15px', borderRadius: '12px', border: '1px solid #334155' },
  shortInput: { flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #334155', background: '#0f172a', color: 'white', outline: 'none' },
  btn: { background: '#6366f1', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '10px', cursor: 'pointer', fontWeight: '600' },
  input: { width: '100%', padding: '14px', marginBottom: '25px', borderRadius: '12px', border: '1px solid #17253a', background: '#1e293b', color: 'white', outline: 'none' },
  card: { background: '#1e293b', borderRadius: '16px', border: '1px solid #1b2431', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '18px', textAlign: 'left', color: '#3b4d66', fontSize: '13px', textTransform: 'uppercase' },
  td: { padding: '18px', color: '#e2e8f0' },
  tr: { borderBottom: '1px solid #334155', transition: '0.2s' },
  badge: { background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '4px 10px', borderRadius: '6px', fontSize: '12px' },
  delBtn: { color: '#f43f5e', border: 'none', background: 'none', cursor: 'pointer', fontWeight: '600' },
  tableInput: { background: '#0f172a', color: 'white', border: '1px solid #5254f1', padding: '5px', borderRadius: '4px', width: '90%' },
  pagination: { padding: '15px', display: 'flex', justifyContent: 'center', gap: '8px', borderTop: '1px solid #334155' },
  pageBtn: { color: 'white', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' }
};

export default Employees;