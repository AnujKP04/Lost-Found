import { useState, useEffect } from 'react';
import { getTickets } from '../../api/ticketApi';
import TicketCard from './TicketCard';
import Spinner from '../common/Spinner';
import './TicketFeed.css';

export default function TicketFeed({ filters = {} }) {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [typeFilter, setTypeFilter] = useState(filters.type || '');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');

  const fetchTickets = async (pageNum = 0) => {
    setLoading(true);
    try {
      const params = { page: pageNum, size: 12 };
      if (typeFilter) params.type = typeFilter;
      if (categoryFilter) params.category = categoryFilter;
      if (statusFilter) params.status = statusFilter;
      if (locationFilter) params.location = locationFilter;

      const res = await getTickets(params);
      setTickets(res.data.content);
      setTotalPages(res.data.totalPages);
      setPage(pageNum);
    } catch (err) {
      console.error('Failed to fetch tickets', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTickets(0); }, [typeFilter, categoryFilter, statusFilter, locationFilter]);

  return (
    <div className="ticket-feed">
      <div className="feed-filters">
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="">All Types</option>
          <option value="LOST">Lost</option>
          <option value="FOUND">Found</option>
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Status</option>
          <option value="OPEN">Open</option>
          <option value="MATCHED">Matched</option>
          <option value="RETURN_INITIATED">Return Initiated</option>
          <option value="CLOSED">Closed</option>
        </select>
        <input
          type="text"
          placeholder="Filter by category..."
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        />
        <input
          type="text"
          placeholder="Filter by location..."
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        />
      </div>

      {loading ? (
        <Spinner />
      ) : tickets.length === 0 ? (
        <div className="feed-empty">
          <span className="feed-empty-icon">📭</span>
          <p>No tickets found</p>
        </div>
      ) : (
        <>
          <div className="feed-grid">
            {tickets.map((ticket, i) => (
              <TicketCard key={ticket.id} ticket={ticket} style={{ animationDelay: `${i * 50}ms` }} />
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
