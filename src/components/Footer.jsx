import React from 'react';
import { Heart, MapPin, Building, GraduationCap } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ background: 'var(--primary-green-dark)', color: 'white', paddingTop: '4rem', paddingBottom: '1.5rem', marginTop: 'auto' }}>
      <div className="container grid grid-cols-1 md:grid-cols-3 gap-8" style={{ marginBottom: '3rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
            <h3 style={{ margin: 0, color: 'white' }}>REMPAH</h3>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', maxWidth: '300px', marginBottom: '1rem' }}>
            Platform B2S (Business-to-Social) yang menghubungkan donatur surplus pangan dengan relawan mahasiswa untuk membantu masyarakat rentan.
          </p>
          <p style={{ fontStyle: 'italic', color: 'var(--secondary-orange-light)' }}>
            "Selamatkan Berlebihnya, Sebarkan Berkahnya"
          </p>
        </div>

        <div>
          <h4 style={{ color: 'white', marginBottom: '1.5rem' }}>Menu</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <li><a href="/" style={{ color: 'rgba(255,255,255,0.8)' }}>Beranda</a></li>
            <li><a href="/tentang" style={{ color: 'rgba(255,255,255,0.8)' }}>Tentang Kami</a></li>
            <li><a href="/donasi-tersedia" style={{ color: 'rgba(255,255,255,0.8)' }}>Donasi Tersedia</a></li>
            <li><a href="/login" style={{ color: 'rgba(255,255,255,0.8)' }}>Portal Relawan</a></li>
            <li><a href="/login" style={{ color: 'rgba(255,255,255,0.8)' }}>Dashboard Donatur</a></li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: 'white', marginBottom: '1.5rem' }}>Kontak</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem', color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
            <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
              <MapPin size={18} color="var(--secondary-orange-light)" /> Bandung, Jawa Barat, Indonesia
            </li>
            <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
              <GraduationCap size={18} color="var(--secondary-orange-light)" /> Program Studi Sistem Informasi
            </li>
            <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
              <Building size={18} color="var(--secondary-orange-light)" /> Telkom University
            </li>
          </ul>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem' }}>
        <div className="container flex justify-between items-center" style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)' }}>
          <p>© 2026 REMPAH - Mahasiswa Sistem Informasi, Telkom University</p>
          <p className="flex items-center gap-2">
            Dibuat dengan <Heart size={14} color="var(--secondary-orange-dark)" fill="var(--secondary-orange-dark)" /> untuk Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
