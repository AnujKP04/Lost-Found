import { useState, useEffect } from 'react';
import { getMyTickets } from '../api/ticketApi';
import TicketCard from '../components/tickets/TicketCard';
import Spinner from '../components/common/Spinner';
import './Dashboard.css';

export default function MyTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [filter, setFilter] = useState('ALL');

  const fetchTickets = async (p = 0) => {
    setLoading(true);
    try {
      const res = await getMyTickets({ page: p, size: 50 });
      setTickets(res.data.content);
      setTotalPages(res.data.totalPages);
      setPage(p);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTickets(); }, []);

  const filteredTickets = filter === 'ALL'
    ? tickets
    : tickets.filter(t => t.type === filter);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>My Tickets</h1>
        <p>View and manage your reported items</p>
      </div>

      {/* Filter Buttons */}
      <div className="ticket-filters">
        {['ALL', 'LOST', 'FOUND'].map(f => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? `filter-active filter-${f.toLowerCase()}` : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'ALL' && '📋 '}
            {f === 'LOST' && '🔍 '}
            {f === 'FOUND' && '📦 '}
            {f.charAt(0) + f.slice(1).toLowerCase()}
            <span className="filter-count">
              {f === 'ALL' ? tickets.length : tickets.filter(t => t.type === f).length}
            </span>
          </button>
        ))}
      </div>

      {loading ? <Spinner /> : filteredTickets.length === 0 ? (
        <div className="feed-empty">
          <span className="feed-empty-icon">🎫</span>
          <p>{filter === 'ALL' ? "You haven't created any tickets yet" : `No ${filter.toLowerCase()} tickets found`}</p>
        </div>
      ) : (
        <>
          <div className="feed-grid">
            {filteredTickets.map((t, i) => (
              <TicketCard key={t.id} ticket={t} style={{ animationDelay: `${i * 50}ms` }} />
            ))}
          </div>
          {totalPages > 1 && (
            <div className="feed-pagination">
              <button disabled={page === 0} onClick={() => fetchTickets(page - 1)}>← Prev</button>
              <span>Page {page + 1} of {totalPages}</span>
              <button disabled={page >= totalPages - 1} onClick={() => fetchTickets(page + 1)}>Next →</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
