import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Dashboard = ({ p, e }) => {
  
  const chartData = p.map(x => ({ name: x.name, price: x.price }));
  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#a855f7'];

 
  const totalBudget = p.reduce((sum, item) => sum + (Number(item.price) || 0), 0);

  return (
    <div style={st.container}>
      <h1 style={{ color: '#1e293b', marginBottom: '30px', fontSize: '28px' }}>📊 Analytics Overview</h1>
      
      {/*  */}
      <div style={st.statsGrid}>
        <div style={st.statCard}>
          <span style={st.statLabel}>Total Services</span>
          <div style={st.statVal}>{p.length}</div>
          <div style={{...st.indicator, background: '#e0e7ff', color: '#4338ca'}}>Inventory</div>
        </div>
        
        <div style={st.statCard}>
          <span style={st.statLabel}>Active Staff</span>
          <div style={st.statVal}>{e.length}</div>
          <div style={{...st.indicator, background: '#dcfce7', color: '#15803d'}}>Team</div>
        </div>

        <div style={st.statCard}>
          <span style={st.statLabel}>Total Est. Budget</span>
          <div style={{...st.statVal, color: '#10b981'}}>${totalBudget}</div>
          <div style={{...st.indicator, background: '#fef3c7', color: '#92400e'}}>Finance</div>
        </div>
      </div>

      {/*  */}
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'30px', marginTop:'30px'}}>
        <div style={st.chartCard}>
          <h3 style={st.chartTitle}>Service Pricing (Bar)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={st.tooltip} />
              <Bar dataKey="price" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={st.chartCard}>
          <h3 style={st.chartTitle}>Budget Distribution (Pie)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={p} dataKey="price" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={60} paddingAngle={5}>
                {p.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const st = {
  container: { animation: 'fadeIn 0.5s ease' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '25px' },
  statCard: { 
    background: 'white', 
    padding: '25px', 
    borderRadius: '20px', 
    boxShadow: '0 10px 25px rgba(0,0,0,0.03)', 
    border: '1px solid #e2e8f0',
    position: 'relative'
  },
  statLabel: { color: '#64748b', fontSize: '14px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' },
  statVal: { fontSize: '32px', fontWeight: '800', marginTop: '10px', color: '#1e293b' },
  indicator: { position: 'absolute', top: '20px', right: '20px', padding: '4px 10px', borderRadius: '8px', fontSize: '11px', fontWeight: '700' },
  
  chartCard: { 
    background: 'white', 
    padding: '25px', 
    borderRadius: '20px', 
    boxShadow: '0 10px 25px rgba(0,0,0,0.03)', 
    border: '1px solid #e2e8f0' 
  },
  chartTitle: { marginBottom: '20px', color: '#475569', fontSize: '16px' },
  tooltip: { background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 10px 15px rgba(0,0,0,0.1)' }
};

export default Dashboard;