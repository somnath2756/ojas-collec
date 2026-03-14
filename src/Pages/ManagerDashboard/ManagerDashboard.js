import React, { useState } from 'react';
import { QrCode, TrendingUp, History, BarChart3, Bell, LogOut, Menu, Download } from 'lucide-react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import './ManagerDashboard.css';

const ManagerDashboard = () => {
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [activeWorkSection, setActiveWorkSection] = useState('scan'); // Default view

  // Theoretical Data
  const recentInvoices = [
    { id: '#INV-2041', date: '12 Mar 2026', total: '₹ 15,500', status: 'Paid' },
    { id: '#INV-2040', date: '11 Mar 2026', total: '₹ 3,299', status: 'Paid' },
    { id: '#INV-2039', date: '11 Mar 2026', total: '₹ 15,500', status: 'Paid' },
  ];

  const workSections = [
    { id: 'scan', name: 'Scan QR', icon: <QrCode size={18} /> },
    { id: 'sales', name: 'Daily Sales', icon: <TrendingUp size={18} /> },
    { id: 'invoices', name: 'Invoice Hist', icon: <History size={18} /> },
    { id: 'analytics', name: 'Analytics', icon: <BarChart3 size={18} /> },
    { id: 'tasks', name: 'My Tasks', icon: <Bell size={18} /> },
  ];

  const SidebarContent = () => (
    <div className="mgr-sidebar-inner">
      <div className="mgr-logo-area mb-5">
        <div className="logo-box-mgr">OJAS</div>
        <span className="logo-text-mgr font-serif">Manager Portal</span>
      </div>
      <nav>
        {workSections.map(s => (
          <div key={s.id} 
               className={`mgr-nav-item ${activeWorkSection === s.id ? 'active' : ''}`}
               onClick={() => setActiveWorkSection(s.id)}>
            {s.icon} <span>{s.name}</span>
          </div>
        ))}
      </nav>
      <div className="mgr-sidebar-footer logout">
        <LogOut size={18} /> Logout
      </div>
    </div>
  );

  return (
    <div className="mgr-dashboard container-fluid p-0">
      <div className="dashboard-container">
        
        {/* --- 1. LAPTOP SIDEBAR (STICKY) --- */}
        <aside className="mgr-sidebar-desktop d-none d-lg-block col-lg-3 p-0">
          <SidebarContent />
        </aside>

        {/* --- 2. MOBILE OFFCANVAS SIDEBAR (Drawer) --- */}
        <Offcanvas show={showMobileNav} onHide={() => setShowMobileNav(false)} className="ojas-offcanvas">
          <Offcanvas.Header closeButton closeVariant="white" />
          <Offcanvas.Body className="p-0">
            <SidebarContent />
          </Offcanvas.Body>
        </Offcanvas>

        {/* --- 3. MAIN DASHBOARD CONTENT (Responsive Grid) --- */}
        <main className="mgr-main-content col-lg-9 offset-lg-3 p-4 p-lg-5">
          <header className="mgr-dash-header d-flex justify-content-between align-items-center mb-4">
            {/* Standard Hamburger Menu Button */}
            <button className="mobile-toggle d-lg-none" onClick={() => setShowMobileNav(true)}>
              <Menu size={24} color="#2D544E" />
            </button>
            <h1 className="mgr-main-title font-serif">Manager Dashboard</h1>
          </header>

          <div className="row g-4">
            
            {/* PERFORMANCE COUNTERS (Total Revenue/Units) */}
            <div className="col-xl-6">
              <div className="ojas-mgr-card">
                <h3 className="card-heading-mgr mb-4">Daily Sales Summary</h3>
                <div className="row text-center sales-flex">
                  <div className="col-6 mb-3">
                    <span className="mgr-stat-label">Total Sold</span>
                    <p className="mgr-stat-val">48 units</p>
                  </div>
                  <div className="col-6 mb-3">
                    <span className="mgr-stat-label">Total Revenue</span>
                    <p className="mgr-stat-val text-teal">₹ 1,85,900</p>
                  </div>
                </div>
              </div>
            </div>

            {/* QR SCANNER (Prominent Finder View) */}
            <div className="col-xl-6">
              <div className="ojas-mgr-card scanner-card text-center">
                <h3 className="card-heading-mgr mb-4">QR CODE SCANNER</h3>
                
                {/* The QR Finder changes size automatically */}
                <div className="qr-finder-box mb-4">
                  {activeWorkSection === 'scan' ? (
                     <div className="viewfinder-active">Live Camera Stream</div>
                  ) : (
                     <div className="viewfinder-paused">Scanner Paused</div>
                  )}
                  <QrCode size={120} className="qr-icon-ghost" />
                </div>
                
                <button className="submit-btn-mgr w-100">
                  <QrCode size={18} /> {activeWorkSection === 'scan' ? 'PAUSE SCANNING' : 'ACTIVATE SCAN'}
                </button>
              </div>
            </div>

            {/* RECENT INVOICE FEED (Theoretical Listing) */}
            <div className="col-xl-12">
              <div className="ojas-mgr-card">
                <h3 className="card-heading-mgr mb-4">Recent Invoice History</h3>
                <div className="row g-3">
                  {recentInvoices.map(inv => (
                    <div className="col-lg-4" key={inv.id}>
                      <div className="ojas-inv-list-item d-flex justify-content-between align-items-center">
                        <div className="inv-meta">
                          <p className="id m-0">{inv.id}</p>
                          <span className="date">{inv.date}</span>
                        </div>
                        <div className="inv-finance text-right">
                          <p className="total m-0">{inv.total}</p>
                          <span className="status badge-paid">{inv.status}</span>
                        </div>
                        <Download size={16} className="text-teal pointer" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* --- 4. MOBILE FOOTER NAVIGATION (As per requirements) --- */}
      <footer className="mgr-footer-nav d-lg-none">
        {workSections.map(s => (
          <div key={s.id} 
               className={`mgr-footer-item ${activeWorkSection === s.id ? 'active' : ''}`}
               onClick={() => setActiveWorkSection(s.id)}>
             {s.icon} <span className="m-text">{s.name}</span>
          </div>
        ))}
      </footer>
    </div>
  );
};

export default ManagerDashboard;