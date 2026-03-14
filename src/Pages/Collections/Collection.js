import React from 'react';
import './CollectionPage.css';

const CollectionPage = () => {
  return (
    <div className="ojas-body-wrapper">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Radiate Elegance in Every Thread</h1>
          <p>Ojas Collection | Handcrafted Kurtis & Sarees for the Modern Woman.</p>
          <a href="#collections" className="btn-overlay">Explore the Collection</a>
        </div>
      </section>

      {/* Collections Section */}
      <section id="collections" className="collections">
        <h2 className="section-title">Our Collections</h2>
        <div className="grid">
          <div className="card">
            <div className="img-placeholder"><img src="/img/kurti_1.jpg" alt="Everyday Cottons" /></div>
            <h3>Everyday Cottons</h3>
            <p>Breezy, comfortable, and chic daily wear.</p>
          </div>
          <div className="card">
            <div className="img-placeholder"><img src="/img/kurti_2.png" alt="Festive & Party" /></div>
            <h3>Festive & Party</h3>
            <p>Silk, chanderi, and exquisite embroidery.</p>
          </div>
          <div className="card">
            <div className="img-placeholder"><img src="/img/kurti_3.png" alt="Office Elegance" /></div>
            <h3>Office Elegance</h3>
            <p>Smart, subtle, and professional cuts.</p>
          </div>
          <div className="card">
            <div className="img-placeholder"><span>[ Photo: Bridal Trousseau ]</span></div>
            <h3>The Bridal Trousseau</h3>
            <p>Premium, bespoke pieces for your big days.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-container">
        <h2 className="section-title">About Ojas Collection</h2>
        <p>At Ojas Collection, we believe that ethnic wear is more than just clothing; it is a celebration of art, culture, and feminine energy. Founded with a passion for quality fabrics and intricate craftsmanship, we curate pieces that make you feel radiant from the inside out. Whether you're dressing for a festive puja or a busy day at work, our kurtis are designed to fit perfectly and move beautifully.</p>
      </section>

      {/* Testimonials */}
      <section id="diaries" className="testimonial-container">
        <h2 className="section-title">Client Diaries</h2>
        <p><em>"Absolutely love the fitting and the breathable cotton fabric! Ojas Collection is my go-to for summer kurtis."</em></p>
        <p><strong>– Anjali S.</strong></p>
      </section>

      {/* Footer */}
      <footer id="contact">
        <h2>Ojas Collection</h2>
        <p>📍 Tantipara, Rasiladaha P, Malda, West Bengal 732142, India</p>
        <p>📞 +91 86370 02546</p>
        <p>🕒 Mon - Sat: 10:00 AM to 8:00 PM</p>
        <p className="copyright">© 2026 Ojas Collection. All Rights Reserved.</p>
      </footer>

      {/* Floating WhatsApp Button */}
      <a href="https://wa.me/918637002546" className="whatsapp-float" target="_blank" rel="noreferrer">
        Chat
      </a>
    </div>
  );
};

export default CollectionPage;