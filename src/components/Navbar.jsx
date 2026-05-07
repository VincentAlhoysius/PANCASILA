import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Navbar = () => {
  const { userRole, logout } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Tentang', path: '/tentang' },
    { name: 'Donasi Tersedia', path: '/donasi-tersedia' },
  ];

  return (
    <nav style={{ 
      background: 'rgba(255, 255, 255, 0.9)', 
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border-color)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      padding: '1rem 0'
    }}>
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <img src="/logo.png" alt="REMPAH" style={{ height: '36px', objectFit: 'contain' }} />
            <h2 style={{ margin: 0, color: 'var(--secondary-orange-dark)', letterSpacing: '-0.5px', display: 'none' }}>REMPAH</h2>
          </div>
        </Link>

        <div className="flex gap-6 items-center" style={{ fontWeight: 500 }}>
          {navLinks.map(link => (
            <Link 
              key={link.path} 
              to={link.path}
              style={{
                color: location.pathname === link.path ? 'var(--primary-green)' : 'var(--text-main)',
                borderBottom: location.pathname === link.path ? '2px solid var(--primary-green)' : '2px solid transparent',
                paddingBottom: '4px'
              }}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex gap-4">
          {userRole ? (
            <>
              <Link to={userRole === 'donatur' ? '/donatur' : '/relawan'} className="btn btn-outline" style={{ borderRadius: '8px' }}>
                Dashboard {userRole === 'donatur' ? 'Donatur' : 'Relawan'}
              </Link>
              <button onClick={handleLogout} className="btn" style={{ background: '#f8d7da', color: '#721c24', borderRadius: '8px' }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/register" className="btn btn-outline" style={{ borderRadius: '8px' }}>Register</Link>
              <Link to="/login" className="btn btn-secondary" style={{ borderRadius: '8px' }}>Login</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
