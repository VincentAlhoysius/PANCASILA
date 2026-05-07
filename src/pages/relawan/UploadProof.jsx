import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';

const UploadProof = () => {
  const { donations, distributions, addDistribution, currentUser } = useAppContext();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const donationId = searchParams.get('donationId');

  const [formData, setFormData] = useState({
    donationId: donationId || '',
    volunteerName: currentUser?.name || '',
    recipientName: '',
    recipientType: 'Pemulung',
    location: '',
    qty: '',
    unit: 'Bungkus',
    story: '',
    photo: ''
  });

  const myClaimedDonations = donations.filter(d => d.status === 'claimed' && d.claimedBy === currentUser?.name);

  const getRemainingQty = (id) => {
    const donation = donations.find(d => d.id === id);
    if (!donation) return 0;
    const distributedQty = distributions
      .filter(d => d.donationId === id)
      .reduce((sum, d) => sum + Number(d.qty), 0);
    return donation.qty - distributedQty;
  };

  useEffect(() => {
    if (formData.donationId) {
      const remaining = getRemainingQty(parseInt(formData.donationId));
      const donation = donations.find(d => d.id === parseInt(formData.donationId));
      if (donation) {
        setFormData(prev => ({ ...prev, qty: remaining, unit: donation.unit }));
      }
    }
  }, [formData.donationId, donations, distributions]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const donation = donations.find(d => d.id === parseInt(formData.donationId));
    
    if (!donation) {
      alert("Pilih donasi yang valid!");
      return;
    }

    const remaining = getRemainingQty(donation.id);
    if (Number(formData.qty) > remaining) {
      alert(`Jumlah dibagikan tidak boleh melebihi sisa donasi (${remaining} ${donation.unit}).`);
      return;
    }

    addDistribution({
      donationId: parseInt(formData.donationId),
      donationTitle: donation.title,
      volunteerName: formData.volunteerName,
      recipientName: formData.recipientName || 'Anonim',
      recipientType: formData.recipientType,
      location: formData.location,
      qty: Number(formData.qty),
      unit: formData.unit,
      story: formData.story,
      photo: formData.photo || "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=600&auto=format&fit=crop"
    });
    
    navigate('/relawan');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={{ padding: '4rem 0', background: 'var(--bg-color)', minHeight: '100vh' }}>
      <div className="container" style={{ maxWidth: '600px' }}>
        <div className="card">
          <h2 style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ color: 'var(--primary-green)' }}>Upload</span> Bukti Distribusi
          </h2>
          <p className="text-muted" style={{ marginBottom: '2rem', fontSize: '0.9rem' }}>Laporkan bukti penyaluran donasi untuk transparansi.</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Donasi yang Didistribusikan *</label>
              <select 
                name="donationId" 
                className="form-input" 
                required
                value={formData.donationId}
                onChange={handleChange}
                style={{ appearance: 'auto' }}
              >
                <option value="" disabled>Pilih donasi...</option>
                {myClaimedDonations.map(d => {
                  const remaining = getRemainingQty(d.id);
                  return (
                    <option key={d.id} value={d.id}>{d.title} (Sisa {remaining} {d.unit})</option>
                  );
                })}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Nama Relawan *</label>
              <input type="text" name="volunteerName" className="form-input" required value={formData.volunteerName} onChange={handleChange} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">Nama Penerima</label>
                <input type="text" name="recipientName" className="form-input" placeholder="Boleh Anonim" value={formData.recipientName} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Jenis Penerima *</label>
                <input type="text" name="recipientType" className="form-input" placeholder="Contoh: Pemulung, Tunawisma" required value={formData.recipientType} onChange={handleChange} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Lokasi Distribusi *</label>
              <input type="text" name="location" className="form-input" placeholder="Contoh: Jl. Asia Afrika, Bandung" required value={formData.location} onChange={handleChange} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">
                  Jumlah Dibagikan * {formData.donationId && <span style={{ color: 'var(--primary-green)' }}>(Sisa: {getRemainingQty(parseInt(formData.donationId))})</span>}
                </label>
                <input 
                  type="number" 
                  name="qty" 
                  className="form-input" 
                  required 
                  min="1" 
                  max={formData.donationId ? getRemainingQty(parseInt(formData.donationId)) : ""}
                  value={formData.qty} 
                  onChange={handleChange} 
                />
              </div>
              <div className="form-group">
                <label className="form-label">Satuan *</label>
                <input type="text" name="unit" className="form-input" required value={formData.unit} onChange={handleChange} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Cerita Distribusi *</label>
              <textarea 
                name="story" 
                className="form-input" 
                rows="4" 
                placeholder="Ceritakan momen distribusi: Siapa yang menerima? Bagaimana reaksinya? Kondisi di lapangan seperti apa?" 
                required 
                value={formData.story} 
                onChange={handleChange}
                style={{ resize: 'vertical' }}
              ></textarea>
            </div>

            <div className="form-group">
              <label className="form-label">Upload Foto Bukti (Opsional)</label>
              <input 
                type="file" 
                accept="image/*"
                className="form-input" 
                onChange={handlePhotoUpload}
              />
              {formData.photo && (
                <div style={{ marginTop: '0.5rem' }}>
                  <img src={formData.photo} alt="Preview Bukti" style={{ width: '100%', maxHeight: '200px', objectFit: 'cover', borderRadius: '8px' }} />
                </div>
              )}
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Jika kosong, sistem akan menggunakan gambar default.</p>
            </div>

            <div className="flex gap-4" style={{ marginTop: '2rem' }}>
              <button type="button" onClick={() => navigate('/relawan')} className="btn btn-outline" style={{ flex: 1, borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}>
                Batal
              </button>
              <button type="submit" className="btn btn-secondary" style={{ flex: 2 }}>
                Upload Bukti
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UploadProof;
