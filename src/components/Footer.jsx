import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, MapPin, Mail, Phone } from 'lucide-react';

function Footer() {
  return (
    <footer style={{ backgroundColor: '#05060a', padding: '4rem 0 2rem 0', borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: 'auto' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>
        
        {/* Column 1: About */}
        <div>
          <h3 className="text-primary" style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', letterSpacing: '1px', marginBottom: '1rem' }}>THE DEFENDERS</h3>
          <p className="text-muted" style={{ fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: '1.8' }}>
            Providing top-tier security services with 11+ years of trusted excellence. We protect what matters most to you, with uncompromising dedication.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#" style={{ color: 'var(--color-text-muted)' }}><Facebook size={22} /></a>
            <a href="#" style={{ color: 'var(--color-text-muted)' }}><Twitter size={22} /></a>
            <a href="#" style={{ color: 'var(--color-text-muted)' }}><Instagram size={22} /></a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="heading-md" style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>Quick Links</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li><Link to="/" className="text-muted" style={{ transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'var(--color-accent)'} onMouseLeave={(e) => e.target.style.color = 'var(--color-text-muted)'}>Home</Link></li>
            <li><Link to="/about" className="text-muted" style={{ transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'var(--color-accent)'} onMouseLeave={(e) => e.target.style.color = 'var(--color-text-muted)'}>About Us</Link></li>
            <li><Link to="/services" className="text-muted" style={{ transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'var(--color-accent)'} onMouseLeave={(e) => e.target.style.color = 'var(--color-text-muted)'}>Services</Link></li>
            <li><Link to="/contact" className="text-muted" style={{ transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'var(--color-accent)'} onMouseLeave={(e) => e.target.style.color = 'var(--color-text-muted)'}>Contact</Link></li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div>
          <h4 className="heading-md" style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>Contact Us</h4>
          <ul className="text-muted" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <MapPin size={22} color="var(--color-accent)" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>123 Security Lane, Defense City, DC 45678</span>
            </li>
            <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Phone size={20} color="var(--color-accent)" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: '0.95rem' }}>+91 98765 43210</span>
            </li>
            <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Mail size={20} color="var(--color-accent)" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: '0.95rem' }}>info@thedefenders.co.in</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="container" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '4rem', paddingTop: '2rem', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
        <p>&copy; {new Date().getFullYear()} The Defenders. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
