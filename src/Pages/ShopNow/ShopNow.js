import React from 'react';
import './ShopNow.css';

const PRODUCTS = [
  {
    id: 1,
    name: "Classic Silk Saree",
    price: "₹12,499",
    img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    name: "Embroidered Kurti",
    price: "₹3,299",
    img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    name: "Zari Work Banarasi",
    price: "₹18,900",
    img: "https://images.unsplash.com/photo-1543087903-1ac2ec7aa8c5?auto=format&fit=crop&q=80&w=800"
  }
];

const ShopNow = () => {
  return (
    <div className="shop-page container-fluid p-0">
      <div className="shop-layout row g-0">
        
        {/* --- SIDEBAR --- */}
        <aside className="col-lg-3 col-md-4 p-4 p-lg-5 sidebar-section">
          <div className="sticky-top" style={{ top: '100px', zIndex: '1' }}>
            <h3 className="filter-heading">Categories</h3>
            <div className="filter-category mb-5">
              <label className="filter-label d-flex align-items-center mb-3">
                <input type="checkbox" className="ojas-check" /> <span>Sarees</span>
              </label>
              <label className="filter-label d-flex align-items-center mb-3">
                <input type="checkbox" className="ojas-check" /> <span>Kurtis</span>
              </label>
              <label className="filter-label d-flex align-items-center mb-3">
                <input type="checkbox" className="ojas-check" /> <span>Handcrafted</span>
              </label>
            </div>
            
            <h3 className="filter-heading">Sort By</h3>
            <div className="filter-category">
              <label className="filter-label d-flex align-items-center mb-3">
                <input type="radio" name="sort" className="ojas-radio" /> <span>Price: Low to High</span>
              </label>
              <label className="filter-label d-flex align-items-center mb-3">
                <input type="radio" name="sort" className="ojas-radio" /> <span>Newest First</span>
              </label>
            </div>
          </div>
        </aside>

        {/* --- MAIN CONTENT --- */}
        <main className="col-lg-9 col-md-8 p-4 p-lg-5">
          <h1 className="main-page-title text-center mb-5">Radiate Elegance in Every Thread</h1>
          
          <div className="row g-4 ojas-product-grid">
            {PRODUCTS.map(product => (
              <div key={product.id} className="col-xl-4 col-sm-6">
                <div className="ojas-card">
                  <div className="img-frame">
                    <img src={product.img} alt={product.name} />
                  </div>
                  <h2 className="card-title">{product.name}</h2>
                  <p className="card-price">{product.price}</p>
                  <button className="add-btn">View Details</button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ShopNow;