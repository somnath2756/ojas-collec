import React, { useState } from 'react';
import { Plus, LayoutDashboard, Package, QrCode, LogOut, Menu, X } from 'lucide-react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import './InventoryDashboard.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import AddProduct from './AddProduct';
import { useNavigate } from 'react-router-dom';

const InventoryDashboard = () => {
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const navigate = useNavigate();

    const GoToAddProduct = () => {
      navigate('/AddProduct');
    };


  // Sample Data - Matches your 5-row requirement for Laptop
  const [products] = useState([
    { id: "OJ-001", name: "Emerald Kanjivaram", stock: 12, price: "₹15,500", img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400" },
    { id: "OJ-002", name: "Handcrafted Kurti", stock: 8, price: "₹2,200", img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400" },
    { id: "OJ-003", name: "Banarasi Zari Saree", stock: 15, price: "₹18,900", img: "https://images.unsplash.com/photo-1543087903-1ac2ec7aa8c5?w=400" },
    { id: "OJ-004", name: "Zardozi Lehenga", stock: 5, price: "₹45,000", img: "https://images.unsplash.com/photo-1617142108313-2511584221c1?w=400" },
    { id: "OJ-005", name: "Chikankari Suit", stock: 22, price: "₹3,500", img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400" },
  ]);

  const SidebarContent = () => (
    <div className="sidebar-inner">
      <div className="sidebar-logo">
        <div className="logo-box-small">OJAS</div>
        <span className="brand-name-small">Admin Panel</span>
      </div>
      <nav className="sidebar-nav">
        <div className="nav-item active"><LayoutDashboard size={20}/> Dashboard</div>
        <div className="nav-item"><Package size={20}/> Inventory</div>
        <div className="nav-item"><QrCode size={20}/> QR Manager</div>
      </nav>
      <div className="sidebar-footer">
        <div className="nav-item logout"><LogOut size={20}/> Logout</div>
      </div>
    </div>
  );

  return (
    <div className="dashboard-container">
      {/* LAPTOP SIDEBAR (Fixed Overlay logic) */}
      <aside className="desktop-sidebar">
        <SidebarContent />
      </aside>

      {/* MOBILE SIDEBAR (Bootstrap Offcanvas Overlay) */}
      <Offcanvas 
        show={showMobileSidebar} 
        onHide={() => setShowMobileSidebar(false)} 
        className="ojas-offcanvas"
        placement="start"
      >
        <div className="offcanvas-header-custom">
           <X onClick={() => setShowMobileSidebar(false)} className="close-icon-white" />
        </div>
        <Offcanvas.Body className="p-0">
          <SidebarContent />
        </Offcanvas.Body>
      </Offcanvas>

      <main className="dashboard-main">
        {/* HEADER SECTION */}
        <header className="dash-header">
          <button className="mobile-menu-trigger" onClick={() => setShowMobileSidebar(true)}>
            <Menu size={28} color="#2D544E" />
          </button>
          <h2 className="section-title">Inventory Management</h2>
          <button className="add-product-btn" onClick={GoToAddProduct}>
            <Plus size={20} /> <span className="btn-text">Add New</span>
          </button>
        </header>

        {/* LAPTOP VIEW: Professional 5+ Row Table */}
        <section className="desktop-table-view">
          <table className="ojas-table">
            <thead>
              <tr>
                <th>Product ID</th>
                <th>Image</th>
                <th>Product Name</th>
                <th>Stock</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}>
                  <td><span className="id-badge">{p.id}</span></td>
                  <td><img src={p.img} alt="" className="table-img" /></td>
                  <td className="product-name-cell">{p.name}</td>
                  <td className={p.stock < 10 ? 'low-stock' : ''}>{p.stock} Units</td>
                  <td>{p.price}</td>
                  <td><QrCode size={18} className="qr-icon-action" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* MOBILE VIEW: Clean 2x2 Responsive Grid */}
        <section className="mobile-grid-view">
          {products.map(p => (
            <div key={p.id} className="mobile-card">
              <div className="mobile-img-container">
                <img src={p.img} alt={p.name} />
                <div className="qr-badge"><QrCode size={14} color="#BE3A2B" /></div>
              </div>
              <div className="mobile-card-details">
                <span className="mobile-id-tag">{p.id}</span>
                <h4 className="mobile-product-title">{p.name}</h4>
                <div className="mobile-price-row">
                  <span className="m-stock">{p.stock} In Stock</span>
                  <span className="m-price">{p.price}</span>
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
};

export default InventoryDashboard;