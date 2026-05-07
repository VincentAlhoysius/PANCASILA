import React from 'react';
import { 
  Crown, Monitor, Truck, Camera, HeartHandshake,
  Zap, CircleDollarSign, Rocket, ShieldCheck, Eye,
  MapPin, CheckCircle, Users
} from 'lucide-react';

const About = () => {
  return (
    <div>
      {/* Hero Section */}
      <section style={{ 
        padding: '6rem 0', 
        background: 'linear-gradient(to bottom, rgba(92, 75, 41, 0.9), rgba(139, 87, 42, 0.95))',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <img src="/logo.png" alt="REMPAH Logo" style={{ height: '64px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
          </div>
          <div style={{ 
            display: 'inline-block', 
            padding: '0.25rem 1rem', 
            background: 'rgba(255,255,255,0.2)', 
            borderRadius: '99px', 
            marginBottom: '1rem', 
            fontSize: '0.85rem'
          }}>
            Mahasiswa Sistem Informasi — Telkom University
          </div>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Tentang REMPAH</h1>
          <p style={{ fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', color: 'rgba(255,255,255,0.9)' }}>
            Proyek sosial mahasiswa yang mengubah food waste menjadi berkah nyata bagi masyarakat yang membutuhkan melalui platform digital inovatif.
          </p>
        </div>
      </section>

      {/* Apa itu REMPAH */}
      <section style={{ padding: '5rem 0', background: 'white' }}>
        <div className="container">
          <div className="grid grid-cols-2 gap-12 items-center">
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--text-main)' }}>Apa itu REMPAH?</h2>
              <p style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: '1.7' }}>
                <strong>REMPAH (Rescue Makanan Penuh Berkah)</strong> merupakan sebuah proyek sosial yang diinisiasi oleh mahasiswa Program Studi Sistem Informasi, Telkom University sebagai bentuk kepedulian terhadap permasalahan pemborosan makanan (food waste) dan ketimpangan distribusi pangan di masyarakat.
              </p>
              <p style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: '1.7' }}>
                Kami hadir sebagai jembatan antara pihak yang memiliki kelebihan makanan utuh layak konsumsi dengan masyarakat jalanan yang membutuhkan, agar sumber daya yang bernilai tidak berakhir di tempat sampah.
              </p>
              <div style={{ background: 'rgba(231, 111, 81, 0.05)', padding: '1.5rem', border: '1px solid rgba(231, 111, 81, 0.2)', borderRadius: '8px', borderLeft: '4px solid var(--secondary-orange-dark)' }}>
                <h4 style={{ color: 'var(--secondary-orange-dark)', marginBottom: '0.25rem', fontSize: '1.1rem' }}>"Selamatkan Berlebihnya, Sebarkan Berkahnya"</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--secondary-orange-dark)', margin: 0 }}>Slogan REMPAH</p>
              </div>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=800&auto=format&fit=crop" alt="Tim Mahasiswa" style={{ width: '100%', borderRadius: '1rem', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* VISI MISI */}
      <section style={{ padding: '4rem 0', background: 'var(--bg-color)' }}>
        <div className="container grid grid-cols-2 gap-8">
          <div className="card" style={{ padding: '3rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ background: 'rgba(64,145,108,0.1)', padding: '0.5rem', borderRadius: '50%' }}>
                <Eye color="var(--primary-green)" size={24} />
              </div>
              <h3 style={{ fontSize: '1.5rem', margin: 0 }}>VISI</h3>
            </div>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.7' }}>
              Menjadi platform digital gerakan sosial yang berkelanjutan dalam mengurangi pemborosan makanan dan barang, serta menciptakan distribusi yang lebih adil dan berdampak bagi masyarakat yang membutuhkan.
            </p>
          </div>
          
          <div className="card" style={{ padding: '3rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ background: 'rgba(231,111,81,0.1)', padding: '0.5rem', borderRadius: '50%' }}>
                <Rocket color="var(--secondary-orange-dark)" size={24} />
              </div>
              <h3 style={{ fontSize: '1.5rem', margin: 0 }}>MISI</h3>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                <span style={{ color: 'var(--primary-green)', fontWeight: 'bold' }}>1</span>
                Mengembangkan platform web yang menghubungkan donatur surplus dengan relawan distribusi
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                <span style={{ color: 'var(--primary-green)', fontWeight: 'bold' }}>2</span>
                Menyelamatkan makanan surplus yang masih layak konsumsi agar tidak terbuang sia-sia
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                <span style={{ color: 'var(--primary-green)', fontWeight: 'bold' }}>3</span>
                Menyalurkan bantuan pangan secara tepat sasaran kepada masyarakat pra-sejahtera dan pekerja informal
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                <span style={{ color: 'var(--primary-green)', fontWeight: 'bold' }}>4</span>
                Membangun kesadaran masyarakat tentang pentingnya mengurangi food waste melalui transparansi digital
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Struktur Organisasi */}
      <section style={{ padding: '6rem 0', background: 'white' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <Users color="var(--secondary-orange-dark)" size={28} /> Struktur Organisasi
            </h2>
            <p className="text-muted">Tim REMPAH — Sistem Informasi, Telkom University</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '900px', margin: '0 auto' }}>
            {/* Project Coordinator */}
            <div className="card flex" style={{ padding: 0, overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '200px', background: 'var(--primary-green-dark)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', color: 'white', textAlign: 'center' }}>
                <Crown size={32} color="var(--secondary-orange-light)" style={{ marginBottom: '0.5rem' }} />
                <h4 style={{ fontSize: '0.95rem', color: 'white' }}>Project Coordinator</h4>
              </div>
              <div style={{ padding: '1.5rem', flex: 1 }}>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <span className="badge" style={{ background: 'rgba(231,111,81,0.1)', color: 'var(--secondary-orange-dark)' }}>Mochamad Rizky Maulana Adiansyah</span>
                  <span className="badge" style={{ background: 'rgba(231,111,81,0.1)', color: 'var(--secondary-orange-dark)' }}>Vincent Alhayska</span>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>Bertanggung jawab atas arah strategis proyek, koordinasi antar divisi, dan pengambilan keputusan darurat di lapangan.</p>
              </div>
            </div>

            {/* Web Developer */}
            <div className="card flex" style={{ padding: 0, overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '200px', background: 'var(--secondary-orange-dark)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', color: 'white', textAlign: 'center' }}>
                <Monitor size={32} color="white" style={{ marginBottom: '0.5rem' }} />
                <h4 style={{ fontSize: '0.95rem', color: 'white' }}>Web Developer & IT Support</h4>
              </div>
              <div style={{ padding: '1.5rem', flex: 1 }}>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <span className="badge" style={{ background: 'rgba(231,111,81,0.1)', color: 'var(--secondary-orange-dark)' }}>Devota Edra Athalomo</span>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>Merancang UI/UX Web REMPAH, mendevelop fitur klaim makanan, dan maintenance website.</p>
              </div>
            </div>

            {/* QA & Logistics */}
            <div className="card flex" style={{ padding: 0, overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '200px', background: 'var(--primary-green)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', color: 'white', textAlign: 'center' }}>
                <Truck size={32} color="var(--secondary-orange-light)" style={{ marginBottom: '0.5rem' }} />
                <h4 style={{ fontSize: '0.95rem', color: 'white' }}>Quality Assurance & Logistics</h4>
              </div>
              <div style={{ padding: '1.5rem', flex: 1 }}>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <span className="badge" style={{ background: 'rgba(64,145,108,0.1)', color: 'var(--primary-green-dark)' }}>Luthfi Hafizhaputra Romadlan</span>
                  <span className="badge" style={{ background: 'rgba(64,145,108,0.1)', color: 'var(--primary-green-dark)' }}>Muhammad Rakha Alfaruq</span>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>Menjemput makanan ke lokasi donatur, melakukan verifikasi kelayakan konsumsi, dan distribusi via motor.</p>
              </div>
            </div>

            {/* Digital Advocacy */}
            <div className="card flex" style={{ padding: 0, overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '200px', background: '#b06a46', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', color: 'white', textAlign: 'center' }}>
                <Camera size={32} color="white" style={{ marginBottom: '0.5rem' }} />
                <h4 style={{ fontSize: '0.95rem', color: 'white' }}>Digital Advocacy & Documentation</h4>
              </div>
              <div style={{ padding: '1.5rem', flex: 1 }}>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <span className="badge" style={{ background: 'rgba(231,111,81,0.1)', color: 'var(--secondary-orange-dark)' }}>Yudhistira Sebastian</span>
                  <span className="badge" style={{ background: 'rgba(231,111,81,0.1)', color: 'var(--secondary-orange-dark)' }}>Syarief Saleh Madhy</span>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>Mendokumentasikan aksi untuk pelaporan di website, serta mengolah publikasi media sosial.</p>
              </div>
            </div>

            {/* Donor Relations */}
            <div className="card flex" style={{ padding: 0, overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '200px', background: 'var(--primary-green-light)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', color: 'white', textAlign: 'center' }}>
                <HeartHandshake size={32} color="var(--secondary-orange-light)" style={{ marginBottom: '0.5rem' }} />
                <h4 style={{ fontSize: '0.95rem', color: 'white' }}>Donor Relations & Partnership</h4>
              </div>
              <div style={{ padding: '1.5rem', flex: 1 }}>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <span className="badge" style={{ background: 'rgba(64,145,108,0.1)', color: 'var(--primary-green-dark)' }}>Muhammad Lukman Hakim</span>
                  <span className="badge" style={{ background: 'rgba(64,145,108,0.1)', color: 'var(--primary-green-dark)' }}>Michael William Setiawan Wee</span>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>Mencari, mengakuisisi, dan menjaga relasi dengan donatur lokal seperti toko roti agar bergabung ke platform.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gap Analysis */}
      <section style={{ padding: '6rem 0', background: 'var(--bg-color)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2rem' }}>Gap Analysis</h2>
            <p className="text-muted">Mengapa REMPAH berbeda dari aplikasi food rescue komersial yang sudah ada</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '1000px', margin: '0 auto' }}>
            {/* Celah Orientasi */}
            <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-color)', background: 'white' }}>
              <div style={{ background: 'var(--primary-green-dark)', padding: '1rem 1.5rem', color: 'white', fontWeight: 'bold' }}>Celah Orientasi Pengguna</div>
              <div className="grid grid-cols-2">
                <div style={{ padding: '1.5rem', borderRight: '1px solid var(--border-color)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 'bold' }}>APLIKASI LAIN</div>
                  <p style={{ fontSize: '0.9rem', margin: 0 }}>Pengguna membeli makanan diskon untuk dikonsumsi sendiri (B2C)</p>
                </div>
                <div style={{ padding: '1.5rem', background: 'rgba(64,145,108,0.05)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--primary-green-dark)', marginBottom: '0.5rem', fontWeight: 'bold' }}>WEB REMPAH</div>
                  <p style={{ fontSize: '0.9rem', margin: 0 }}>Relawan mengklaim donasi makanan via web untuk didistribusikan kembali kepada masyarakat (B2S)</p>
                </div>
              </div>
            </div>

            {/* Celah Target */}
            <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-color)', background: 'white' }}>
              <div style={{ background: 'var(--primary-green-dark)', padding: '1rem 1.5rem', color: 'white', fontWeight: 'bold' }}>Celah Target Mitra</div>
              <div className="grid grid-cols-2">
                <div style={{ padding: '1.5rem', borderRight: '1px solid var(--border-color)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 'bold' }}>APLIKASI LAIN</div>
                  <p style={{ fontSize: '0.9rem', margin: 0 }}>Mayoritas bermitra dengan restoran franchise di pusat kota</p>
                </div>
                <div style={{ padding: '1.5rem', background: 'rgba(64,145,108,0.05)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--primary-green-dark)', marginBottom: '0.5rem', fontWeight: 'bold' }}>WEB REMPAH</div>
                  <p style={{ fontSize: '0.9rem', margin: 0 }}>Fokus merangkul Donatur Skala Mikro — warung rumahan, pedagang kaki lima, hingga toko roti lokal</p>
                </div>
              </div>
            </div>

            {/* Celah Transparansi */}
            <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-color)', background: 'white' }}>
              <div style={{ background: 'var(--primary-green-dark)', padding: '1rem 1.5rem', color: 'white', fontWeight: 'bold' }}>Celah Transparansi Penyaluran</div>
              <div className="grid grid-cols-2">
                <div style={{ padding: '1.5rem', borderRight: '1px solid var(--border-color)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 'bold' }}>APLIKASI LAIN</div>
                  <p style={{ fontSize: '0.9rem', margin: 0 }}>Transaksi selesai ketika makanan diambil — tidak ada follow up</p>
                </div>
                <div style={{ padding: '1.5rem', background: 'rgba(64,145,108,0.05)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--primary-green-dark)', marginBottom: '0.5rem', fontWeight: 'bold' }}>WEB REMPAH</div>
                  <p style={{ fontSize: '0.9rem', margin: 0 }}>Dilengkapi fitur Report Distribusi. Relawan wajib mengunggah foto penyaluran ke website</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Keunggulan REMPAH */}
      <section style={{ padding: '5rem 0', background: 'white' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <Zap color="var(--secondary-orange-dark)" size={28} /> Keunggulan REMPAH
            </h2>
          </div>

          <div style={{ maxWidth: '1000px', margin: '0 auto', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
            <div className="grid grid-cols-12" style={{ background: 'var(--primary-green-dark)', color: 'white', padding: '1rem 1.5rem', fontWeight: 'bold' }}>
              <div className="col-span-3" style={{ gridColumn: 'span 3' }}>Fitur</div>
              <div className="col-span-9" style={{ gridColumn: 'span 9' }}>Keunggulan REMPAH</div>
            </div>
            
            <div className="grid grid-cols-12 items-center" style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <div className="col-span-3" style={{ gridColumn: 'span 3', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', color: 'var(--text-main)' }}>
                <Zap size={18} color="var(--secondary-orange-dark)" /> Birokrasi
              </div>
              <div className="col-span-9" style={{ gridColumn: 'span 9', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Tanpa izin rumit, eksekusi independen dan terekam secara digital.</div>
            </div>

            <div className="grid grid-cols-12 items-center" style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)', background: 'var(--bg-color)' }}>
              <div className="col-span-3" style={{ gridColumn: 'span 3', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', color: 'var(--text-main)' }}>
                <CircleDollarSign size={18} color="var(--secondary-orange-dark)" /> Anggaran
              </div>
              <div className="col-span-9" style={{ gridColumn: 'span 9', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Rp0 untuk pembelian makanan. Murni memfasilitasi penyaluran donasi 100% gratis.</div>
            </div>

            <div className="grid grid-cols-12 items-center" style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <div className="col-span-3" style={{ gridColumn: 'span 3', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', color: 'var(--text-main)' }}>
                <Rocket size={18} color="var(--primary-green)" /> Kecepatan
              </div>
              <div className="col-span-9" style={{ gridColumn: 'span 9', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Distribusi berbasis sistem klaim real-time dengan dampak seketika di hari yang sama.</div>
            </div>

            <div className="grid grid-cols-12 items-center" style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)', background: 'var(--bg-color)' }}>
              <div className="col-span-3" style={{ gridColumn: 'span 3', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', color: 'var(--text-main)' }}>
                <ShieldCheck size={18} color="var(--primary-green)" /> Kualitas
              </div>
              <div className="col-span-9" style={{ gridColumn: 'span 9', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Standar makanan utuh layak konsumsi yang dijaga mutunya sebelum didistribusikan.</div>
            </div>

            <div className="grid grid-cols-12 items-center" style={{ padding: '1.25rem 1.5rem' }}>
              <div className="col-span-3" style={{ gridColumn: 'span 3', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', color: 'var(--text-main)' }}>
                <Eye size={18} color="var(--primary-green-dark)" /> Transparansi
              </div>
              <div className="col-span-9" style={{ gridColumn: 'span 9', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Dilengkapi fitur pelaporan penyaluran yang bisa dipantau langsung oleh donatur.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mitra Pionir Pertama (Dark Section) */}
      <section style={{ padding: '6rem 0', background: 'var(--primary-green-dark)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <div style={{ display: 'inline-block', padding: '0.25rem 1rem', background: 'rgba(231,111,81,0.2)', color: 'var(--secondary-orange-light)', borderRadius: '99px', fontSize: '0.85rem', marginBottom: '1.5rem', border: '1px solid var(--secondary-orange-dark)' }}>
              ✨ Mitra Pionir Pertama
            </div>
            <h2 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '1rem' }}>Toko Roti Global Bakery</h2>
            <p style={{ color: 'rgba(255,255,255,0.9)', maxWidth: '700px', margin: '0 auto', lineHeight: '1.7' }}>
              Berlokasi di Ciwastra, Bandung. Toko roti lokal yang menjadi mitra pertama REMPAH dengan mendonasikan sisa roti harian secara 100% gratis kepada masyarakat yang membutuhkan melalui sistem klaim relawan di platform web.
            </p>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '2rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)', maxWidth: '600px', margin: '0 auto' }}>
            <h4 style={{ color: 'var(--secondary-orange-light)', marginBottom: '1.5rem', textAlign: 'center', fontSize: '1.1rem' }}>Skema Kerjasama</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'rgba(255,255,255,0.9)' }}>
                <CheckCircle size={18} color="var(--primary-green-light)" style={{ flexShrink: 0, marginTop: '2px' }} />
                Produk roti segar harian yang tidak habis terjual
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'rgba(255,255,255,0.9)' }}>
                <CheckCircle size={18} color="var(--primary-green-light)" style={{ flexShrink: 0, marginTop: '2px' }} />
                Donasi 100% gratis tanpa pungutan apapun
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'rgba(255,255,255,0.9)' }}>
                <CheckCircle size={18} color="var(--primary-green-light)" style={{ flexShrink: 0, marginTop: '2px' }} />
                Relawan mengklaim via web, lalu menjemput langsung
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'rgba(255,255,255,0.9)' }}>
                <CheckCircle size={18} color="var(--primary-green-light)" style={{ flexShrink: 0, marginTop: '2px' }} />
                Foto distribusi diunggah sebagai bukti transparansi
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
