import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Clock, MapPin, Package, Search, Filter, CheckCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const AvailableDonations = () => {
  const { donations } = useAppContext();
  const navigate = useNavigate();
  
  const [filter, setFilter] = useState('Semua'); // 'Semua', 'Tersedia', 'Diklaim'
  const [searchQuery, setSearchQuery] = useState('');

  const availableCount = donations.filter(d => d.status === 'available').length;
  const claimedCount = donations.filter(d => d.status === 'claimed' || d.status === 'distributed').length;
  const totalCount = donations.length;

  const filteredDonations = donations.filter(d => {
    // Filter by status
    if (filter === 'Tersedia' && d.status !== 'available') return false;
    if (filter === 'Diklaim' && d.status === 'available') return false;
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (!d.title.toLowerCase().includes(query) && !d.donor.toLowerCase().includes(query)) {
        return false;
      }
    }
    return true;
  });

  return (
    <div style={{ background: 'var(--bg-color)', minHeight: '100vh', paddingBottom: '4rem' }}>
      
      {/* Hero Stats Section */}
      <section style={{ 
        background: 'linear-gradient(to right, rgba(92, 75, 41, 0.95), rgba(139, 87, 42, 0.9))',
        padding: '4rem 0',
        color: 'white'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'white' }}>Donasi Makanan Tersedia</h1>
          <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '3rem', fontSize: '1.1rem' }}>
            Monitor ketersediaan makanan surplus dari mitra donatur REMPAH hari ini
          </p>

          <div style={{ display: 'flex', gap: '3rem' }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', margin: 0, color: 'var(--primary-green-light)' }}>{availableCount}</h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)' }}>Tersedia</p>
            </div>
            <div>
              <h2 style={{ fontSize: '2.5rem', margin: 0, color: 'var(--secondary-orange-light)' }}>{claimedCount}</h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)' }}>Sudah Diklaim</p>
            </div>
            <div>
              <h2 style={{ fontSize: '2.5rem', margin: 0, color: 'white' }}>{totalCount}</h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)' }}>Total Hari Ini</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container" style={{ marginTop: '2rem' }}>
        
        {/* Search & Filter Bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: '300px', position: 'relative' }}>
            <Search size={20} color="var(--text-muted)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              placeholder="Cari makanan atau donatur..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '3rem', background: 'white', border: '1px solid var(--border-color)', borderRadius: '8px' }}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Filter size={20} color="var(--text-muted)" />
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                onClick={() => setFilter('Semua')}
                style={{ padding: '0.5rem 1.5rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: filter === 'Semua' ? 'var(--secondary-orange-dark)' : 'white', color: filter === 'Semua' ? 'white' : 'var(--text-muted)', fontWeight: 500, cursor: 'pointer' }}
              >
                Semua
              </button>
              <button 
                onClick={() => setFilter('Tersedia')}
                style={{ padding: '0.5rem 1.5rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: filter === 'Tersedia' ? 'white' : 'white', color: filter === 'Tersedia' ? 'var(--text-main)' : 'var(--text-muted)', fontWeight: filter === 'Tersedia' ? 600 : 500, cursor: 'pointer', boxShadow: filter === 'Tersedia' ? '0 2px 4px rgba(0,0,0,0.05)' : 'none' }}
              >
                Tersedia
              </button>
              <button 
                onClick={() => setFilter('Diklaim')}
                style={{ padding: '0.5rem 1.5rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: filter === 'Diklaim' ? 'white' : 'white', color: filter === 'Diklaim' ? 'var(--text-main)' : 'var(--text-muted)', fontWeight: filter === 'Diklaim' ? 600 : 500, cursor: 'pointer', boxShadow: filter === 'Diklaim' ? '0 2px 4px rgba(0,0,0,0.05)' : 'none' }}
              >
                Diklaim
              </button>
            </div>
          </div>
        </div>

        {/* Donations Grid */}
        {filteredDonations.length === 0 ? (
          <div className="card text-center" style={{ padding: '4rem', background: 'white' }}>
            <h3 className="text-muted">Tidak ada donasi yang cocok dengan pencarian/filter.</h3>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-6">
            {filteredDonations.map(donation => {
              const isAvailable = donation.status === 'available';
              
              return (
                <div key={donation.id} className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', border: '1px solid var(--border-color)', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
                  
                  {/* Image & Top Badges */}
                  <div style={{ height: '220px', position: 'relative' }}>
                    <img 
                      src={donation.image || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop"} 
                      alt={donation.title} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover', filter: isAvailable ? 'none' : 'grayscale(60%) opacity(0.8)' }}
                    />
                    
                    {/* Status Badge Top Left */}
                    <div style={{ position: 'absolute', top: '1rem', left: '1rem' }}>
                      {isAvailable ? (
                        <div style={{ background: 'white', color: 'var(--primary-green)', padding: '0.25rem 0.75rem', borderRadius: '99px', fontSize: '0.8rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.35rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                          <div style={{ width: '8px', height: '8px', background: 'var(--primary-green)', borderRadius: '50%' }}></div> Tersedia
                        </div>
                      ) : (
                        <div style={{ background: 'rgba(255,255,255,0.9)', color: '#d9534f', padding: '0.25rem 0.75rem', borderRadius: '99px', fontSize: '0.8rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.35rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                          <div style={{ width: '8px', height: '8px', background: '#d9534f', borderRadius: '50%' }}></div> Stok: 0 (Sudah di-booking)
                        </div>
                      )}
                    </div>

                    {/* Food Name Overlay */}
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', padding: '2rem 1.5rem 1rem' }}>
                      <h3 style={{ color: 'white', margin: 0, fontSize: '1.25rem' }}>{donation.title}</h3>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', background: 'white' }}>
                    
                    <h4 style={{ color: 'var(--secondary-orange-dark)', marginBottom: '1rem', fontSize: '1rem' }}>Pemilik {donation.donor.replace('Toko Roti ', '')}</h4>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        <MapPin size={16} color="var(--secondary-orange-light)" style={{ marginTop: '2px', flexShrink: 0 }} /> 
                        <span>{donation.donor}, Bandung</span>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: isAvailable ? 'var(--text-muted)' : '#d9534f', fontSize: '0.9rem' }}>
                        <Package size={16} color={isAvailable ? "var(--primary-green)" : "#d9534f"} style={{ marginTop: '2px', flexShrink: 0 }} /> 
                        <span>
                          {isAvailable ? (
                            <><strong style={{ color: 'var(--text-main)' }}>{donation.qty}</strong> {donation.unit} tersedia</>
                          ) : (
                            <strong style={{ color: '#d9534f' }}>Stok: 0 (Sudah di-booking)</strong>
                          )}
                        </span>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        <Clock size={16} color="var(--secondary-orange-light)" style={{ marginTop: '2px', flexShrink: 0 }} /> 
                        <span>Ambil sebelum <strong style={{ color: 'var(--text-main)' }}>{donation.availableUntil} WIB</strong></span>
                      </div>
                    </div>

                    {/* Action Area */}
                    <div style={{ marginTop: 'auto' }}>
                      {isAvailable ? (
                        <button 
                          onClick={() => navigate('/login')}
                          className="btn" 
                          style={{ width: '100%', background: 'var(--secondary-orange-dark)', color: 'white', borderRadius: '8px', padding: '0.75rem' }}
                        >
                          <CheckCircle size={18} /> Klaim di Portal Relawan
                        </button>
                      ) : (
                        <div style={{ background: 'rgba(64,145,108,0.1)', padding: '0.75rem', borderRadius: '8px', fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                          <span style={{ color: 'var(--secondary-orange-dark)' }}>🎉</span> Diklaim oleh: <strong>{donation.claimedBy || 'Relawan'}</strong>
                        </div>
                      )}
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom CTA */}
        <div style={{ marginTop: '4rem', padding: '3rem 2rem', background: 'white', borderRadius: '12px', border: '1px solid var(--border-color)', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Ingin Menambah Donasi?</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Buka dashboard donatur untuk mendaftarkan makanan surplus dari toko Anda</p>
          <Link to="/login" className="btn" style={{ background: 'var(--primary-green-dark)', color: 'white', padding: '0.75rem 2rem', borderRadius: '8px' }}>
            Buka Dashboard Donatur
          </Link>
        </div>

      </div>
    </div>
  );
};

export default AvailableDonations;
