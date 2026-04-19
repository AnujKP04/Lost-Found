import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { getTicketById, deleteTicket } from '../api/ticketApi';
import { useAuth } from '../context/AuthContext';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import Spinner from '../components/common/Spinner';
import ReturnFlowModal from '../components/return/ReturnFlowModal';
import ScenarioA from '../components/return/ScenarioA';
import './TicketDetailPage.css';

function timeAgo(dateStr) {
  if (!dateStr) return '';
  const now = new Date();
  const past = new Date(dateStr);
  const diff = Math.floor((now - past) / 1000);
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
  return `${Math.floor(diff / 86400)} days ago`;
}

export default function TicketDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAdmin } = useAuth();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [returnModalOpen, setReturnModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Get sourceTicketId from navigation state (when coming from a match notification)
  const sourceTicketId = location.state?.sourceTicketId;

  const fetchTicket = async () => {
    try {
      const res = await getTicketById(id);
      setTicket(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTicket(); }, [id]);

  const handleDeleteConfirm = async () => {
    setDeleting(true);
    try {
      await deleteTicket(id);
      setDeleteModalOpen(false);
      navigate('/my-tickets');
    } catch (err) {
      console.error(err);
      setDeleting(false);
    }
  };

  if (loading) return <Spinner />;
  if (!ticket) return <div className="page-container"><p>Ticket not found</p></div>;

  const isOwner = user?.id === ticket.createdById;
  const canReturn = ticket.type === 'FOUND' && isOwner && ticket.status === 'OPEN';

  return (
    <div className="page-container">
      <div className="ticket-detail">
        <div className="detail-header">
          <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
          <div className="detail-badges">
            <Badge status={ticket.type} size="md" />
            <Badge status={ticket.status} size="md" />
          </div>
        </div>

        {/* Match banner — shown when user arrived from a match notification */}
        {sourceTicketId && (
          <div className="match-banner">
            <div className="match-banner-content">
              <span className="match-banner-icon">🔗</span>
              <span className="match-banner-text">
                This ticket was matched with yours! Review the details below.
              </span>
            </div>
            <button
              className="match-banner-btn"
              onClick={() => navigate(`/tickets/${sourceTicketId}`)}
            >
              🎫 View Your Ticket
            </button>
          </div>
        )}

        <div className="detail-content">
          {ticket.imageUrl && (
            <div className="detail-image">
              <img
                src={ticket.imageUrl}
                alt={ticket.title}
                onClick={() => setLightboxOpen(true)}
              />
            </div>
          )}

          <div className="detail-info">
            <h1>{ticket.title}</h1>

            <div className="detail-meta-grid">
              {ticket.category && (
                <div className="detail-meta-item">
                  <span className="meta-label">📁 Category</span>
                  <span className="meta-value">{ticket.category}</span>
                </div>
              )}
              {ticket.location && (
                <div className="detail-meta-item">
                  <span className="meta-label">📍 Location</span>
                  <span className="meta-value">{ticket.location}</span>
                </div>
              )}
              <div className="detail-meta-item">
                <span className="meta-label">🕐 Posted</span>
                <span className="meta-value">{timeAgo(ticket.createdAt)}</span>
              </div>
              <div className="detail-meta-item">
                <span className="meta-label">👤 Posted by</span>
                <span className="meta-value">{ticket.createdByName}</span>
              </div>

              {ticket.createdByEmail && (
                <div className="detail-meta-item">
                  <span className="meta-label">✉️ Contact Email</span>
                  <span className="meta-value">{ticket.createdByEmail}</span>
                </div>
              )}

              {ticket.createdByPhone && (
                <div className="detail-meta-item">
                  <span className="meta-label">📞 Contact Phone</span>
                  <span className="meta-value">{ticket.createdByPhone}</span>
                </div>
              )}
            </div>

            {ticket.description && (
              <div className="detail-description">
                <h3>Description</h3>
                <p>{ticket.description}</p>
              </div>
            )}

            {ticket.hashtags && (
              <div className="detail-tags">
                {ticket.hashtags.split(',').map((tag, i) => (
                  <span key={i} className="hash-tag">#{tag.trim()}</span>
                ))}
              </div>
            )}

            {/* Return flow for FOUND ticket owners */}
            {canReturn && (
              <div className="detail-actions">
                <Button onClick={() => setReturnModalOpen(true)} size="lg">
                  📦 Mark as Returned
                </Button>
              </div>
            )}

            {/* Owner/Admin delete */}
            {(isAdmin || (isOwner && ticket.status !== 'CLOSED')) && (
              <div className="detail-actions">
                <Button variant="danger" onClick={() => setDeleteModalOpen(true)} loading={deleting}>
                  🗑️ Delete Ticket
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <ReturnFlowModal
        isOpen={returnModalOpen}
        onClose={() => setReturnModalOpen(false)}
        ticket={ticket}
        onComplete={fetchTicket}
      />

      {/* Image Lightbox */}
      {lightboxOpen && ticket.imageUrl && (
        <div
          className="image-lightbox-overlay"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="lightbox-container"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="lightbox-close-btn"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close image"
            >
              ✕
            </button>
            <img src={ticket.imageUrl} alt={ticket.title} />
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div className="image-lightbox-overlay" onClick={() => setDeleteModalOpen(false)}>
          <div
            className="delete-modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Delete Ticket</h3>
            <p>Are you sure you want to delete this ticket? This action cannot be undone.</p>
            <div className="delete-modal-actions">
              <Button variant="secondary" onClick={() => setDeleteModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={handleDeleteConfirm} loading={deleting}>
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
