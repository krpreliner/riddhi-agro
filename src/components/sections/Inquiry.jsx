import React, { useState } from 'react';
import { Send, MessageCircle } from 'lucide-react';
import './Inquiry.css';

const Inquiry = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    productType: 'All Products',
    quantity: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Format message for WhatsApp
    const text = `Hello Riddhi Agro,%0A%0A*New Inquiry from Website*%0A%0A*Name:* ${formData.name}%0A*Company:* ${formData.company}%0A*Product Interest:* ${formData.productType}%0A*Quantity:* ${formData.quantity}%0A*Message:* ${formData.message}`;
    window.open(`https://wa.me/919511522305?text=${text}`, '_blank');
  };

  return (
    <section className="inquiry section-padding" id="contact">
      <div className="container">
        <div className="inquiry-grid">
          <div className="inquiry-info">
            <span className="section-subtitle">Partner With Us</span>
            <h2 className="section-title">Wholesale & <span className="text-primary">Distribution</span></h2>
            <p className="inquiry-desc">
              Join hands with one of Rajasthan's fastest-growing premium papad manufacturers. We offer attractive margins, consistent quality, and reliable supply chains for our B2B partners.
            </p>
            
            <div className="contact-methods">
              <div className="contact-card card">
                <div className="contact-icon-wrapper">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h4>WhatsApp Us</h4>
                  <a href="https://wa.me/919511522305" target="_blank" rel="noreferrer" className="text-primary">+91 9511522305</a>
                </div>
              </div>
            </div>
          </div>

          <div className="inquiry-form-container card">
            <h3 className="form-title">Send a Business Inquiry</h3>
            <form onSubmit={handleSubmit} className="inquiry-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe" />
                </div>
                <div className="form-group">
                  <label htmlFor="company">Company/Store Name</label>
                  <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} required placeholder="ABC Traders" />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required placeholder="+91 90000 00000" />
                </div>
                <div className="form-group">
                  <label htmlFor="productType">Product of Interest</label>
                  <select id="productType" name="productType" value={formData.productType} onChange={handleChange}>
                    <option value="All Products">All Products Catalog</option>
                    <option value="Urad Papad">Urad Papad</option>
                    <option value="Moong Papad">Moong Papad</option>
                    <option value="Chana Papad">Chana Papad</option>
                    <option value="Masala Papad">Masala Papad</option>
                    <option value="Private Label">Private Label Services</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="quantity">Expected Quantity (Monthly)</label>
                <input type="text" id="quantity" name="quantity" value={formData.quantity} onChange={handleChange} placeholder="e.g., 500 kg" />
              </div>

              <div className="form-group">
                <label htmlFor="message">Additional Message</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows="4" placeholder="Any specific requirements..."></textarea>
              </div>

              <button type="submit" className="btn btn-primary submit-btn">
                <Send size={18} /> Send via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Inquiry;
