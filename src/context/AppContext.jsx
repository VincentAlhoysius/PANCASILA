import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  // Users Authentication State
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('rempah_users');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('rempah_currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const userRole = currentUser ? currentUser.role : null;

  useEffect(() => {
    localStorage.setItem('rempah_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('rempah_currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('rempah_currentUser');
    }
  }, [currentUser]);

  // Mock Data untuk Donasi (Persistent via localStorage for better UX during testing)
  const [donations, setDonations] = useState(() => {
    const saved = localStorage.getItem('rempah_donations');
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        title: 'Roti Tawar & Roti Manis Sisa',
        qty: 10,
        unit: 'Bungkus',
        availableUntil: '20:00',
        status: 'available', // available, claimed, distributed
        donor: 'Toko Roti Global Bakery',
        createdAt: new Date().toISOString(),
      },
      {
        id: 2,
        title: 'Nasi Kotak Ayam',
        qty: 5,
        unit: 'Kotak',
        availableUntil: '21:00',
        status: 'claimed',
        donor: 'Warung Nasi Berkah',
        claimedBy: 'Tim Relawan Telkom',
        createdAt: new Date().toISOString(),
      }
    ];
  });

  // Mock Data untuk Bukti Distribusi
  const [distributions, setDistributions] = useState(() => {
    const saved = localStorage.getItem('rempah_distributions');
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        donationId: 2,
        volunteerName: 'Tim Relawan Telkom',
        donationTitle: 'Nasi Kotak Ayam',
        recipientName: 'Bapak Suparman',
        recipientType: 'Pemulung',
        location: 'Jl. Margonda Raya',
        qty: 2,
        unit: 'Kotak',
        story: 'Bapak Suparman sangat senang menerima makanan ini karena beliau belum makan dari siang.',
        photo: 'https://images.unsplash.com/photo-1593113514676-5f01cec71072?q=80&w=600&auto=format&fit=crop'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('rempah_donations', JSON.stringify(donations));
  }, [donations]);

  useEffect(() => {
    localStorage.setItem('rempah_distributions', JSON.stringify(distributions));
  }, [distributions]);


  // Actions
  const register = (userData) => {
    if (users.find(u => u.email === userData.email)) {
      return { success: false, message: 'Email sudah terdaftar!' };
    }
    const newUser = { ...userData, id: Date.now() };
    setUsers([...users, newUser]);
    return { success: true };
  };

  const login = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return { success: true, role: user.role };
    }
    return { success: false, message: 'Email atau password salah!' };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const addDonation = (donation) => {
    setDonations([{ ...donation, id: Date.now(), status: 'available', createdAt: new Date().toISOString(), donor: currentUser?.name || 'Anonim' }, ...donations]);
  };

  const claimDonation = (id) => {
    setDonations(donations.map(d => d.id === id ? { ...d, status: 'claimed', claimedBy: currentUser?.name || 'Relawan' } : d));
  };

  const addDistribution = (dist) => {
    const newDistributions = [{ ...dist, id: Date.now(), volunteerName: currentUser?.name || dist.volunteerName }, ...distributions];
    setDistributions(newDistributions);
    
    // Calculate total distributed for this donation
    const totalDistributed = newDistributions
      .filter(d => d.donationId === dist.donationId)
      .reduce((sum, d) => sum + Number(d.qty), 0);

    const donation = donations.find(d => d.id === dist.donationId);

    if (donation && totalDistributed >= donation.qty) {
      // Update donation status to distributed only if fully distributed
      setDonations(donations.map(d => d.id === dist.donationId ? { ...d, status: 'distributed' } : d));
    }
  };

  return (
    <AppContext.Provider value={{
      users, currentUser, userRole, register, login, logout,
      donations, addDonation, claimDonation,
      distributions, addDistribution
    }}>
      {children}
    </AppContext.Provider>
  );
};
