import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTicket, uploadTicketImage } from '../api/ticketApi';
import Button from '../components/common/Button';
import ImageUpload from '../components/common/ImageUpload';
import './TicketCreate.css';

const categories = ['Electronics', 'Books', 'Clothing', 'Accessories', 'Documents', 'Keys', 'Bags', 'Sports Equipment', 'Other'];

export default function TicketCreate() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    type: 'LOST', title: '', description: '', category: '', location: '', hashtags: '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { setError('Title is required'); return; }
    setLoading(true);
    setError('');
    try {
      let imageUrl = '';
      if (imageFile) {
        const uploadRes = await uploadTicketImage(imageFile);
        imageUrl = uploadRes.data;
      }
      await createTicket({ ...form, imageUrl });
      navigate('/my-tickets');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create ticket');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Create Ticket</h1>
        <p>Report a lost or found item on campus securely.</p>
      </div>

      <div className="create-card create-card-redesign">
        <div className="type-selector-cards">
          <div className={`type-card ${form.type === 'LOST' ? 'active lost' : ''}`}
            onClick={() => setForm({ ...form, type: 'LOST' })}>
            <div className="type-icon-wrapper lost-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </div>
            <div className="type-info">
              <h3>I Lost Something</h3>
            </div>
            <div className="type-check-circle">
              {form.type === 'LOST' && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
            </div>
          </div>
          
          <div className={`type-card ${form.type === 'FOUND' ? 'active found' : ''}`}
            onClick={() => setForm({ ...form, type: 'FOUND' })}>
            <div className="type-icon-wrapper found-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
            </div>
            <div className="type-info">
              <h3>I Found Something</h3>
            </div>
            <div className="type-check-circle">
              {form.type === 'FOUND' && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="create-form-redesign">
          <div className="create-form-group">
            <label htmlFor="title">
              <span className="form-icon-wrapper purple-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg></span>
              Ticket Title *
            </label>
            <input id="title" name="title" value={form.title} onChange={handleChange}
              placeholder="e.g., Blue backpack with laptop inside" className="create-input" required />
          </div>

          <div className="create-form-group">
            <label htmlFor="description">
              <span className="form-icon-wrapper blue-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg></span>
              Description
            </label>
            <textarea id="description" name="description" value={form.description} onChange={handleChange}
              placeholder="Detailed description of the item..." className="create-input create-textarea" rows={4} />
          </div>

          <div className="create-form-row">
            <div className="create-form-group">
              <label htmlFor="category">
                <span className="form-icon-wrapper green-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg></span>
                Category
              </label>
              <div className="select-wrapper">
                <select id="category" name="category" value={form.category} onChange={handleChange} className="create-input">
                  <option value="">Select category</option>
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            
            <div className="create-form-group">
              <label htmlFor="location">
                <span className="form-icon-wrapper amber-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg></span>
                Location
              </label>
              <input id="location" name="location" value={form.location} onChange={handleChange}
                placeholder="e.g., Library 2nd floor" className="create-input" />
            </div>
          </div>

          <div className="create-form-group">
            <label htmlFor="hashtags">
              <span className="form-icon-wrapper pink-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="9" x2="20" y2="9"></line><line x1="4" y1="15" x2="20" y2="15"></line><line x1="10" y1="3" x2="8" y2="21"></line><line x1="16" y1="3" x2="14" y2="21"></line></svg></span>
              Hashtags
            </label>
            <input id="hashtags" name="hashtags" value={form.hashtags} onChange={handleChange}
              placeholder="e.g., blue, backpack, laptop (comma separated)" className="create-input" />
          </div>

          <div className="create-form-group">
            <label>
              <span className="form-icon-wrapper indigo-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg></span>
              Item Photo
            </label>
            <div className="create-image-upload-wrapper">
              <ImageUpload onImageSelect={setImageFile} />
            </div>
          </div>

          {error && <div className="auth-error create-error">{error}</div>}

          <Button type="submit" loading={loading} className={`create-submit-btn ${form.type === 'LOST' ? 'submit-lost' : 'submit-found'}`}>
            <span>{form.type === 'LOST' ? '🔍 Submit Lost Item Report' : '📦 Submit Found Item Report'}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </Button>
        </form>
      </div>
    </div>
  );
}
