import { useState, useEffect } from 'react';
import { getAdminTickets, deleteAdminTicket } from '../../api/adminApi';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Spinner from '../../components/common/Spinner';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

export default function AdminTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [deleting, setDeleting] = useState(null);
  const navigate = useNavigate();

  const fetchTickets = async (p = 0) => {
    setLoading(true);
    try {
      const res = await getAdminTickets({ page: p, size: 10 });
      setTickets(res.data.content);
      setTotalPages(res.data.totalPages);
      setPage(p);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchTickets(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this ticket?')) return;
    setDeleting(id);
    try {
      await deleteAdminTicket(id);
      setTickets(prev => prev.filter(t => t.id !== id));
    } catch (err) { console.error(err); }
    finally { setDeleting(null); }
  };

  if (loading) return <Spinner />;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>All Tickets</h1>
        <p>Manage all reported items</p>
      </div>
      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Type</th>
              <th>Category</th>
              <th>Status</th>
              <th>Created By</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map(t => (
              <tr key={t.id}>
                <td>#{t.id}</td>
                <td className="table-title" onClick={() => navigate(`/tickets/${t.id}`)} style={{cursor:'pointer', color:'var(--color-indigo)', fontWeight: '600'}}>
                  {t.title}
                </td>
                <td><Badge status={t.type} size="sm" /></td>
                <td>{t.category || '-'}</td>
                <td><Badge status={t.status} size="sm" /></td>
                <td>{t.createdByName}</td>
                <td>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(t.id)} loading={deleting === t.id}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="feed-pagination">
          <button disabled={page === 0} onClick={() => fetchTickets(page - 1)}>← Prev</button>
          <span>Page {page + 1} of {totalPages}</span>
          <button disabled={page >= totalPages - 1} onClick={() => fetchTickets(page + 1)}>Next →</button>
        </div>
      )}
    </div>
  );
}
