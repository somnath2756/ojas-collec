import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, CheckCircle } from 'lucide-react';
import './AddProduct.css';

const AddProduct = ({ onProductAdd }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Sarees',
    stock: '',
    image: '',
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = {
      ...formData,
      id: `OJ-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().getTime() // For Newest First logic
    };
    
    onProductAdd(newProduct);
    alert("Product added to Ojas Collection!");
    navigate('/inventory'); 
  };

  return (
    <div className="add-product-page">
      <div className="container py-5">
        <button className="back-link mb-4" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} /> Back to Dashboard
        </button>

        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="form-container-card">
              <h2 className="form-heading mb-4">Add New Masterpiece</h2>
              
              <form onSubmit={handleSubmit} className="row g-4">
                <div className="col-md-7">
                  <div className="ojas-input-group mb-3">
                    <label>Product Name</label>
                    <input type="text" required className="form-control ojas-field" 
                      onChange={(e) => setFormData({...formData, name: e.target.value})} />
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label>Category</label>
                      <select className="form-select ojas-field" 
                        onChange={(e) => setFormData({...formData, category: e.target.value})}>
                        <option>Sarees</option>
                        <option>Kurtis</option>
                        <option>Handcrafted</option>
                      </select>
                    </div>
                    <div className="col-md-6 mb-3">
                      <label>Price (₹)</label>
                      <input type="number" required className="form-control ojas-field" 
                        onChange={(e) => setFormData({...formData, price: `₹${e.target.value}`})} />
                    </div>
                  </div>

                  <div className="ojas-input-group mb-3">
                    <label>Stock Count</label>
                    <input type="number" required className="form-control ojas-field" 
                      onChange={(e) => setFormData({...formData, stock: e.target.value})} />
                  </div>

                  <div className="ojas-input-group mb-3">
                    <label>Description</label>
                    <textarea className="form-control ojas-field" rows="4"
                      onChange={(e) => setFormData({...formData, description: e.target.value})} />
                  </div>
                </div>

                <div className="col-md-5">
                  <div className="image-upload-area">
                    {formData.image ? (
                      <img src={formData.image} alt="Preview" className="img-fluid rounded shadow-sm" />
                    ) : (
                      <div className="upload-placeholder">
                        <Upload size={40} className="mb-2" />
                        <p>Enter Image URL below</p>
                      </div>
                    )}
                    <input type="text" placeholder="Paste image URL here" className="form-control ojas-field mt-3" 
                      onChange={(e) => setFormData({...formData, image: e.target.value})} />
                  </div>
                  
                  <button type="submit" className="add-submit-btn mt-4">
                    <CheckCircle size={20} className="me-2" /> Publish Product
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;