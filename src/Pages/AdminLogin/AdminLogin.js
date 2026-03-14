import React from 'react';
import './AdminLogin.css';

const AdminLogin = () => {
  return (
    <div className="login-screen">
      <div className="login-frame">
        <div className="login-header">
          <div className="logo-badge">OJAS</div>
          <h1>Admin Portal</h1>
        </div>
        <form>
          <div className="input-group">
            <label>Email Address</label>
            <input type="email" placeholder="admin@ojas.com" />
          </div>
          <div className="input-group">
            <label>Security Key</label>
            <input type="password" placeholder="••••••••" />
          </div>
          <button type="submit" className="login-submit">Enter Dashboard</button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;