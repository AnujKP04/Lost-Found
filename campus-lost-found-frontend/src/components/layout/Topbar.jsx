import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import NotificationBell from '../notifications/NotificationBell';
import NotificationPanel from '../notifications/NotificationPanel';
import BrandLogo from '../common/BrandLogo';
import defaultAvatar from '../../assets/default-avatar.svg';
import './Topbar.css';

export default function Topbar({ onToggleSidebar, onOpenMobileSidebar, notificationOpen, onToggleNotification, onCloseNotification }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="topbar-hamburger desktop-toggle" onClick={onToggleSidebar} aria-label="Toggle sidebar">
          <span /><span /><span />
        </button>
        <button className="topbar-hamburger mobile-toggle" onClick={onOpenMobileSidebar} aria-label="Open menu">
          <span /><span /><span />
        </button>
        <div className="topbar-title">
          <BrandLogo size="sm" compact />
        </div>
      </div>

      <div className="topbar-right">
        <NotificationBell onClick={onToggleNotification} />
        <div className="topbar-avatar" onClick={() => { onCloseNotification(); navigate('/profile'); }} role="button" tabIndex={0} aria-label="Go to profile">
          <img src={user?.profileImageUrl || defaultAvatar} alt={user?.name || 'Profile'} />
        </div>
      </div>

      <NotificationPanel isOpen={notificationOpen} onClose={onCloseNotification} />
    </header>
  );
}
