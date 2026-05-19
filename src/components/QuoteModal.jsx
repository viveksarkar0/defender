import React, { useEffect } from 'react';
import { X } from 'lucide-react';

function QuoteModal({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      backgroundColor: 'rgba(0,0,0,0.8)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 9999,
      animation: 'modalFadeIn 0.3s ease forwards'
    }}>
      <div className="glass-panel" style={{
        position: 'relative', width: '90%', maxWidth: '500px',
        padding: '3rem 2rem',
        animation: 'modalScaleIn 0.4s cubic-bezier(0.25, 1, 0.5, 1) forwards'
      }}>
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute', top: '20px', right: '20px',
            background: 'rgba(255,255,255,0.05)', border: 'none',
            color: '#fff', width: '40px', height: '40px', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', transition: 'var(--transition-fast)'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
        >
          <X size={20} />
        </button>

        <div className="text-center" style={{ marginBottom: '2rem' }}>
          <h2 className="heading-md text-primary" style={{ marginBottom: '0.5rem' }}>Get a Free Quote</h2>
          <p className="text-muted">Fill out the form below and our security experts will contact you shortly.</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); alert('Quote requested!'); onClose(); }} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <input type="text" placeholder="Your Name" required style={{
            width: '100%', padding: '1rem', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', 
            borderRadius: '8px', color: '#fff', fontSize: '1rem', outline: 'none', fontFamily: 'var(--font-body)'
          }} 
          onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
          onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
          />
          <input type="text" placeholder="Phone Number" required style={{
            width: '100%', padding: '1rem', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', 
            borderRadius: '8px', color: '#fff', fontSize: '1rem', outline: 'none', fontFamily: 'var(--font-body)'
          }} 
          onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
          onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
          />
          <textarea placeholder="Tell us about your security needs..." rows="3" style={{
            width: '100%', padding: '1rem', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', 
            borderRadius: '8px', color: '#fff', fontSize: '1rem', outline: 'none', resize: 'none', fontFamily: 'var(--font-body)'
          }}
          onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
          onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
          ></textarea>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem', borderRadius: '8px' }}>
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
}

export default QuoteModal;
