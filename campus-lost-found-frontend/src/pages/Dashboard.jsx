import { useState, useEffect } from 'react';
import { getTickets } from '../api/ticketApi';
import TicketFeed from '../components/tickets/TicketFeed';
import './Dashboard.css';

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, lost: 0, found: 0, open: 0, closed: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [all, lost, found, open, closed] = await Promise.all([
          getTickets({ page: 0, size: 1 }),
          getTickets({ page: 0, size: 1, type: 'LOST' }),
          getTickets({ page: 0, size: 1, type: 'FOUND' }),
          getTickets({ page: 0, size: 1, status: 'OPEN' }),
          getTickets({ page: 0, size: 1, status: 'CLOSED' }),
        ]);
        setStats({
          total: all.data.totalElements,
          lost: lost.data.totalElements,
          found: found.data.totalElements,
          open: open.data.totalElements,
          closed: closed.data.totalElements,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    { label: 'Total Tickets', value: stats.total, icon: '🎫', color: 'indigo' },
    { label: 'Lost Items', value: stats.lost, icon: '🔍', color: 'danger' },
    { label: 'Found Items', value: stats.found, icon: '📦', color: 'info' },
    { label: 'Open', value: stats.open, icon: '🟢', color: 'warning' },
    { label: 'Resolved', value: stats.closed, icon: '✅', color: 'success' },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Overview of campus lost & found activity</p>
      </div>

      <div className="stats-grid">
        {statCards.map((s, i) => (
          <div key={i} className={`stat-card stat-${s.color}`} style={{ animationDelay: `${i * 80}ms` }}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-info">
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="section">
        <h2 className="section-title">Recent Tickets</h2>
        <TicketFeed />
      </div>
    </div>
  );
}
