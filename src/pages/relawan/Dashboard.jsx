import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { MapPin, Package, Clock, CheckCircle, AlertTriangle, Upload, Zap } from 'lucide-react';

const RelawanDashboard = () => {
  const { donations, claimDonation, currentUser } = useAppContext();
  const navigate = useNavigate();

  const availableDonations = donations.filter(d => d.status === 'available');
  const myClaimedDonations = donations.filter(d => d.status !== 'available' && d.claimedBy === currentUser?.name);
  
  // Total donations relevant to this view
  const totalDonations = availableDonations.length + myClaimedDonations.length;

  const handleClaim = (id) => {
    claimDonation(id);
    alert('Donasi berhasil diklaim! Silakan menuju lokasi penjemputan.');
  };

  return (
    <div style={{ background: 'var(--bg-color)', minHeight: '100vh', paddingBottom: '4rem' }}>
      
      {/* Hero Stats Section */}
      <section style={{ 
        background: 'linear-gradient(to right, rgba(92, 75, 41, 0.95), rgba(139, 87, 42, 0.9))',
        padding: '4rem 0 3rem',
        color: 'white'
      }}>
        <div className="container">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.2)', padding: '0.35rem 1rem', borderRadius: '99px', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
            <Zap size={16} color="var(--secondary-orange-light)" /> Portal Relawan REMPAH
          </div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'white' }}>Dashboard Relawan</h1>
          <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '3rem', fontSize: '1.1rem', maxWidth: '600px', lineHeight: '1.6' }}>
            Monitor ketersediaan makanan surplus dan klaim donasi untuk didistribusikan ke masyarakat yang membutuhkan.
          </p>

          <div className="grid grid-cols-3 gap-4" style={{ maxWidth: '800px' }}>
            <div style={{ background: 'rgba(0,0,0,0.15)', padding: '1.5rem', borderRadius: '12px', textAlign: 'center' }}>
              <h2 style={{ fontSize: '2.5rem', margin: 0, color: 'var(--primary-green-light)' }}>{availableDonations.length}</h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)' }}>Donasi Tersedia</p>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.15)', padding: '1.5rem', borderRadius: '12px', textAlign: 'center' }}>
              <h2 style={{ fontSize: '2.5rem', margin: 0, color: 'var(--secondary-orange-light)' }}>{myClaimedDonations.length}</h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)' }}>Sudah Diklaim</p>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.15)', padding: '1.5rem', borderRadius: '12px', textAlign: 'center' }}>
              <h2 style={{ fontSize: '2.5rem', margin: 0, color: 'white' }}>{totalDonations}</h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)' }}>Total Donasi</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container" style={{ marginTop: '3rem' }}>
        
        {/* Alert Box */}
        <div style={{ background: 'rgba(64,145,108,0.1)', border: '1px solid rgba(64,145,108,0.3)', borderRadius: '12px', padding: '1.5rem', marginBottom: '3rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
          <AlertTriangle color="var(--primary-green-dark)" size={24} style={{ flexShrink: 0 }} />
          <div>
            <h4 style={{ color: 'var(--primary-green-dark)', marginBottom: '0.25rem', fontSize: '1rem' }}>Cara Klaim Donasi</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0, lineHeight: '1.6' }}>
              Tekan tombol <strong style={{ color: 'var(--text-main)' }}>"Klaim Sekarang"</strong> pada donasi yang tersedia. Setelah diklaim, stok akan berubah menjadi <strong style={{ color: 'var(--text-main)' }}>0 (habis/sudah di-booking)</strong> agar relawan lain tidak datang dobel ke toko. Segera datang ke lokasi untuk penjemputan!
            </p>
          </div>
        </div>

        {/* Donasi Tersedia */}
        <div style={{ marginBottom: '4rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--text-main)' }}>Donasi Tersedia Hari Ini</h3>
          
          {availableDonations.length === 0 ? (
            <div className="card text-center text-muted" style={{ padding: '3rem' }}>Belum ada donasi makanan tersedia saat ini.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {availableDonations.map(donation => (
                <div key={donation.id} className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexWrap: 'wrap', border: '1px solid var(--border-color)', borderRadius: '16px', boxShadow: 'var(--shadow-sm)', background: 'white' }}>
                  
                  {/* Image */}
                  <div style={{ flex: '1 1 300px', minWidth: '300px', maxWidth: '100%', height: '260px' }}>
                    <img 
                      src={donation.image || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop"} 
                      alt={donation.title} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  
                  {/* Content */}
                  <div style={{ padding: '2rem', flex: '2 1 400px', position: 'relative', display: 'flex', flexDirection: 'column' }}>
                    
                    <div style={{ position: 'absolute', top: '2rem', right: '2rem' }}>
                      <div style={{ background: 'rgba(64,145,108,0.1)', color: 'var(--primary-green-dark)', padding: '0.25rem 0.75rem', borderRadius: '99px', fontSize: '0.8rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <div style={{ width: '8px', height: '8px', background: 'var(--primary-green-dark)', borderRadius: '50%' }}></div> Tersedia
                      </div>
                    </div>
                    
                    <h3 style={{ fontSize: '1.4rem', marginBottom: '0.25rem', color: 'var(--text-main)', paddingRight: '100px' }}>{donation.title}</h3>
                    <p style={{ color: 'var(--secondary-orange-dark)', fontSize: '0.95rem', marginBottom: '1.5rem', fontWeight: 500 }}>Pemilik {donation.donor.replace('Toko Roti ', '')}</p>
                    
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        <MapPin size={18} color="var(--secondary-orange-light)" /> {donation.donor}, Bandung
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        <Package size={18} color="var(--primary-green)" /> <strong style={{ color: 'var(--text-main)' }}>{donation.qty}</strong> {donation.unit} tersedia
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        <Clock size={18} color="var(--secondary-orange-light)" /> Ambil sebelum {donation.availableUntil} WIB
                      </div>
                    </div>
                    
                    <div style={{ marginTop: 'auto' }}>
                      <button onClick={() => handleClaim(donation.id)} className="btn" style={{ background: 'var(--secondary-orange-dark)', color: 'white', borderRadius: '8px', padding: '0.75rem 1.5rem', fontSize: '1rem', display: 'inline-flex', alignItems: 'center' }}>
                        <CheckCircle size={18} style={{ marginRight: '0.5rem' }} /> Klaim Sekarang
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sudah Diklaim */}
        <div style={{ marginBottom: '4rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--text-main)' }}>Sudah Diklaim (Stok Habis)</h3>
          
          {myClaimedDonations.length === 0 ? (
            <div className="card text-center text-muted" style={{ padding: '2rem' }}>Belum ada donasi yang diklaim.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {myClaimedDonations.map(donation => (
                <div key={donation.id} className="card" style={{ padding: '1.25rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.5rem', border: '1px solid var(--border-color)', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', background: 'white' }}>
                  <img 
                    src={donation.image || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop"} 
                    alt={donation.title} 
                    style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', filter: 'grayscale(100%) opacity(0.7)', flexShrink: 0 }}
                  />
                  <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem', color: 'var(--text-main)' }}>{donation.title}</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>{donation.donor}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ background: 'rgba(255,0,0,0.05)', color: '#d9534f', padding: '0.25rem 0.75rem', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                        Stok: 0 (Sudah di-booking)
                      </div>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>oleh {donation.claimedBy || 'Relawan'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom CTA Box */}
        <div style={{ background: 'var(--primary-green-dark)', padding: '2.5rem', borderRadius: '16px', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
          <div style={{ flex: '1 1 500px' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'white' }}>Sudah Distribusi?</h3>
            <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem', margin: 0, lineHeight: '1.6' }}>
              Jangan lupa upload foto bukti distribusi setelah menyerahkan makanan ke masyarakat. Donatur akan melihat dampak nyata donasinya di dashboard mereka!
            </p>
          </div>
          <button 
            onClick={() => navigate('/relawan/upload-bukti')}
            className="btn" 
            style={{ background: 'var(--secondary-orange-dark)', color: 'white', padding: '1rem 2rem', borderRadius: '8px', fontSize: '1.05rem', flexShrink: 0, display: 'inline-flex', alignItems: 'center' }}
          >
            <Upload size={20} style={{ marginRight: '0.5rem' }} /> Upload Bukti Distribusi
          </button>
        </div>

      </div>
    </div>
  );
};

export default RelawanDashboard;
