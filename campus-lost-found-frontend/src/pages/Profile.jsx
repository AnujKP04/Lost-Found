import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getUserProfile, updateUserProfile, uploadProfileImage } from '../api/userApi';
import Button from '../components/common/Button';
import defaultAvatar from '../assets/default-avatar.svg';
import './Profile.css';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ name: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user) {
      setForm({ name: user.name || '', phone: user.phone || '' });
    }
  }, [user]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const res = await updateUserProfile(form);
      updateUser(res.data);
      setMessage('Profile updated successfully!');
    } catch (err) {
      setMessage('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadProfileImage(file);
      updateUser({ profileImageUrl: res.data.profileImageUrl });
      setMessage('Profile image updated!');
    } catch (err) {
      setMessage('Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Profile</h1>
        <p>Manage your account settings</p>
      </div>

      <div className="profile-card">
        <div className="profile-avatar-section">
          <div className="profile-avatar-large">
            <img src={user?.profileImageUrl || defaultAvatar} alt={user?.name || 'Profile'} />
          </div>
          <label className="avatar-upload-btn">
            {uploading ? 'Uploading...' : '📷 Change Photo'}
            <input type="file" accept="image/*" onChange={handleImageUpload} hidden />
          </label>
          <p className="profile-email">{user?.email}</p>
          <span className="profile-role-badge">{user?.role}</span>
        </div>

        <form onSubmit={handleSubmit} className="profile-form">
          <div className="form-group">
            <label htmlFor="profile-name">Full Name</label>
            <input id="profile-name" name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
          </div>
          <div className="form-group">
            <label htmlFor="profile-phone">Phone</label>
            <input id="profile-phone" name="phone" value={form.phone} onChange={handleChange} placeholder="Phone number" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input value={user?.email || ''} disabled style={{ opacity: 0.5 }} />
          </div>
          {message && (
            <div className={`profile-msg ${message.includes('Failed') ? 'error' : 'success'}`}>
              {message}
            </div>
          )}
          <Button type="submit" loading={loading}>Save Changes</Button>
        </form>
      </div>
    </div>
  );
}
