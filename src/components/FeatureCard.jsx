import React from 'react';

function FeatureCard({ title, description, icon: Icon, className = '' }) {
  return (
    <div className={`feature-card glass-panel ${className}`}>
      {Icon && (
        <div className="icon-wrapper">
          <Icon size={32} />
        </div>
      )}
      <h3 className="heading-md" style={{ marginBottom: '1rem' }}>{title}</h3>
      <p className="text-muted" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
        {description}
      </p>
    </div>
  );
}

export default FeatureCard;
