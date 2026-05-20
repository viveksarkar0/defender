import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Menu, X } from 'lucide-react';

function Header({ onOpenQuote }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header-container ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container flex-between">
        
        {/* LOGO */}
        <div className="logo" style={{ display: 'flex', alignItems: 'center' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <img 
              src="/logo.png" 
              alt="Satya Brothers Security Logo" 
              style={{ 
                height: '42px', 
                width: 'auto', 
                objectFit: 'contain',
                borderRadius: '4px',
                border: '1px solid rgba(197, 160, 89, 0.3)',
                padding: '1px',
                backgroundColor: 'rgba(7, 7, 9, 0.8)'
              }} 
            />
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
              <span style={{ 
                fontFamily: 'var(--font-heading)', 
                fontSize: '1.25rem', 
                fontWeight: '800', 
                color: '#fff', 
                letterSpacing: '0.5px' 
              }}>
                SATYA BROTHERS
              </span>
              <span style={{ 
                fontFamily: 'var(--font-heading)',
                fontSize: '0.65rem', 
                fontWeight: '600', 
                color: 'var(--color-accent)', 
                letterSpacing: '3.2px', 
                textTransform: 'uppercase' 
              }}>
                SECURITY
              </span>
            </div>
          </Link>
        </div>

        {/* NAVIGATION LINKS */}
        <nav className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>
          <Link to="/services" onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
          <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
        </nav>

        {/* QUICK CONTACT & MOBILE TOGGLE */}
        <div className="header-contact flex-center gap-1">
          <div className="flex-center gap-1" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Phone size={18} color="var(--color-accent)" />
            <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>+91 98765 43210</span>
          </div>
          <button onClick={onOpenQuote} className="btn btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}>
            Get a Quote
          </button>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-toggle" 
            style={{ display: 'none', background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>
    </header>
  );
}

export default Header;
