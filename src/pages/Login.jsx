import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Store, UserCircle } from 'lucide-react';

const Login = () => {
  const { login } = useAppContext();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    
    const result = login(formData.email, formData.password);
    
    if (result.success) {
      if (result.role === 'donatur') {
        navigate('/donatur');
      } else {
        navigate('/relawan');
      }
    } else {
      setError(result.message);
    }
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 0', background: 'var(--bg-color)' }}>
      <div className="card" style={{ width: '100%', maxWidth: '450px', padding: '3rem 2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Selamat Datang</h2>
          <p className="text-muted">Pilih peran Anda untuk masuk ke platform REMPAH</p>
        </div>

        <form onSubmit={handleLogin}>
          {error && (
            <div style={{ padding: '1rem', background: 'rgba(217, 83, 79, 0.1)', color: '#d9534f', borderRadius: '8px', marginBottom: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
              {error}
            </div>
          )}
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" name="email" className="form-input" placeholder="contoh@email.com" required value={formData.email} onChange={handleChange} />
          </div>
          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label className="form-label">Password</label>
            <input type="password" name="password" className="form-input" placeholder="••••••••" required value={formData.password} onChange={handleChange} />
          </div>
          
          <button type="submit" className="btn" style={{ width: '100%', background: 'var(--primary-green-dark)', color: 'white', marginBottom: '1.5rem' }}>
            Masuk ke Dashboard
          </button>
        </form>

        <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
          Belum punya akun? <Link to="/register" style={{ color: 'var(--primary-green-dark)', fontWeight: 600 }}>Daftar di sini</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
