import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, ChevronLeft } from 'lucide-react';
import './ManagerLogin.css';

const ManagerLogin = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ email: '', password: '' });

  const handleLogin = (e) => {
    e.preventDefault();
    // Logic: If successful, navigate to dashboard
    console.log("Logging in...", credentials);
    navigate('/manager-dashboard');
  };

  return (
    <div className="ojas-auth-root">
      <div className="row g-0 auth-full-height">
        
        {/* --- DESKTOP LEFT SIDE (Hidden on Mobile) --- */}
        <div className="col-lg-6 d-none d-lg-flex desktop-brand-side">
          <div className="brand-overlay">
            <div className="ojas-pill">OJAS</div>
            <h1 className="display-3 font-serif mt-4">Manager Portal</h1>
            <p className="lead">Secure administration for the Ojas Collection.</p>
          </div>
        </div>

        {/* --- DYNAMIC RIGHT SIDE (Adapts to Mobile/Laptop) --- */}
        <div className="col-lg-6 auth-form-side">
          
          {/* Mobile-Only Header */}
          <header className="mobile-auth-header d-lg-none">
            <div className="ojas-pill mb-3">OJAS</div>
            <h1 className="font-serif color-teal">Manager Portal</h1>
            <p className="text-muted small">Secure boutique administration</p>
          </header>

          <div className="auth-card shadow-sm-mobile">
            <form onSubmit={handleLogin} className="login-form">
              <h2 className="form-title font-serif">Sign In</h2>
              
              <div className="input-block mb-4">
                <label className="input-label">Email Address</label>
                <div className="input-wrapper">
                  <Mail size={18} className="input-icon" />
                  <input 
                    type="email" 
                    placeholder="manager@ojas.com" 
                    className="ojas-field" 
                    onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                    required 
                  />
                </div>
              </div>

              <div className="input-block mb-4">
                <div className="d-flex justify-content-between">
                  <label className="input-label">Password</label>
                  <span className="forgot-trigger">Forgot?</span>
                </div>
                <div className="input-wrapper">
                  <Lock size={18} className="input-icon" />
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    className="ojas-field" 
                    onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                    required 
                  />
                </div>
              </div>

              <button type="submit" className="ojas-primary-btn mt-2">
                <span>Access Dashboard</span>
                <LogIn size={18} />
              </button>
            </form>
          </div>

          <footer className="auth-footer mt-4">
            <button onClick={() => navigate('/')} className="back-to-shop">
              <ChevronLeft size={16} /> Back to Shop
            </button>
          </footer>
        </div>

      </div>
    </div>
  );
};

export default ManagerLogin;