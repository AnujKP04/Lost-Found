import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerApi } from '../../api/authApi';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import BrandLogo from '../../components/common/BrandLogo';
import './Auth.css';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setError('');
    setLoading(true);
    try {
      const res = await registerApi(form);
      login(res.data.token, res.data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.errors?.email || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-bg-gradient" />
        <div className="auth-bg-grid" />
      </div>
      <div className="auth-card">
        <button className="back-to-login-btn" type="button" onClick={() => navigate('/login')}>
          ← Back
        </button>
        <div className="auth-header">
          <div className="auth-header-left">
            <div className="custom-logo">
              <span className="c-letter">C</span>
              <span className="l-letter">L</span>
              <span className="f-letter">F</span>
              <span className="mag-glass">🔍</span>
            </div>
            <div className="custom-logo-text">
              Campus<br/>Lost & Found
            </div>
          </div>
          <div className="auth-header-right">
            <h1 style={{ fontSize: '24px' }}>Create<br/>Account</h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="John Doe" required className="glow-cyan" />
          </div>
          <div className="form-group">
            <label htmlFor="reg-email">Email</label>
            <input id="reg-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required className="glow-cyan" />
          </div>
          <div className="form-group">
            <label htmlFor="reg-password">Password</label>
            <div className="password-wrapper">
              <input id="reg-password" name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={handleChange} placeholder="Min 6 characters" required className="glow-orange" />
              <button 
                type="button" tabIndex="-1"
                className="eye-icon-btn" 
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                )}
              </button>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone (optional)</label>
            <input id="phone" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 1234567890"  className="glow-cyan" />
          </div>
          {error && <div className="auth-error">{error}</div>}
          
          <button type="submit" disabled={loading} className="login-btn">
            {loading ? <span className="btn-spinner" /> : <>🤝 Create Account</>}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
