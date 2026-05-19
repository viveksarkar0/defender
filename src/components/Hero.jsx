import React from 'react';
import { Link } from 'react-router-dom';
import Hero3DBackground from './Hero3DBackground';
import { motion } from 'framer-motion';

function Hero({ 
  title = "Defending Your World With Absolute Power",
  subtitle = "#1 PREMIUM SECURITY AGENCY",
  description = "We provide elite, uncompromising security services for individuals and businesses across the nation. Over 11+ years of protecting what matters most.",
  primaryText,
  primaryLink,
  secondaryText,
  onSecondaryClick
}) {
  // Title text split for staggered animation
  const titleParts = title.split('Absolute Power');

  return (
    <section style={{ 
      position: 'relative', 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      padding: '8rem 0',
      backgroundColor: 'var(--color-bg-main)', // Fallback
      overflow: 'hidden'
    }}>
      {/* 3D WebGL Background Canvas */}
      <Hero3DBackground />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: '800px' }}>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="subtitle">{subtitle}</div>
          </motion.div>
          
          <motion.h1 
            className="heading-xl" 
            style={{ marginBottom: '1.5rem', color: '#fff' }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {titleParts[0]}
            {titleParts.length > 1 && <span className="text-primary" style={{ color: 'var(--color-primary)' }}>Absolute Power</span>}
            {titleParts.length > 1 && titleParts[1]}
          </motion.h1>

          <motion.p 
            className="text-muted" 
            style={{ fontSize: '1.2rem', marginBottom: '3rem', maxWidth: '600px', lineHeight: '1.8' }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {description}
          </motion.p>

          <motion.div 
            style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {primaryText && primaryLink && (
              <Link to={primaryLink} className="btn btn-primary">{primaryText}</Link>
            )}
            {secondaryText && onSecondaryClick && (
              <button onClick={onSecondaryClick} className="btn btn-accent">{secondaryText}</button>
            )}
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

export default Hero;
