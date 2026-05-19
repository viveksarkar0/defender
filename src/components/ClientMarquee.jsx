import React from 'react';
import SectionHeading from './SectionHeading';

function ClientMarquee() {
  const logos = [
    "https://placehold.co/200x100/1e243b/1e50ff?text=Client+1",
    "https://placehold.co/200x100/1e243b/1e50ff?text=Client+2",
    "https://placehold.co/200x100/1e243b/1e50ff?text=Client+3",
    "https://placehold.co/200x100/1e243b/1e50ff?text=Client+4",
    "https://placehold.co/200x100/1e243b/1e50ff?text=Client+5",
    "https://placehold.co/200x100/1e243b/1e50ff?text=Client+6"
  ];

  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-secondary)', overflow: 'hidden' }}>
      <div className="container" style={{ marginBottom: '3rem' }}>
        <SectionHeading centered={true} subtitle="Trusted By" title="Our Premium Clients" />
      </div>

      <div style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        display: 'flex',
        alignItems: 'center'
      }}>
        {/* Gradient overlays to make the edges fade out nicely */}
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '150px', height: '100%', zIndex: 2,
          background: 'linear-gradient(to right, var(--color-bg-secondary) 0%, transparent 100%)'
        }}></div>
        <div style={{
          position: 'absolute', top: 0, right: 0, width: '150px', height: '100%', zIndex: 2,
          background: 'linear-gradient(to left, var(--color-bg-secondary) 0%, transparent 100%)'
        }}></div>

        {/* The Marquee track */}
        <div style={{
          display: 'inline-flex',
          gap: '4rem',
          padding: '0 2rem',
          animation: 'scrollMarquee 30s linear infinite'
        }}>
          {/* Render 3 sets of logos for seamless looping */}
          {[...logos, ...logos, ...logos].map((src, index) => (
            <img 
              key={index} 
              src={src} 
              alt={`Client ${index}`} 
              style={{ 
                height: '80px', 
                objectFit: 'contain',
                filter: 'grayscale(100%) brightness(0.8)',
                opacity: 0.6,
                transition: 'var(--transition-normal)'
              }} 
              onMouseEnter={(e) => {
                e.currentTarget.style.filter = 'grayscale(0%) brightness(1)';
                e.currentTarget.style.opacity = '1';
                e.currentTarget.style.transform = 'scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.filter = 'grayscale(100%) brightness(0.8)';
                e.currentTarget.style.opacity = '0.6';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ClientMarquee;
