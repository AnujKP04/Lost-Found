import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import BrandLogo from '../common/BrandLogo';
import defaultAvatar from '../../assets/default-avatar.svg';
import './Sidebar.css';

const userMenuItems = [
  { path: '/dashboard', icon: '🏠', label: 'Dashboard' },
  { path: '/my-tickets', icon: '🎫', label: 'My Tickets' },
  { path: '/create-ticket', icon: '➕', label: 'Create Ticket' },
  { path: '/profile', icon: '👤', label: 'Profile' },
];

const adminMenuItems = [
  { path: '/admin', icon: '📊', label: 'Admin Dashboard' },
  { path: '/admin/tickets', icon: '🎫', label: 'All Tickets' },
  { path: '/admin/users', icon: '👥', label: 'Users' },
  { path: '/admin/returns', icon: '🔄', label: 'Returns' },
];

export default function Sidebar({ collapsed, mobileOpen, onCloseMobile, onNavClick }) {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleNavClick = () => {
    onCloseMobile();
    if (onNavClick) onNavClick();
  };

  const menuItems = isAdmin
    ? [...userMenuItems, { divider: true }, ...adminMenuItems]
    : userMenuItems;

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <BrandLogo size="sm" showText={!collapsed} compact />
        </div>
        <button className="mobile-close" onClick={onCloseMobile}>✕</button>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item, i) =>
          item.divider ? (
            <div key={i} className="sidebar-divider">
              {!collapsed && <span>Admin</span>}
            </div>
          ) : (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/dashboard' || item.path === '/admin'}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={handleNavClick}
              title={collapsed ? item.label : undefined}
            >
              <span className="link-icon">{item.icon}</span>
              {!collapsed && <span className="link-label">{item.label}</span>}
            </NavLink>
          )
        )}
      </nav>

      <div className="sidebar-footer">
        {!collapsed && user && (
          <div className="sidebar-user">
            <div className="user-avatar-small">
              <img src={user.profileImageUrl || defaultAvatar} alt={user.name || 'Profile'} />
            </div>
            <div className="user-info-small">
              <p className="user-name-small">{user.name}</p>
              <p className="user-role-small">{user.role}</p>
            </div>
          </div>
        )}
        <button className="sidebar-link logout-btn" onClick={handleLogout} title={collapsed ? 'Logout' : undefined}>
          <span className="link-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginTop: '2px'}}>
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
          </span>
          {!collapsed && <span className="link-label">Logout</span>}
        </button>
      </div>
    </aside>
  );
}
