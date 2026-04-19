import { useState, useEffect } from 'react';
import { getAdminUsers, banUser, unbanUser } from '../../api/adminApi';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Spinner from '../../components/common/Spinner';
import './Admin.css';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    getAdminUsers()
      .then(res => setUsers(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleToggleBan = async (user) => {
    setActionLoading(user.id);
    try {
      if (user.isBanned) {
        await unbanUser(user.id);
      } else {
        await banUser(user.id);
      }
      setUsers(prev => prev.map(u =>
        u.id === user.id ? { ...u, isBanned: !u.isBanned } : u
      ));
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Users Management</h1>
        <p>{users.length} total users</p>
      </div>
      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>
                  <div className="table-user">
                    <div className="table-avatar">
                      {u.profileImageUrl ? <img src={u.profileImageUrl} alt="" /> :
                        <span>{u.name?.charAt(0)?.toUpperCase()}</span>}
                    </div>
                    {u.name}
                  </div>
                </td>
                <td>{u.email}</td>
                <td><Badge status={u.role} size="sm" /></td>
                <td>
                  {u.isBanned ?
                    <span className="status-banned">🚫 Banned</span> :
                    <span className="status-active">✅ Active</span>
                  }
                </td>
                <td className="table-date">{new Date(u.createdAt).toLocaleDateString()}</td>
                <td>
                  {u.role !== 'ADMIN' && (
                    <Button
                      variant={u.isBanned ? 'success' : 'danger'}
                      size="sm"
                      loading={actionLoading === u.id}
                      onClick={() => handleToggleBan(u)}
                    >
                      {u.isBanned ? 'Unban' : 'Ban'}
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
