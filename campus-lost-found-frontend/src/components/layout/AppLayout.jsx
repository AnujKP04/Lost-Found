import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import Toast from '../common/Toast';
import './AppLayout.css';

export default function AppLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  const closeNotification = () => setNotificationOpen(false);

  return (
    <div className={`app-layout ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      {mobileSidebarOpen && (
        <div className="mobile-overlay" onClick={() => setMobileSidebarOpen(false)} />
      )}
      <Sidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onNavClick={closeNotification}
      />
      <div className="main-area" onClick={(e) => {
        // Close notification if clicking in the main content area (not the topbar notification button)
        if (notificationOpen && !e.target.closest('.notification-bell') && !e.target.closest('.notification-panel')) {
          closeNotification();
        }
      }}>
        <Topbar
          onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          notificationOpen={notificationOpen}
          onToggleNotification={() => setNotificationOpen(!notificationOpen)}
          onCloseNotification={closeNotification}
        />
        <main className="content-area">
          <Outlet />
        </main>
      </div>
      <Toast />
    </div>
  );
}
