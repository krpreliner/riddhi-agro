import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <h2 className="footer-logo">Riddhi <span className="text-gold">Agro</span></h2>
            <p className="footer-desc">
              Premium quality traditional Indian papads manufactured with authentic recipes and the finest ingredients since 2020.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">FB</a>
              <a href="#" aria-label="Instagram">IG</a>
              <a href="#" aria-label="Twitter">X</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h3 className="footer-title">Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#quality">Quality</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Products */}
          <div className="footer-links">
            <h3 className="footer-title">Our Products</h3>
            <ul>
              <li><a href="#products">Urad Papad</a></li>
              <li><a href="#products">Moong Papad</a></li>
              <li><a href="#products">Chana Papad</a></li>
              <li><a href="#products">Masala Papad</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-contact">
            <h3 className="footer-title">Contact Us</h3>
            <ul className="contact-info">
              <li>
                <MapPin size={20} className="contact-icon text-gold" />
                <span>36-37, Siddharth Nagar, Khasra No. 308/5, Village Jhalamand, Jodhpur, Rajasthan - 342005</span>
              </li>
              <li>
                <Phone size={20} className="contact-icon text-gold" />
                <a href="tel:+919511522305">+91 9511522305</a>
              </li>
              <li>
                <Mail size={20} className="contact-icon text-gold" />
                <a href="mailto:Riddhiagro.jod@gmail.com">Riddhiagro.jod@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Riddhi Agro Food Products. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
