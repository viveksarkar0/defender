import React from 'react';
import { motion } from 'framer-motion';

function SectionHeading({ title, subtitle, centered = false }) {
  const alignClass = centered ? 'text-center' : '';
  const alignStyle = centered ? { justifyContent: 'center' } : {};

  return (
    <div className={alignClass} style={{ marginBottom: '3rem' }}>
      {subtitle && (
        <motion.div 
          style={{ ...alignStyle, display: 'flex' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="subtitle">{subtitle}</p>
        </motion.div>
      )}
      <motion.h2 
        className="heading-lg"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: 0.4 }}
        style={{
          width: '60px',
          height: '4px',
          background: 'var(--color-accent)',
          marginTop: '1rem',
          borderRadius: '2px',
          transformOrigin: centered ? 'center' : 'left'
        }}
      />
    </div>
  );
}

export default SectionHeading;
