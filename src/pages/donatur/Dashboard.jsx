import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { 
  Package, Clock, CheckCircle, MapPin, 
  Utensils, TrendingUp, Calendar, Trash2, User, ChevronRight, Check, X
} from 'lucide-react';

const Dashboard = () => {
  const { donations, distributions, currentUser } = useAppContext();
  const [selectedProof, setSelectedProof] = useState(null);

  const myDonations = donations.filter(d => d.donor === currentUser?.name);
  const activeCount = myDonations.filter(d => d.status === 'available').length;
  const claimedCount = myDonations.filter(d => d.status === 'claimed').length;

  const myDonationIds = myDonations.map(d => d.id);
  const myDistributions = distributions.filter(dist => myDonationIds.includes(dist.donationId));
  
  const distributedCount = myDistributions.length;

  const totalQty = myDonations.reduce((sum, d) => sum + parseInt(d.qty || 0), 0);
  const totalFoodWaste = (totalQty * 0.25).toFixed(1); // Mock 250g per item

  return (
    <div style={{ background: 'var(--bg-color)', minHeight: '100vh', paddingBottom: '4rem' }}>
      
      {/* Hero Header Section */}
      <section style={{ 
        background: 'linear-gradient(to right, rgba(92, 75, 41, 0.95), rgba(139, 87, 42, 0.9))',
        padding: '3rem 0 4rem',
        color: 'white'
      }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '3rem' }}>
            <div style={{ background: 'white', padding: '0.75rem', borderRadius: '1rem', display: 'flex' }}>
              <img src="/logo.png" alt="REMPAH Logo" style={{ height: '48px', objectFit: 'contain' }} />
            </div>
            <div>
              <p style={{ margin: '0 0 0.25rem 0', color: 'var(--primary-green-light)', fontSize: '0.9rem', fontWeight: 600 }}>Dashboard Donatur</p>
              <h1 style={{ fontSize: '2.5rem', margin: '0 0 0.25rem 0', color: 'white' }}>{currentUser?.name || 'Nama Toko'}</h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)' }}>
                <MapPin size={16} color="var(--secondary-orange-light)" /> Ciwastra, Bandung
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div style={{ background: 'rgba(0,0,0,0.15)', padding: '2rem 1.5rem', borderRadius: '16px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.1)' }}>
              <Package size={28} color="var(--secondary-orange-light)" style={{ margin: '0 auto 1rem' }} />
              <h2 style={{ fontSize: '2.5rem', margin: '0 0 0.25rem 0', color: 'white' }}>{activeCount}</h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)' }}>Donasi Aktif</p>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.15)', padding: '2rem 1.5rem', borderRadius: '16px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.1)' }}>
              <CheckCircle size={28} color="var(--primary-green-light)" style={{ margin: '0 auto 1rem' }} />
              <h2 style={{ fontSize: '2.5rem', margin: '0 0 0.25rem 0', color: 'white' }}>{claimedCount}</h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)' }}>Sudah Diklaim</p>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.15)', padding: '2rem 1.5rem', borderRadius: '16px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.1)' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--secondary-orange-light)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto 1rem' }}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
              <h2 style={{ fontSize: '2.5rem', margin: '0 0 0.25rem 0', color: 'white' }}>{myDistributions.length}</h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)' }}>Foto Distribusi</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container" style={{ marginTop: '-2rem', position: 'relative', zIndex: 10 }}>
        
        {/* Input Makanan Donasi Box */}
        <div className="card" style={{ padding: '2rem', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)', marginBottom: '3rem', background: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ background: 'rgba(64,145,108,0.1)', padding: '0.75rem', borderRadius: '12px' }}>
                <Utensils size={28} color="var(--primary-green)" />
              </div>
              <div>
                <h2 style={{ fontSize: '1.5rem', margin: '0 0 0.25rem 0', color: 'var(--text-main)' }}>Input Makanan Donasi</h2>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>Tambahkan makanan sisa hari ini untuk diklaim relawan</p>
              </div>
            </div>
            <Link to="/donatur/buat-donasi" className="btn" style={{ background: 'var(--secondary-orange-dark)', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '8px', fontSize: '1rem', fontWeight: 600 }}>
              + Tambah Donasi
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {myDonations.filter(d => d.status === 'available').length === 0 ? (
              <p className="text-center text-muted" style={{ padding: '2rem 0' }}>Belum ada donasi makanan aktif saat ini.</p>
            ) : (
              myDonations.filter(d => d.status === 'available').map(donation => (
                <div key={donation.id} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'var(--bg-color)' }}>
                  <img src={donation.image || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=200&auto=format&fit=crop"} alt="Makanan" style={{ width: '80px', height: '80px', borderRadius: '8px', objectFit: 'cover' }} />
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.1rem', margin: '0 0 0.5rem 0', color: 'var(--text-main)' }}>{donation.title}</h3>
                    <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><Package size={14} /> {donation.qty} {donation.unit}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><Clock size={14} /> s/d {donation.availableUntil} WIB</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: 'rgba(64,145,108,0.1)', color: 'var(--primary-green-dark)', padding: '0.35rem 1rem', borderRadius: '99px', fontSize: '0.8rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Check size={14} /> Tersedia
                    </div>
                    <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
          
          <div style={{ marginTop: '1.5rem' }}>
            <Link to="/donasi-tersedia" style={{ color: 'var(--secondary-orange-dark)', fontSize: '0.9rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              Lihat semua donasi publik <ChevronRight size={16} />
            </Link>
          </div>
        </div>

        {/* Dampak Donasi Anda */}
        <div style={{ background: 'var(--primary-green-dark)', borderRadius: '16px', padding: '2.5rem', color: 'white', marginBottom: '3rem', boxShadow: '0 10px 30px rgba(64,145,108,0.2)' }}>
          <h2 style={{ fontSize: '1.5rem', margin: '0 0 2rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <TrendingUp color="var(--secondary-orange-light)" size={28} /> Dampak Donasi Anda
          </h2>
          <div className="grid grid-cols-4 gap-4">
            <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '12px', padding: '1.5rem', textAlign: 'center' }}>
              <h3 style={{ fontSize: '2rem', margin: '0 0 0.25rem 0', color: 'var(--secondary-orange-light)' }}>{totalQty}</h3>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'rgba(255,255,255,0.9)', lineHeight: '1.4' }}>Total Didonasikan<br/>bungkus</p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '12px', padding: '1.5rem', textAlign: 'center' }}>
              <h3 style={{ fontSize: '2rem', margin: '0 0 0.25rem 0', color: 'var(--secondary-orange-light)' }}>{totalQty * 2}+</h3>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'rgba(255,255,255,0.9)', lineHeight: '1.4' }}>Penerima Manfaat<br/>orang</p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '12px', padding: '1.5rem', textAlign: 'center' }}>
              <h3 style={{ fontSize: '2rem', margin: '0 0 0.25rem 0', color: 'var(--secondary-orange-light)' }}>{distributedCount}</h3>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'rgba(255,255,255,0.9)', lineHeight: '1.4' }}>Aksi Distribusi<br/>kali</p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '12px', padding: '1.5rem', textAlign: 'center' }}>
              <h3 style={{ fontSize: '2rem', margin: '0 0 0.25rem 0', color: 'var(--secondary-orange-light)' }}>{totalFoodWaste} kg</h3>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'rgba(255,255,255,0.9)', lineHeight: '1.4' }}>Food Waste Terhindar</p>
            </div>
          </div>
        </div>

        {/* Galeri Bukti Distribusi */}
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.5rem', margin: '0 0 0.25rem 0', color: 'var(--text-main)' }}>Galeri Bukti Distribusi</h2>
          <p style={{ margin: '0 0 2rem 0', color: 'var(--text-muted)' }}>Foto dari relawan saat membagikan donasi Anda</p>
          
          {myDistributions.length === 0 ? (
             <div className="card text-center text-muted" style={{ padding: '3rem' }}>Belum ada bukti distribusi saat ini.</div>
          ) : (
            <div className="grid grid-cols-3 gap-6">
              {myDistributions.map(dist => (
                <div 
                  key={dist.id} 
                  className="card" 
                  style={{ padding: 0, overflow: 'hidden', border: '1px solid var(--border-color)', borderRadius: '16px', boxShadow: 'var(--shadow-sm)', background: 'white', cursor: 'pointer', transition: 'transform 0.2s ease, box-shadow 0.2s ease' }}
                  onClick={() => setSelectedProof(dist)}
                  onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 15px 30px rgba(0,0,0,0.1)'; }}
                  onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}
                >
                  <div style={{ position: 'relative', height: '200px' }}>
                    <img src={dist.photo} alt="Bukti Distribusi" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', background: 'rgba(0,0,0,0.6)', color: 'white', padding: '0.35rem 0.75rem', borderRadius: '8px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem', backdropFilter: 'blur(4px)' }}>
                      <MapPin size={12} color="var(--secondary-orange-light)" /> {dist.recipientName}
                    </div>
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <div style={{ background: 'rgba(64,145,108,0.1)', color: 'var(--primary-green-dark)', padding: '0.25rem 0.75rem', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Check size={12} /> Terverifikasi
                      </div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Hari ini</span>
                    </div>
                    <h3 style={{ fontSize: '1.1rem', margin: '0 0 0.5rem 0', color: 'var(--text-main)' }}>Kepada: {dist.recipientName}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0 0 1.5rem 0', lineHeight: '1.6' }}>"{dist.story}"</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      <div style={{ width: '24px', height: '24px', background: 'var(--bg-color)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <User size={14} color="var(--primary-green)" />
                      </div>
                      {dist.volunteerName}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Riwayat Donasi Bulan Ini */}
        <div className="card" style={{ padding: '2rem', borderRadius: '16px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)', background: 'white' }}>
          <h2 style={{ fontSize: '1.25rem', margin: '0 0 1.5rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-main)' }}>
            <Calendar color="var(--secondary-orange-dark)" size={24} /> Riwayat Donasi Bulan Ini
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {myDonations.length === 0 ? (
              <p className="text-muted text-center">Belum ada riwayat donasi bulan ini.</p>
            ) : (
              myDonations.map((donation, index) => (
                <div key={donation.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: index < myDonations.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
                  <div>
                    <h4 style={{ fontSize: '1.05rem', margin: '0 0 0.25rem 0', color: 'var(--text-main)' }}>{donation.title}</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                      Hari ini • {donation.qty} {donation.unit}
                    </p>
                  </div>
                  <div>
                    {donation.status === 'distributed' ? (
                      <div style={{ background: 'rgba(64,145,108,0.1)', color: 'var(--primary-green-dark)', padding: '0.25rem 1rem', borderRadius: '99px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                        Terdistribusi
                      </div>
                    ) : donation.status === 'claimed' ? (
                      <div style={{ background: 'rgba(231,111,81,0.1)', color: 'var(--secondary-orange-dark)', padding: '0.25rem 1rem', borderRadius: '99px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                        Diklaim
                      </div>
                    ) : (
                      <div style={{ background: 'rgba(0,0,0,0.05)', color: 'var(--text-muted)', padding: '0.25rem 1rem', borderRadius: '99px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                        Aktif
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* Modal Detail Bukti */}
      {selectedProof && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', backdropFilter: 'blur(5px)' }} onClick={() => setSelectedProof(null)}>
          <div style={{ background: 'white', borderRadius: '16px', maxWidth: '600px', width: '100%', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ position: 'relative' }}>
              <img src={selectedProof.photo} alt="Bukti" style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
              <button onClick={() => setSelectedProof(null)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(0,0,0,0.5)', border: 'none', color: 'white', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.2s ease' }} onMouseOver={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.8)'} onMouseOut={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.5)'}>
                <X size={18} />
              </button>
            </div>
            <div style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ background: 'rgba(64,145,108,0.1)', color: 'var(--primary-green-dark)', padding: '0.25rem 0.75rem', borderRadius: '99px', fontSize: '0.8rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Check size={14} /> Terverifikasi
                </div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Hari ini</span>
              </div>
              
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Kepada: {selectedProof.recipientName}</h2>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                <MapPin size={16} color="var(--secondary-orange-light)" /> {selectedProof.recipientName} (Lokasi)
              </div>
              
              <div style={{ background: 'var(--bg-color)', padding: '1.5rem', borderRadius: '12px', marginBottom: '1.5rem' }}>
                <p style={{ margin: 0, fontSize: '1rem', color: 'var(--text-main)', lineHeight: '1.6', fontStyle: 'italic' }}>"{selectedProof.story}"</p>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '40px', height: '40px', background: 'var(--primary-green-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <User size={20} color="white" />
                  </div>
                  <div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Relawan Penyalur</p>
                    <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)' }}>{selectedProof.volunteerName}</p>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Berasal dari Donasi</p>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 500 }}>{selectedProof.donationTitle}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
