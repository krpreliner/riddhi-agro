import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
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
            <h3 className="footer-title">Company</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><a href="/#about">About Us</a></li>
              <li><a href="/#quality">Our Quality</a></li>
              <li><Link to="/blog">Industry Blog</Link></li>
              <li><a href="/#contact">Contact</a></li>
            </ul>
          </div>

          {/* B2B Solutions */}
          <div className="footer-links">
            <h3 className="footer-title">B2B Solutions</h3>
            <ul>
              <li><Link to="/manufacturer">Papad Manufacturer</Link></li>
              <li><Link to="/wholesale">Wholesale Dealer</Link></li>
              <li><Link to="/distributor">Distributor Network</Link></li>
              <li><Link to="/bulk-orders">Bulk Orders</Link></li>
              <li><Link to="/export">Global Export</Link></li>
              <li><Link to="/retail">Retail Partners</Link></li>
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
          <p>&copy; {new Date().getFullYear()} Riddhi Agro Food Products. FSSAI License No. 12221032000921. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
