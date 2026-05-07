import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Store, UserCircle } from 'lucide-react';

const Register = () => {
  const { register } = useAppContext();
  const navigate = useNavigate();
  const [role, setRole] = useState('relawan'); // 'relawan' or 'donatur'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Konfirmasi password tidak cocok.');
      return;
    }

    const userData = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: role
    };

    const result = register(userData);
    if (result.success) {
      alert('Registrasi berhasil! Silakan login.');
      navigate('/login');
    } else {
      setError(result.message);
    }
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem 0', background: 'var(--bg-color)' }}>
      <div className="card" style={{ width: '100%', maxWidth: '450px', padding: '3rem 2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Daftar Akun</h2>
          <p className="text-muted">Pilih peran Anda untuk bergabung dengan REMPAH</p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
          <button 
            type="button"
            onClick={() => setRole('relawan')}
            style={{ 
              flex: 1, 
              padding: '1.5rem 1rem', 
              borderRadius: 'var(--radius-md)',
              border: role === 'relawan' ? '2px solid var(--primary-green)' : '2px solid var(--border-color)',
              background: role === 'relawan' ? 'rgba(64, 145, 108, 0.05)' : 'white',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
              color: role === 'relawan' ? 'var(--primary-green)' : 'var(--text-muted)'
            }}
          >
            <UserCircle size={32} />
            <span style={{ fontWeight: 600 }}>Relawan</span>
          </button>
          
          <button 
            type="button"
            onClick={() => setRole('donatur')}
            style={{ 
              flex: 1, 
              padding: '1.5rem 1rem', 
              borderRadius: 'var(--radius-md)',
              border: role === 'donatur' ? '2px solid var(--secondary-orange-dark)' : '2px solid var(--border-color)',
              background: role === 'donatur' ? 'rgba(231, 111, 81, 0.05)' : 'white',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
              color: role === 'donatur' ? 'var(--secondary-orange-dark)' : 'var(--text-muted)'
            }}
          >
            <Store size={32} />
            <span style={{ fontWeight: 600 }}>Donatur</span>
          </button>
        </div>

        {error && (
          <div style={{ padding: '1rem', background: 'rgba(217, 83, 79, 0.1)', color: '#d9534f', borderRadius: '8px', marginBottom: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleRegister}>
          <div className="form-group">
            <label className="form-label">{role === 'donatur' ? 'Nama Toko / Usaha' : 'Nama Lengkap / Komunitas'} *</label>
            <input type="text" name="name" className="form-input" placeholder={role === 'donatur' ? "Misal: Toko Kue Budi" : "Misal: Luthfi Hafizhaputra"} required value={formData.name} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Email *</label>
            <input type="email" name="email" className="form-input" placeholder="contoh@email.com" required value={formData.email} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Password *</label>
            <input type="password" name="password" className="form-input" placeholder="••••••••" required minLength="6" value={formData.password} onChange={handleChange} />
          </div>
          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label className="form-label">Konfirmasi Password *</label>
            <input type="password" name="confirmPassword" className="form-input" placeholder="••••••••" required minLength="6" value={formData.confirmPassword} onChange={handleChange} />
          </div>
          
          <button type="submit" className="btn" style={{ width: '100%', background: role === 'donatur' ? 'var(--secondary-orange-dark)' : 'var(--primary-green)', color: 'white', marginBottom: '1.5rem' }}>
            Daftar sebagai {role === 'donatur' ? 'Donatur' : 'Relawan'}
          </button>
        </form>

        <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
          Sudah punya akun? <Link to="/login" style={{ color: role === 'donatur' ? 'var(--secondary-orange-dark)' : 'var(--primary-green)', fontWeight: 600 }}>Masuk di sini</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
