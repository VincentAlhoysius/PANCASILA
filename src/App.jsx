import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import AvailableDonations from './pages/AvailableDonations';
import Login from './pages/Login';
import Register from './pages/Register';
import DonaturDashboard from './pages/donatur/Dashboard';
import CreateDonation from './pages/donatur/CreateDonation';
import RelawanDashboard from './pages/relawan/Dashboard';
import UploadProof from './pages/relawan/UploadProof';
import './App.css'; // Global App Overrides if any

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="tentang" element={<About />} />
            <Route path="donasi-tersedia" element={<AvailableDonations />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            
            <Route path="donatur">
              <Route index element={<DonaturDashboard />} />
              <Route path="buat-donasi" element={<CreateDonation />} />
            </Route>

            <Route path="relawan">
              <Route index element={<RelawanDashboard />} />
              <Route path="upload-bukti" element={<UploadProof />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
