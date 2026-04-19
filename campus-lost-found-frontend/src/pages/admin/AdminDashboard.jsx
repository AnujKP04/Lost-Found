import { useState, useEffect } from 'react';
import { getAdminDashboard } from '../../api/adminApi';
import Spinner from '../../components/common/Spinner';
import './Admin.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminDashboard()
      .then(res => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  const cards = [
    { label: 'Total Users', value: stats?.totalUsers || 0, icon: '👥', color: 'indigo', desc: 'Registered users' },
    { label: 'Total Tickets', value: stats?.totalTickets || 0, icon: '🎫', color: 'info', desc: 'All tickets created' },
    { label: 'Open Tickets', value: stats?.openTickets || 0, icon: '🟢', color: 'success', desc: 'Currently active' },
    { label: 'Matched', value: stats?.matchedTickets || 0, icon: '🔗', color: 'orange', desc: 'Items matched' },
    { label: 'Closed', value: stats?.closedTickets || 0, icon: '✅', color: 'purple', desc: 'Resolved tickets' },
    { label: 'Total Returns', value: stats?.totalReturns || 0, icon: '📦', color: 'danger', desc: 'Items returned' },
  ];

  // Quick summary values
  const resolveRate = stats?.totalTickets > 0 
    ? Math.round(((stats?.closedTickets || 0) / stats.totalTickets) * 100) 
    : 0;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Admin Dashboard</h1>
        <p>System overview and management</p>
      </div>

      {/* Stats Cards */}
      <div className="admin-stats-grid">
        {cards.map((s, i) => (
          <div key={i} className={`admin-stat-card admin-stat-${s.color}`} style={{ animationDelay: `${i * 80}ms` }}>
            <div className="admin-stat-icon-wrap">
              <span className="admin-stat-icon">{s.icon}</span>
            </div>
            <div className="admin-stat-content">
              <span className="admin-stat-value">{s.value}</span>
              <span className="admin-stat-label">{s.label}</span>
              <span className="admin-stat-desc">{s.desc}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Bar */}
      <div className="admin-summary-section">
        <h2 className="admin-section-title">📊 Quick Summary</h2>
        <div className="admin-summary-grid">
          <div className="summary-item">
            <div className="summary-bar-wrap">
              <div className="summary-bar-label">
                <span>Resolution Rate</span>
                <span className="summary-bar-value">{resolveRate}%</span>
              </div>
              <div className="summary-bar-track">
                <div className="summary-bar-fill fill-indigo" style={{ width: `${resolveRate}%` }}></div>
              </div>
            </div>
          </div>
          <div className="summary-item">
            <div className="summary-bar-wrap">
              <div className="summary-bar-label">
                <span>Open vs Total</span>
                <span className="summary-bar-value">{stats?.openTickets || 0} / {stats?.totalTickets || 0}</span>
              </div>
              <div className="summary-bar-track">
                <div className="summary-bar-fill fill-success" style={{ width: `${stats?.totalTickets > 0 ? Math.round(((stats?.openTickets || 0) / stats.totalTickets) * 100) : 0}%` }}></div>
              </div>
            </div>
          </div>
          <div className="summary-item">
            <div className="summary-bar-wrap">
              <div className="summary-bar-label">
                <span>Match Rate</span>
                <span className="summary-bar-value">{stats?.totalTickets > 0 ? Math.round(((stats?.matchedTickets || 0) / stats.totalTickets) * 100) : 0}%</span>
              </div>
              <div className="summary-bar-track">
                <div className="summary-bar-fill fill-orange" style={{ width: `${stats?.totalTickets > 0 ? Math.round(((stats?.matchedTickets || 0) / stats.totalTickets) * 100) : 0}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
