import { useNavigate } from 'react-router-dom';
import Badge from '../common/Badge';
import './TicketCard.css';

function timeAgo(dateStr) {
  if (!dateStr) return '';
  const now = new Date();
  const past = new Date(dateStr);
  const diff = Math.floor((now - past) / 1000);
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function TicketCard({ ticket, style }) {
  const navigate = useNavigate();

  return (
    <div className="ticket-card" onClick={() => navigate(`/tickets/${ticket.id}`)} style={style}>
      {ticket.imageUrl && (
        <div className="ticket-card-image">
          <img src={ticket.imageUrl} alt={ticket.title} />
          <Badge status={ticket.type} />
        </div>
      )}
      {!ticket.imageUrl && (
        <div className="ticket-card-image ticket-card-placeholder">
          <span>{ticket.type === 'LOST' ? '🔍' : '📦'}</span>
          <Badge status={ticket.type} />
        </div>
      )}
      <div className="ticket-card-body">
        <h4 className="ticket-card-title">{ticket.title}</h4>
        <p className="ticket-card-desc">{ticket.description}</p>
        <div className="ticket-card-meta">
          {ticket.category && <span className="meta-tag">📁 {ticket.category}</span>}
          {ticket.location && <span className="meta-tag">📍 {ticket.location}</span>}
        </div>
        <div className="ticket-card-footer">
          <div className="ticket-card-author">
            <div className="author-avatar">
              {ticket.createdByProfileImage ? (
                <img src={ticket.createdByProfileImage} alt="" />
              ) : (
                <span>{ticket.createdByName?.charAt(0)?.toUpperCase()}</span>
              )}
            </div>
            <span className="author-name">{ticket.createdByName}</span>
          </div>
          <div className="ticket-card-right">
            <Badge status={ticket.status} size="sm" />
            <span className="ticket-time">{timeAgo(ticket.createdAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
