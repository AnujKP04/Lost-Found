import { useNotifications } from '../../context/NotificationContext';
import './NotificationBell.css';

export default function NotificationBell({ onClick }) {
  const { unreadCount } = useNotifications();

  return (
    <button className={`notification-bell ${unreadCount > 0 ? 'has-unread' : ''}`} onClick={onClick} aria-label="Notifications">
      <span className="bell-icon">🔔</span>
      {unreadCount > 0 && (
        <span className="bell-badge">{unreadCount > 99 ? '99+' : unreadCount}</span>
      )}
    </button>
  );
}
