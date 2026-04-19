import './Badge.css';

const statusColors = {
  OPEN: 'info',
  MATCHED: 'warning',
  RETURN_INITIATED: 'orange',
  CLOSED: 'success',
  LOST: 'danger',
  FOUND: 'success',
  PENDING_CONFIRMATION: 'warning',
  CONFIRMED: 'success',
  REJECTED: 'danger',
  AUTO_CLOSED: 'success',
  USER: 'info',
  ADMIN: 'indigo',
};

export default function Badge({ status, label, size = 'sm' }) {
  const color = statusColors[status] || 'info';
  const displayText = label || status?.replace(/_/g, ' ');
  return (
    <span className={`badge badge-${color} badge-${size}`}>
      {displayText}
    </span>
  );
}
