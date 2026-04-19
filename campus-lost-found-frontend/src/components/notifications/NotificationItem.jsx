import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotifications } from '../../context/NotificationContext';
import { confirmReturn, rejectReturn } from '../../api/returnApi';
import Button from '../common/Button';
import './NotificationItem.css';

function timeAgo(dateStr) {
  const now = new Date();
  const past = new Date(dateStr);
  const diff = Math.floor((now - past) / 1000);
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function NotificationItem({ notification, onClose }) {
  const { markAsRead, loadNotifications } = useNotifications();
  const navigate = useNavigate();

  const parsedReturnId = (() => {
    if (notification?.returnId === null || notification?.returnId === undefined) return null;
    const value = notification.returnId;
    if (value === '') return null;
    const n = Number(value);
    return Number.isNaN(n) ? null : n;
  })();

  const [actionLoading, setActionLoading] = useState(null); // 'confirm' | 'reject' | null

  const handleConfirm = async (e) => {
    e.stopPropagation();
    if (!parsedReturnId) return;

    try {
      setActionLoading('confirm');
      await confirmReturn(parsedReturnId);
      await markAsRead(notification.id);
      await loadNotifications();
      onClose();
      navigate(`/tickets/${notification.ticketId}`);
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (e) => {
    e.stopPropagation();
    if (!parsedReturnId) return;

    try {
      setActionLoading('reject');
      await rejectReturn(parsedReturnId);
      await markAsRead(notification.id);
      await loadNotifications();
      onClose();
      navigate(`/tickets/${notification.ticketId}`);
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(null);
    }
  };

  const handleClick = () => {
    if (!notification.isRead) markAsRead(notification.id);
    if (notification.ticketId) {
      const navState = {};
      if (notification.type === 'MATCH_FOUND' && notification.sourceTicketId) {
        navState.sourceTicketId = notification.sourceTicketId;
      }
      navigate(`/tickets/${notification.ticketId}`, { state: navState });
      onClose();
    }
  };

  const showReturnActions =
    notification?.type === 'RETURN_REQUESTED' &&
    parsedReturnId !== null &&
    Boolean(notification?.ticketId);

  return (
    <div className={`notification-item ${!notification.isRead ? 'unread' : ''}`} onClick={handleClick}>
      <div className="notif-icon">
        {notification.type === 'MATCH_FOUND' && '🔗'}
        {notification.type === 'RETURN_REQUESTED' && '📦'}
        {notification.type === 'RETURN_CONFIRMED' && '✅'}
        {notification.type === 'RETURN_REJECTED' && '❌'}
        {!notification.type && '🔔'}
      </div>
      <div className="notif-content">
        <p className="notif-message">{notification.message}</p>
        <span className="notif-time">{timeAgo(notification.createdAt)}</span>

        {showReturnActions && (
          <div className="notif-actions" onClick={(e) => e.stopPropagation()}>
            <Button
              variant="danger"
              size="sm"
              onClick={handleReject}
              loading={actionLoading === 'reject'}
              disabled={actionLoading !== null}
            >
              ❌ Reject
            </Button>
            <Button
              variant="success"
              size="sm"
              onClick={handleConfirm}
              loading={actionLoading === 'confirm'}
              disabled={actionLoading !== null}
            >
              ✅ Confirm
            </Button>
          </div>
        )}
      </div>
      {!notification.isRead && <span className="notif-dot" />}
    </div>
  );
}
