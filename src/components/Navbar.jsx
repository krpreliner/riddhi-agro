import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/#about' },
    { name: 'Products', href: '/#products' },
    { name: 'Blog', href: '/blog' },
  ];

  const b2bLinks = [
    { name: 'Manufacturer', href: '/manufacturer' },
    { name: 'Wholesale', href: '/wholesale' },
    { name: 'Distributor', href: '/distributor' },
    { name: 'Bulk Orders', href: '/bulk-orders' },
    { name: 'Export', href: '/export' },
    { name: 'Retail', href: '/retail' },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled glass' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="logo">
          <span className="logo-text">Riddhi <span className="text-gold">Agro</span></span>
        </Link>

        {/* Desktop Nav */}
        <ul className="nav-links desktop-nav">
          {navLinks.map((link) => (
            <li key={link.name}>
              {link.href.startsWith('/#') ? (
                <a href={link.href} className="nav-link">{link.name}</a>
              ) : (
                <Link to={link.href} className="nav-link">{link.name}</Link>
              )}
            </li>
          ))}
          
          {/* B2B Dropdown */}
          <li className="nav-dropdown" 
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
              style={{ position: 'relative' }}>
            <span className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
              B2B Solutions <ChevronDown size={14} />
            </span>
            {dropdownOpen && (
              <div className="dropdown-menu glass" style={{ 
                position: 'absolute', top: '100%', left: 0, 
                background: 'var(--color-surface)', padding: '1rem', 
                borderRadius: 'var(--radius-md)', minWidth: '200px', 
                display: 'flex', flexDirection: 'column', gap: '0.75rem',
                border: '1px solid rgba(255,255,255,0.1)', zIndex: 1000 
              }}>
                {b2bLinks.map((link) => (
                  <Link key={link.name} to={link.href} className="nav-link" style={{ fontSize: '0.9rem' }}>
                    {link.name}
                  </Link>
                ))}
              </div>
            )}
          </li>
          
          <li>
            <a href="/#contact" className="nav-link">Contact</a>
          </li>
        </ul>

        {/* Desktop Action */}
        <div className="nav-actions desktop-nav">
          <a href="tel:+919511522305" className="btn btn-outline">
            <Phone size={16} />
            +91 9511522305
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''} glass`}>
        <ul className="mobile-nav-links" style={{ maxHeight: '80vh', overflowY: 'auto', padding: '2rem 0' }}>
          {navLinks.map((link) => (
            <li key={link.name}>
              {link.href.startsWith('/#') ? (
                <a href={link.href} className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>{link.name}</a>
              ) : (
                <Link to={link.href} className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>{link.name}</Link>
              )}
            </li>
          ))}
          
          <li style={{ textAlign: 'center', marginTop: '1rem', marginBottom: '0.5rem', color: 'var(--color-gold)', fontSize: '1.2rem', fontFamily: 'var(--font-heading)' }}>B2B Solutions</li>
          
          {b2bLinks.map((link) => (
            <li key={link.name}>
              <Link to={link.href} className="mobile-nav-link" style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)' }} onClick={() => setMobileMenuOpen(false)}>
                {link.name}
              </Link>
            </li>
          ))}

          <li>
            <a href="/#contact" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          </li>
          <li>
            <a href="tel:+919511522305" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              <Phone size={16} /> Call Now
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
