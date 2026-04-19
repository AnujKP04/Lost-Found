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
        <p>Report a lost or found item</p>
      </div>

      <div className="create-card">
        <form onSubmit={handleSubmit} className="create-form">
          <div className="type-selector">
            <button type="button" className={`type-btn ${form.type === 'LOST' ? 'active lost' : ''}`}
              onClick={() => setForm({ ...form, type: 'LOST' })}>
              🔍 I Lost Something
            </button>
            <button type="button" className={`type-btn ${form.type === 'FOUND' ? 'active found' : ''}`}
              onClick={() => setForm({ ...form, type: 'FOUND' })}>
              📦 I Found Something
            </button>
          </div>

          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input id="title" name="title" value={form.title} onChange={handleChange}
              placeholder="e.g., Blue backpack with laptop inside" required />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" value={form.description} onChange={handleChange}
              placeholder="Detailed description of the item..." rows={4} />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select id="category" name="category" value={form.category} onChange={handleChange}>
                <option value="">Select category</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input id="location" name="location" value={form.location} onChange={handleChange}
                placeholder="e.g., Library 2nd floor" />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="hashtags">Hashtags</label>
            <input id="hashtags" name="hashtags" value={form.hashtags} onChange={handleChange}
              placeholder="e.g., blue, backpack, laptop (comma separated)" />
          </div>

          <div className="form-group">
            <label>Item Photo</label>
            <ImageUpload onImageSelect={setImageFile} />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <Button type="submit" loading={loading} fullWidth size="lg">
            {form.type === 'LOST' ? '🔍 Report Lost Item' : '📦 Report Found Item'}
          </Button>
        </form>
      </div>
    </div>
  );
}
