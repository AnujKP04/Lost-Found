import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import { useAuth } from "./AuthContext";
import {
  getNotifications,
  markAllAsRead as markAllApi,
  markAsRead as markOneApi,
} from "../api/notificationApi";

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const { token, user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [toastMessage, setToastMessage] = useState(null);
  const eventSourceRef = useRef(null);

  // Load existing notifications
  const loadNotifications = useCallback(async () => {
    if (!token) return;
    try {
      const res = await getNotifications();
      setNotifications(res.data);
      setUnreadCount(res.data.filter((n) => !n.isRead).length);
    } catch (err) {
      console.error("Failed to load notifications", err);
    }
  }, [token]);

  // SSE connection
  useEffect(() => {
    if (!token || !user) return;

    loadNotifications();

    const url = `http://192.168.129.101:8080/api/notifications/stream?token=${token}`;
    const es = new EventSource(url);
    eventSourceRef.current = es;

    es.addEventListener("notification", (event) => {
      try {
        const data = JSON.parse(event.data);
        // Deduplicate: only add if this notification ID doesn't already exist
        setNotifications((prev) => {
          const exists = prev.some((n) => n.id === data.id);
          if (exists) return prev;
          return [data, ...prev];
        });
        setUnreadCount((prev) => prev + 1);
        setToastMessage(data.message);
        setTimeout(() => setToastMessage(null), 5000);
      } catch (err) {
        console.error("Failed to parse SSE notification", err);
      }
    });

    es.onerror = () => {
      console.warn("SSE connection error, will auto-reconnect");
    };

    return () => {
      es.close();
      eventSourceRef.current = null;
    };
  }, [token, user, loadNotifications]);

  const markAsRead = useCallback(async (id) => {
    try {
      await markOneApi(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (err) {
      console.error("Failed to mark as read", err);
    }
  }, []);

  const markAllAsRead = useCallback(async () => {
    try {
      await markAllApi();
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch (err) {
      console.error("Failed to mark all as read", err);
    }
  }, []);

  const dismissToast = useCallback(() => {
    setToastMessage(null);
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        toastMessage,
        markAsRead,
        markAllAsRead,
        dismissToast,
        loadNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context)
    throw new Error(
      "useNotifications must be used within NotificationProvider",
    );
  return context;
};

export default NotificationContext;
