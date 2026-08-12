import React from 'react';

const ActivityLog = ({ logs = [] }) => {
  return (
    <div style={v.container}>
      <div style={v.header}>
        <h1>📜 System Activity Log</h1>
        <p style={{color: '#6366f1'}}>Track all changes in your Wedding Organizer</p>
      </div>

      <div style={v.card}>
        {logs.length === 0 ? (
          <p style={v.empty}>No activity recorded yet.</p>
        ) : (
          <div style={v.list}>
            {logs.map(log => (
              <div key={log.id} style={v.item}>
                <div style={v.timeBadge}>{log.time}</div>
                <div style={v.msg}>
                  <span style={v.icon}>⚡</span> {log.msg}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const v = {
  container: { animation: 'fadeIn 0.6s ease' },
  header: { marginBottom: '30px' },
  card: { background: 'white', borderRadius: '24px', padding: '20px', boxShadow: '0 10px 30px rgba(99, 102, 241, 0.1)' },
  empty: { textAlign: 'center', padding: '40px', color: '#94a3b8' },
  item: { display: 'flex', alignItems: 'center', padding: '15px', borderBottom: '1px solid #f1f5f9', gap: '20px' },
  timeBadge: { background: '#e0e7ff', color: '#4338ca', padding: '5px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', minWidth: '80px', textAlign: 'center' },
  msg: { color: '#1e293b', fontSize: '15px', fontWeight: '500' },
  icon: { marginRight: '10px' }
};

export default ActivityLog;