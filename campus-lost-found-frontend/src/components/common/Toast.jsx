import { useNotifications } from '../../context/NotificationContext';
import './Toast.css';

export default function Toast() {
  const { toastMessage, dismissToast } = useNotifications();

  if (!toastMessage) return null;

  return (
    <div className="toast" onClick={dismissToast}>
      <div className="toast-icon">🔔</div>
      <div className="toast-content">
        <p className="toast-title">New Notification</p>
        <p className="toast-message">{toastMessage}</p>
      </div>
      <button className="toast-close" onClick={dismissToast}>✕</button>
    </div>
  );
}
