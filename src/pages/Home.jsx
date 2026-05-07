import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, ShieldCheck, Users, Globe, TrendingDown, Trash2, 
  CircleDollarSign, MapPin, CheckCircle, Home as HomeIcon, Hammer, Moon,
  Leaf
} from 'lucide-react';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section style={{ 
        position: 'relative', 
        padding: '8rem 0 6rem', 
        background: 'linear-gradient(rgba(64, 107, 45, 0.95), rgba(45, 90, 39, 0.85)), url("https://images.unsplash.com/photo-1593113514676-5f01cec71072?q=80&w=1200&auto=format&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white',
      }}>
        <div className="container">
          <div style={{ maxWidth: '600px' }}>
            <div style={{ 
              display: 'inline-block', 
              padding: '0.5rem 1rem', 
              background: 'rgba(0,0,0,0.2)', 
              border: '1px solid var(--secondary-orange)',
              borderRadius: '99px', 
              marginBottom: '2rem', 
              fontSize: '0.875rem',
              color: 'var(--secondary-orange-light)'
            }}>
              • Platform B2S + Mahasiswa Telkom University
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ background: 'white', padding: '0.5rem', borderRadius: '1rem', display: 'flex' }}>
                <img src="/logo.png" alt="REMPAH Logo" style={{ height: '64px', objectFit: 'contain' }} />
              </div>
              <h1 style={{ fontSize: '2.5rem', margin: 0, letterSpacing: '2px', display: 'none' }}>REMPAH</h1>
            </div>

            <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: '1.6', color: 'rgba(255,255,255,0.95)' }}>
              Platform digital yang menghubungkan donatur surplus pangan dengan relawan mahasiswa untuk mendistribusikan makanan layak konsumsi kepada masyarakat rentan di jalanan — 100% gratis, tanpa birokrasi.
            </p>
            
            <h3 style={{ fontSize: '1.25rem', color: 'var(--secondary-orange-light)', marginBottom: '2.5rem', fontStyle: 'italic' }}>
              "Selamatkan Berlebihnya, Sebarkan Berkahnya"
            </h3>
            
            <div className="flex gap-4">
              <Link to="/donasi-tersedia" className="btn btn-secondary">
                Lihat Donasi Tersedia →
              </Link>
              <Link to="/login" className="btn btn-outline" style={{ borderColor: 'rgba(255,255,255,0.5)', color: 'white' }}>
                Dashboard Donatur
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{ background: 'linear-gradient(to right, rgba(92, 75, 41, 1), rgba(139, 87, 42, 1))', color: 'white', padding: '1.5rem 0' }}>
        <div className="container grid grid-cols-3 gap-4 text-center">
          <div>
            <h2 style={{ fontSize: '1.5rem', color: 'white', marginBottom: '0.25rem' }}>2</h2>
            <p style={{ fontSize: '0.85rem', opacity: 0.9 }}>Donasi Tersedia</p>
          </div>
          <div>
            <h2 style={{ fontSize: '1.5rem', color: 'white', marginBottom: '0.25rem' }}>1</h2>
            <p style={{ fontSize: '0.85rem', opacity: 0.9 }}>Sudah Diklaim</p>
          </div>
          <div>
            <h2 style={{ fontSize: '1.5rem', color: 'white', marginBottom: '0.25rem' }}>3</h2>
            <p style={{ fontSize: '0.85rem', opacity: 0.9 }}>Bukti Distribusi</p>
          </div>
        </div>
      </section>

      {/* Apa itu REMPAH Section */}
      <section style={{ padding: '6rem 0', background: 'var(--bg-color)' }}>
        <div className="container">
          <div className="grid grid-cols-2 gap-12 items-center">
            <div>
              <div className="badge badge-orange" style={{ marginBottom: '1rem', background: 'rgba(231, 111, 81, 0.1)', color: 'var(--secondary-orange-dark)' }}>Tentang Kami</div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--text-main)' }}>Apa itu <span style={{ color: 'var(--secondary-orange-dark)' }}>REMPAH?</span></h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                REMPAH (Rescue Makanan Penuh Berkah) merupakan proyek sosial yang diinisiasi oleh mahasiswa sebagai bentuk kepedulian terhadap permasalahan <strong>pemborosan makanan (food waste)</strong> dan ketimpangan distribusi pangan di masyarakat.
              </p>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Kami hadir sebagai jembatan antara pihak yang memiliki kelebihan makanan utuh layak konsumsi dengan masyarakat jalanan yang membutuhkan, agar sumber daya yang bernilai tidak berakhir di tempat sampah.
              </p>
              <div style={{ background: 'rgba(64, 145, 108, 0.1)', padding: '1.5rem', borderLeft: '4px solid var(--primary-green)', borderRadius: '4px', marginBottom: '1.5rem' }}>
                <strong style={{ color: 'var(--primary-green-dark)', display: 'block', marginBottom: '0.25rem' }}>Bukan B2C — Kami adalah B2S (Business-to-Social)</strong>
                <span style={{ fontSize: '0.9rem', color: 'var(--primary-green)' }}>Relawan mengklaim donasi untuk didistribusikan kembali kepada masyarakat. 100% gratis, tanpa pungutan biaya apapun.</span>
              </div>
              <Link to="/tentang" style={{ color: 'var(--secondary-orange-dark)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Pelajari Lebih Lanjut &rsaquo;
              </Link>
            </div>
            <div style={{ position: 'relative' }}>
              <img src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=800&auto=format&fit=crop" alt="Tim Mahasiswa" style={{ width: '100%', borderRadius: '1rem', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
              <div style={{ position: 'absolute', bottom: '-1.5rem', left: '-1.5rem', background: 'var(--secondary-orange-dark)', color: 'white', padding: '1.5rem', borderRadius: '1rem', boxShadow: '0 10px 20px rgba(231,111,81,0.3)' }}>
                <h3 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '0.25rem' }}>100%</h3>
                <p style={{ fontSize: '0.9rem', margin: 0 }}>Gratis & Donasi</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latar Belakang Masalah */}
      <section style={{ padding: '6rem 0', background: 'white' }}>
        <div className="container text-center">
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Latar Belakang Masalah</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '4rem' }}>Mengapa REMPAH dibutuhkan Indonesia</p>
          
          <div className="grid grid-cols-4 gap-6">
            <div className="card text-center" style={{ padding: '2.5rem 1.5rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '48px', height: '48px', background: 'rgba(231, 111, 81, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <TrendingDown color="var(--secondary-orange-dark)" size={24} />
              </div>
              <h3 style={{ fontSize: '2rem', color: 'var(--secondary-orange-dark)', marginBottom: '0.5rem' }}>39.76%</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem' }}>Komposisi sampah makanan nasional (SIPSN)</p>
            </div>
            
            <div className="card text-center" style={{ padding: '2.5rem 1.5rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '48px', height: '48px', background: 'rgba(231, 111, 81, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <Globe color="var(--secondary-orange-dark)" size={24} />
              </div>
              <h3 style={{ fontSize: '2rem', color: 'var(--secondary-orange-dark)', marginBottom: '0.5rem' }}>27.2 Jt</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem' }}>Ton sampah makanan per tahun di Indonesia</p>
            </div>

            <div className="card text-center" style={{ padding: '2.5rem 1.5rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '48px', height: '48px', background: 'rgba(231, 111, 81, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <CircleDollarSign color="var(--secondary-orange-light)" size={24} />
              </div>
              <h3 style={{ fontSize: '2rem', color: 'var(--secondary-orange-light)', marginBottom: '0.5rem' }}>Rp346T</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem' }}>Kerugian ekonomi akibat food waste per tahun</p>
            </div>

            <div className="card text-center" style={{ padding: '2.5rem 1.5rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '48px', height: '48px', background: 'rgba(64, 145, 108, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <Users color="var(--primary-green)" size={24} />
              </div>
              <h3 style={{ fontSize: '2rem', color: 'var(--primary-green)', marginBottom: '0.5rem' }}>#2</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem' }}>Indonesia penghasil sampah makanan terbesar di dunia</p>
            </div>
          </div>
        </div>
      </section>

      {/* Operasional Section */}
      <section style={{ padding: '6rem 0', background: 'white' }}>
        <div className="container text-center">
          <div className="badge badge-green" style={{ marginBottom: '1rem', background: 'rgba(64,145,108,0.1)', color: 'var(--primary-green)' }}>Cara Kerja Web REMPAH</div>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Proses Operasional</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '4rem' }}>4 tahapan praktis dari donasi hingga distribusi makanan ke tangan yang membutuhkan</p>

          <div className="grid grid-cols-4 gap-6" style={{ textAlign: 'left' }}>
            <div className="card" style={{ border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)', position: 'relative' }}>
              <div style={{ width: '40px', height: '40px', background: 'var(--primary-green-dark)', color: 'white', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', marginBottom: '1.5rem', fontSize: '1.25rem' }}>1</div>
              <h4 style={{ marginBottom: '0.75rem', fontSize: '1.1rem' }}>Listing Donasi</h4>
              <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>Mitra donatur memasukkan jumlah makanan sisa yang siap didonasikan sore hari.</p>
            </div>
            <div className="card" style={{ border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '40px', height: '40px', background: 'var(--secondary-orange-dark)', color: 'white', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', marginBottom: '1.5rem', fontSize: '1.25rem' }}>2</div>
              <h4 style={{ marginBottom: '0.75rem', fontSize: '1.1rem' }}>Rescue Claim</h4>
              <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>Relawan membuka Web REMPAH, monitor ketersediaan, lalu tekan tombol "Klaim".</p>
            </div>
            <div className="card" style={{ border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '40px', height: '40px', background: 'var(--primary-green-dark)', color: 'white', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', marginBottom: '1.5rem', fontSize: '1.25rem' }}>3</div>
              <h4 style={{ marginBottom: '0.75rem', fontSize: '1.1rem' }}>Verifikasi & Penjemputan</h4>
              <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>Relawan datang ke toko donatur, verifikasi kelayakan, dan mengambil makanan.</p>
            </div>
            <div className="card" style={{ border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '40px', height: '40px', background: 'var(--secondary-orange-dark)', color: 'white', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', marginBottom: '1.5rem', fontSize: '1.25rem' }}>4</div>
              <h4 style={{ marginBottom: '0.75rem', fontSize: '1.1rem' }}>Distribusi & Pelaporan</h4>
              <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>Makanan dibagikan langsung ke target di jalanan, lalu foto bukti diunggah ke web.</p>
            </div>
          </div>
        </div>
      </section>

      {/* VISI MISI Section */}
      <section style={{ padding: '6rem 0', background: 'var(--primary-green-dark)' }}>
        <div className="container grid grid-cols-2 gap-12 items-center">
          <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'white' }}>VISI</h2>
            <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '3rem', fontSize: '1.1rem', lineHeight: '1.6' }}>
              Menjadi platform digital gerakan sosial yang berkelanjutan dalam mengurangi pemborosan makanan dan barang, serta menciptakan distribusi yang lebih adil dan berdampak bagi masyarakat yang membutuhkan.
            </p>
            
            <h3 style={{ fontSize: '2rem', color: 'var(--secondary-orange-light)', marginBottom: '2rem' }}>MISI</h3>
            <div className="grid grid-cols-2 gap-4">
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--secondary-orange-light)', marginBottom: '0.5rem' }}>01</div>
                <h4 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.1rem' }}>Mengembangkan Platform Web</h4>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', lineHeight: '1.5' }}>Menghubungkan donatur surplus dengan relawan distribusi secara real-time.</p>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--secondary-orange-light)', marginBottom: '0.5rem' }}>02</div>
                <h4 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.1rem' }}>Menyelamatkan Makanan Surplus</h4>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', lineHeight: '1.5' }}>Makanan layak konsumsi diselamatkan agar tidak berakhir di TPA.</p>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--secondary-orange-light)', marginBottom: '0.5rem' }}>03</div>
                <h4 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.1rem' }}>Distribusi Tepat Sasaran</h4>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', lineHeight: '1.5' }}>Menyalurkan bantuan pangan kepada masyarakat pra-sejahtera dan pekerja informal.</p>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--secondary-orange-light)', marginBottom: '0.5rem' }}>04</div>
                <h4 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.1rem' }}>Edukasi & Transparansi</h4>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', lineHeight: '1.5' }}>Membangun kesadaran food waste melalui transparansi penyaluran digital.</p>
              </div>
            </div>
          </div>
          <div>
            <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop" alt="Relawan Berbagi Makanan" style={{ width: '100%', borderRadius: '1rem', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }} />
          </div>
        </div>
      </section>

      {/* Nilai-Nilai Section */}
      <section style={{ padding: '6rem 0', background: 'white' }}>
        <div className="container">
          <h2 className="text-center" style={{ marginBottom: '4rem', fontSize: '2rem', color: 'var(--text-main)' }}>Nilai-Nilai REMPAH</h2>
          <div className="grid grid-cols-4 gap-6">
            <div className="card text-center" style={{ padding: '3rem 2rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '64px', height: '64px', background: 'rgba(231, 111, 81, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <Heart color="var(--secondary-orange-dark)" size={32} />
              </div>
              <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Keberadaban</h4>
              <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>Makanan utuh berkualitas baik demi menjaga martabat penerima manfaat.</p>
            </div>
            <div className="card text-center" style={{ padding: '3rem 2rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '64px', height: '64px', background: 'rgba(45, 106, 79, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <ShieldCheck color="var(--primary-green)" size={32} />
              </div>
              <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Keadilan Mikro</h4>
              <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>Akses pangan premium untuk mereka di piramida ekonomi terbawah.</p>
            </div>
            <div className="card text-center" style={{ padding: '3rem 2rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '64px', height: '64px', background: 'rgba(45, 106, 79, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <Users color="var(--primary-green)" size={32} />
              </div>
              <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Gotong Royong Digital</h4>
              <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>Ekosistem yang mensinergikan donatur lokal, mahasiswa, dan masyarakat.</p>
            </div>
            <div className="card text-center" style={{ padding: '3rem 2rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: '64px', height: '64px', background: 'rgba(231, 111, 81, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <Globe color="var(--secondary-orange-dark)" size={32} />
              </div>
              <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Transparansi</h4>
              <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>Akuntabilitas penuh melalui pelaporan bukti penyaluran di platform web.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sasaran Program */}
      <section style={{ padding: '6rem 0', background: 'var(--bg-color)' }}>
        <div className="container text-center">
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Sasaran Program</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '4rem' }}>Kelompok masyarakat rentan di daerah Bojongsoang dan sekitarnya</p>

          <div className="grid grid-cols-3 gap-6 text-left">
            <div className="card" style={{ padding: '2rem', border: '1px solid var(--border-color)' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <Hammer color="var(--secondary-orange-dark)" size={32} />
              </div>
              <h4 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>Pekerja Informal Jalanan</h4>
              <p className="text-muted" style={{ fontSize: '0.9rem' }}>Pemulung & pekerja kasar yang berisiko kekurangan gizi</p>
            </div>
            <div className="card" style={{ padding: '2rem', border: '1px solid var(--border-color)' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <HomeIcon color="var(--secondary-orange-dark)" size={32} />
              </div>
              <h4 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>Tunawisma</h4>
              <p className="text-muted" style={{ fontSize: '0.9rem' }}>Masyarakat yang menjadikan jalanan sebagai tempat tinggal</p>
            </div>
            <div className="card" style={{ padding: '2rem', border: '1px solid var(--border-color)' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <Moon color="var(--secondary-orange-light)" size={32} />
              </div>
              <h4 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>Pekerja Malam</h4>
              <p className="text-muted" style={{ fontSize: '0.9rem' }}>Ojek online (ojol) & satpam yang bekerja hingga larut malam</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mitra Pionir Pertama */}
      <section style={{ padding: '6rem 0', background: 'white' }}>
        <div className="container">
          <div style={{ background: 'var(--primary-green-dark)', borderRadius: '1.5rem', padding: '4rem', color: 'white' }}>
            <div className="grid grid-cols-2 gap-12 items-center">
              <div>
                <div style={{ display: 'inline-block', padding: '0.25rem 1rem', background: 'rgba(231,111,81,0.2)', color: 'var(--secondary-orange-light)', borderRadius: '99px', fontSize: '0.85rem', marginBottom: '1.5rem', border: '1px solid var(--secondary-orange-dark)' }}>
                  ✨ Mitra Pionir Pertama
                </div>
                <h2 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '1rem' }}>Toko Roti Global Bakery</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'rgba(255,255,255,0.8)' }}>
                  <MapPin size={18} /> Ciwastra, Bandung
                </div>
                <p style={{ color: 'rgba(255,255,255,0.9)', lineHeight: '1.7', marginBottom: '2rem' }}>
                  Toko roti lokal yang memiliki produk roti segar harian yang terkadang tidak habis terjual. Melalui sistem REMPAH, sisa roti didonasikan 100% gratis kepada tim relawan untuk diklaim via web, lalu didistribusikan kepada yang membutuhkan.
                </p>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '0.9rem' }}>
                  <CheckCircle size={18} color="var(--secondary-orange-light)" /> Donasi tersedia setiap sore hari
                </div>
              </div>
              
              <div>
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '2rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <h4 style={{ color: 'white', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <ShieldCheck size={20} color="var(--primary-green-light)" /> Skema Kerjasama
                  </h4>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'rgba(255,255,255,0.9)' }}>
                      <CheckCircle size={18} color="var(--secondary-orange-light)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      Roti segar sisa hari yang masih layak konsumsi
                    </li>
                    <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'rgba(255,255,255,0.9)' }}>
                      <CheckCircle size={18} color="var(--secondary-orange-light)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      Donasi dilakukan 100% secara gratis
                    </li>
                    <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'rgba(255,255,255,0.9)' }}>
                      <CheckCircle size={18} color="var(--secondary-orange-light)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      Relawan datang untuk penjemputan setelah klaim di web
                    </li>
                    <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'rgba(255,255,255,0.9)' }}>
                      <CheckCircle size={18} color="var(--secondary-orange-light)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      Foto distribusi diunggah sebagai bukti transparansi
                    </li>
                    <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'rgba(255,255,255,0.9)' }}>
                      <CheckCircle size={18} color="var(--secondary-orange-light)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      Donatur melihat dampak nyata lewat dashboard
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '5rem 0', background: 'var(--secondary-orange-dark)', color: 'white', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: 'white', marginBottom: '1rem', fontSize: '2.5rem' }}>Bergabunglah dengan Gerakan REMPAH</h2>
          <p style={{ marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem', fontSize: '1.1rem', opacity: 0.9 }}>
            Jadilah bagian dari solusi food waste Indonesia. Donasikan makanan surplus Anda atau bergabung sebagai relawan distribusi.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/login" className="btn" style={{ background: 'var(--primary-green-dark)', color: 'white', padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
              <Heart size={20} fill="white" /> Jadi Donatur
            </Link>
            <Link to="/login" className="btn" style={{ background: 'white', color: 'var(--secondary-orange-dark)', padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
              <Users size={20} /> Jadi Relawan
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
