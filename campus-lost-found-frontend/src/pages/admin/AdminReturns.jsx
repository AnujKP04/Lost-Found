import { useState, useEffect } from 'react';
import { getAdminReturns } from '../../api/adminApi';
import Badge from '../../components/common/Badge';
import Spinner from '../../components/common/Spinner';
import './Admin.css';

export default function AdminReturns() {
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    getAdminReturns()
      .then(res => setReturns(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Returns Audit</h1>
        <p>Read-only audit trail of all item returns</p>
      </div>

      {selectedImage && (
        <div className="proof-overlay" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="Proof" onClick={(e) => e.stopPropagation()} />
        </div>
      )}

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Ticket</th>
              <th>Returned By</th>
              <th>Type</th>
              <th>Receiver</th>
              <th>Status</th>
              <th>Proof</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {returns.map(r => (
              <tr key={r.id}>
                <td>#{r.id}</td>
                <td>{r.ticketTitle} (#{r.ticketId})</td>
                <td>{r.returnedByName}</td>
                <td><Badge status={r.returnType} size="sm" /></td>
                <td>{r.receivedByName || '-'}</td>
                <td><Badge status={r.status} size="sm" /></td>
                <td>
                  {r.proofImageUrl ? (
                    <img
                      src={r.proofImageUrl}
                      alt="Proof"
                      className="proof-thumb"
                      onClick={() => setSelectedImage(r.proofImageUrl)}
                    />
                  ) : (
                    <span className="no-proof">—</span>
                  )}
                </td>
                <td className="table-date">{new Date(r.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {returns.length === 0 && (
        <div className="feed-empty">
          <span className="feed-empty-icon">📋</span>
          <p>No return records yet</p>
        </div>
      )}
    </div>
  );
}
