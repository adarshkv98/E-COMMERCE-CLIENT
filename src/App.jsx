import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from '../components/NavBar';
import HomePage from '../pages/HomePage';
import AboutUs from '../pages/AboutusPage';
import ContactPage from '../pages/ContactPage';
import LoginPage from '../pages/LoginPage';
import SignUpPage from '../pages/SignupPage';
import Footer from '../components/Footer';
import Dashboard from '../pages/DashboardPage'; // Correct import

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/dashboard" element={<Dashboard />} /> {/* Fixed */}
        <Route path="/contact" element={<ContactPage />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
