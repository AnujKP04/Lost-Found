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
        <p>Manage your account settings & preferences</p>
      </div>

      <div className="profile-card profile-card-redesign">
        <div className="profile-avatar-section profile-avatar-redesign">
          <div className="profile-avatar-large profile-avatar-glow">
            <img src={user?.profileImageUrl || defaultAvatar} alt={user?.name || 'Profile'} />
          </div>
          <label className="avatar-upload-btn new-upload-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
            {uploading ? 'Uploading...' : 'Upload Photo'}
            <input type="file" accept="image/*" onChange={handleImageUpload} hidden />
          </label>
          <p className="profile-email">{user?.email}</p>
          <span className="profile-role-badge">{user?.role}</span>
        </div>

        <form onSubmit={handleSubmit} className="profile-form">
          <div className="profile-form-group">
            <label htmlFor="profile-name">
              <span className="icon-wrapper name-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </span>
              Full Name
            </label>
            <input id="profile-name" name="name" value={form.name} onChange={handleChange} placeholder="John Doe" className="profile-input" />
          </div>
          <div className="profile-form-group">
            <label htmlFor="profile-phone">
              <span className="icon-wrapper phone-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </span>
              Phone Number
            </label>
            <input id="profile-phone" name="phone" value={form.phone} onChange={handleChange} placeholder="+1 234 567 890" className="profile-input" />
          </div>
          <div className="profile-form-group">
            <label>
              <span className="icon-wrapper email-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </span>
              Email Address
            </label>
            <input value={user?.email || ''} disabled className="profile-input disabled-input" />
          </div>
          {message && (
            <div className={`profile-msg ${message.includes('Failed') ? 'error' : 'success'}`}>
              {message}
            </div>
          )}
          <Button type="submit" loading={loading} className="btn-save-profile">Save Changes</Button>
        </form>
      </div>
    </div>
  );
}
