import { useNotifications } from '../../context/NotificationContext';
import NotificationItem from './NotificationItem';
import Button from '../common/Button';
import './NotificationPanel.css';

export default function NotificationPanel({ isOpen, onClose }) {
  const { notifications, markAllAsRead, unreadCount } = useNotifications();

  if (!isOpen) return null;

  return (
    <>
      <div className="panel-backdrop" onClick={onClose} />
      <div className="notification-panel">
        <div className="panel-header">
          <h3>Notifications</h3>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={markAllAsRead}>
              Mark all read
            </Button>
          )}
        </div>
        <div className="panel-body">
          {notifications.length === 0 ? (
            <div className="panel-empty">
              <span className="empty-icon">🔕</span>
              <p>No notifications yet</p>
            </div>
          ) : (
            notifications.map((n) => (
              <NotificationItem key={n.id} notification={n} onClose={onClose} />
            ))
          )}
        </div>
      </div>
    </>
  );
}
