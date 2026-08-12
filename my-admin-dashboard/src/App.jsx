import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Employees from './pages/Employees';
import ActivityLog from './pages/ActivityLog';
import './App.css';

export default function App() {
 
  const [products, setProducts] = useState(() => JSON.parse(localStorage.getItem('p')) || []);
  const [employees, setEmployees] = useState(() => JSON.parse(localStorage.getItem('e')) || []);
  const [logs, setLogs] = useState(() => JSON.parse(localStorage.getItem('l')) || []);
  const [notif, setNotif] = useState("");

 
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [role, setRole] = useState(() => localStorage.getItem('role') || 'admin');

  useEffect(() => {
    localStorage.setItem('p', JSON.stringify(products));
    localStorage.setItem('e', JSON.stringify(employees));
    localStorage.setItem('l', JSON.stringify(logs));
    localStorage.setItem('theme', theme);
    localStorage.setItem('role', role);
  }, [products, employees, logs, theme, role]);

  const addLog = (msg) => {
    setLogs(prev => [{ id: Date.now(), msg, time: new Date().toLocaleTimeString() }, ...prev]);
    setNotif(msg);
    setTimeout(() => setNotif(""), 3000);
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const isDark = theme === 'dark';

  return (
    <Router>
      {/* */}
      <div style={{
        ...s.layout,
        background: isDark ? '#07175e' : '#f8fafc',
        color: isDark ? '#d9dcdf' : '#091e50'
      }}>
        
        {notif && <div style={s.notif}>✨ {notif}</div>}
        
        {/* */}
        <aside style={{
          ...s.sidebar,
          background: isDark ? 'linear-gradient(180deg, #15306e 0%, #0a1b64 100%)' : '#ffffff',
          borderRight: isDark ? '1px solid #23344e' : '1px solid #e2e8f0'
        }}>
          <div style={s.logo}>
            WEDDING<br/>
            <span style={{ color: '#a78bfa' }}>PRO</span>
            <div style={{ fontSize: '11px', color: '#64748b', marginTop: '5px', fontWeight: 'normal' }}>
              Роль: <strong style={{ color: '#6366f1' }}>{role.toUpperCase()}</strong>
            </div>
          </div>

          <nav style={s.nav}>
            <Link to="/" style={{ ...s.link, color: isDark ? '#94a3b8' : '#475569' }}>📊 Overview</Link>
            <Link to="/products" style={{ ...s.link, color: isDark ? '#94a3b8' : '#475569' }}>💎 Inventory</Link>
            <Link to="/employees" style={{ ...s.link, color: isDark ? '#94a3b8' : '#475569' }}>🤝 Team</Link>
            
            {/**/}
            {role === 'admin' && (
              <Link to="/logs" style={{ ...s.link, color: isDark ? '#94a3b8' : '#475569' }}>📜 History (Admin)</Link>
            )}
          </nav>

          {/* */}
          <div style={{ marginTop: 'auto', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            
            {/**/}
            <button onClick={toggleTheme} style={{ ...s.btn, background: isDark ? '#4c2497' : '#f1f5f9', color: isDark ? '#fff' : '#3b3499' }}>
              {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>

            {/*  */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '11px', color: '#64748b' }}>Тестировать роль:</label>
              <select 
                value={role} 
                onChange={(e) => setRole(e.target.value)}
                style={{ ...s.select, background: isDark ? '#1e293b' : '#f1f5f9', color: isDark ? '#fff' : '#000' }}
              >
                <option value="admin">Admin</option>
                <option value="manager">Manager</option>
                <option value="guest">Guest (Readonly)</option>
              </select>
            </div>

          </div>
        </aside>

        {/* */}
        <main style={{
          ...s.main,
          background: isDark 
            ? 'radial-gradient(circle at top right, #1e1b4b, #020617)' 
            : 'radial-gradient(circle at top right, #f1f5f9, #cbd5e1)'
        }}>
          <div style={s.container}>
            <Routes>
              {/* */}
              <Route path="/" element={<Dashboard p={products} e={employees} />} />
              <Route path="/products" element={<Products data={products} setData={setProducts} addLog={addLog} role={role} />} />
              <Route path="/employees" element={<Employees data={employees} setData={setEmployees} addLog={addLog} role={role} />} />
              
              {/* */}
              <Route 
                path="/logs" 
                element={role === 'admin' ? <ActivityLog logs={logs} /> : <Navigate to="/" />} 
              />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}


const s = {
  layout: { display: 'flex', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif", transition: 'background 0.3s, color 0.3s' },
  sidebar: { width: '280px', minWidth: '280px', padding: '40px 20px', display: 'flex', flexDirection: 'column', transition: 'background 0.3s, border-color 0.3s' },
  logo: { fontSize: '24px', fontWeight: '900', marginBottom: '40px', paddingLeft: '15px', lineHeight: '1.2' },
  nav: { display: 'flex', flexDirection: 'column', gap: '8px' },
  link: { textDecoration: 'none', padding: '15px 20px', borderRadius: '12px', transition: '0.3s', fontWeight: '500' },
  main: { flex: 1, padding: '30px', transition: 'background 0.3s' },
  container: { maxWidth: '1200px', margin: '0 auto' },
  notif: { position: 'fixed', bottom: '30px', right: '30px', background: '#6366f1', color: 'white', padding: '16px 30px', borderRadius: '16px', zIndex: 1000, boxShadow: '0 20px 40px rgba(99, 53, 160, 0.4)' },
  
  
  btn: { padding: '10px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '13px', transition: '0.2s' },
  select: { padding: '10px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '500', fontSize: '13px', outline: 'none' }
};