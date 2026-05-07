import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';

const CreateDonation = () => {
  const { addDonation } = useAppContext();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    qty: '',
    unit: 'Bungkus', // default
    availableUntil: '',
    image: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addDonation({
      title: formData.title,
      qty: Number(formData.qty),
      unit: formData.unit,
      availableUntil: formData.availableUntil,
      image: formData.image || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop"
    });
    navigate('/donatur');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={{ padding: '4rem 0', background: 'var(--bg-color)', minHeight: '100vh' }}>
      <div className="container" style={{ maxWidth: '600px' }}>
        <div className="card">
          <h2 style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ color: 'var(--primary-green)' }}>Input</span> Makanan Donasi
          </h2>
          <p className="text-muted" style={{ marginBottom: '2rem', fontSize: '0.9rem' }}>Masukkan detail makanan surplus yang ingin didonasikan.</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Nama Makanan *</label>
              <input 
                type="text" 
                name="title" 
                className="form-input" 
                placeholder="Contoh: Roti Manis & Roti Tawar Sisa" 
                required 
                value={formData.title}
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">Jumlah *</label>
                <input 
                  type="number" 
                  name="qty" 
                  className="form-input" 
                  placeholder="Contoh: 10" 
                  required 
                  min="1"
                  value={formData.qty}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Satuan *</label>
                <select 
                  name="unit" 
                  className="form-input" 
                  required
                  value={formData.unit}
                  onChange={handleChange}
                  style={{ appearance: 'auto' }}
                >
                  <option value="Bungkus">Bungkus</option>
                  <option value="Kotak">Kotak</option>
                  <option value="Porsi">Porsi</option>
                  <option value="Potong">Potong</option>
                  <option value="Kg">Kg</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Tersedia Hingga Jam *</label>
              <input 
                type="time" 
                name="availableUntil" 
                className="form-input" 
                required 
                value={formData.availableUntil}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Upload Gambar Makanan (Opsional)</label>
              <input 
                type="file" 
                accept="image/*"
                className="form-input" 
                onChange={handleImageUpload}
              />
              {formData.image && (
                <div style={{ marginTop: '0.5rem' }}>
                  <img src={formData.image} alt="Preview" style={{ width: '100%', maxHeight: '200px', objectFit: 'cover', borderRadius: '8px' }} />
                </div>
              )}
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Jika kosong, sistem akan menggunakan gambar default.</p>
            </div>

            <div className="flex gap-4" style={{ marginTop: '2rem' }}>
              <button type="button" onClick={() => navigate('/donatur')} className="btn btn-outline" style={{ flex: 1, borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}>
                Batal
              </button>
              <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                Tambahkan ke Daftar Donasi
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateDonation;
