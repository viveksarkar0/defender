import React from 'react';
import SectionHeading from '../components/SectionHeading';
import Hero from '../components/Hero';
import { motion } from 'framer-motion';
import { Shield, Target, Eye } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.2, ease: [0.2, 0.8, 0.2, 1] } }
};
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.3 } }
};

function About() {
  return (
    <div className="page-container">
      <Hero 
        title="About Satya Brothers"
        subtitle="Home / About Us"
        description="Satya Brothers Security was founded with a single mission: to provide unparalleled security services that give our clients total peace of mind. We believe that safety is not a luxury, but a fundamental right."
      />

      {/* 2. Our Story / Introduction */}
      <section className="section-padding container">
        <div style={{ display: 'flex', gap: '5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <motion.div 
            style={{ flex: '1 1 400px' }}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <SectionHeading subtitle="Who We Are" title="11+ Years of Uncompromising Security" />
            <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>
              Satya Brothers Security (Satya Brothers Sareni Pvt. Ltd.) was founded with a single mission: to provide unparalleled security services that give our clients total peace of mind. We believe that safety is not a luxury, but a fundamental right.
            </p>
            <p className="text-muted" style={{ marginBottom: '2rem' }}>
              Over the past decade, we have grown from a small dedicated regional security provider in UP into a premier nationwide leader in manned guarding and electronic security. Our team consists of highly vetted professionals, seasoned field officers, and electronic surveillance specialists who bring absolute vigilance and commitment to every assignment.
            </p>
            <div style={{ display: 'flex', gap: '3rem' }}>
              <div>
                <h3 className="heading-xl text-primary" style={{ margin: 0 }}>500+</h3>
                <p className="text-muted" style={{ fontWeight: '500', textTransform: 'uppercase', letterSpacing: '1px' }}>Elite Guards</p>
              </div>
              <div>
                <h3 className="heading-xl text-accent" style={{ margin: 0 }}>10k+</h3>
                <p className="text-muted" style={{ fontWeight: '500', textTransform: 'uppercase', letterSpacing: '1px' }}>Secured Events</p>
              </div>
            </div>
          </motion.div>
          <motion.div 
            style={{ flex: '1 1 400px', position: 'relative' }}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <div style={{ position: 'absolute', top: '-20px', left: '-20px', width: '100%', height: '100%', border: '1px solid var(--color-accent)', borderRadius: '8px', zIndex: 0 }}></div>
            <img 
              src="/guard.png" 
              alt="Security Team" 
              style={{ width: '100%', borderRadius: '8px', position: 'relative', zIndex: 1, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }} 
            />
            {/* Logo Watermark Badge Overlay */}
            <div className="glass-panel" style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              padding: '0.8rem',
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(7, 7, 9, 0.8)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '4px',
              zIndex: 2
            }}>
              <img src="/logo.png" alt="Satya Brothers Security Logo" style={{ height: '50px', width: 'auto' }} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Core Values */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-secondary)', position: 'relative' }}>
        <div className="container">
          <SectionHeading centered={true} subtitle="Our DNA" title="Core Values" />
          
          <motion.div 
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '4rem' }}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <motion.div variants={fadeUp} className="feature-card glass-panel text-center">
              <Shield size={48} color="var(--color-primary)" style={{ margin: '0 auto 1.5rem auto' }} />
              <h3 className="heading-md">Integrity</h3>
              <p className="text-muted">We operate with absolute transparency and honesty. Trust is the foundation of our entire security operation.</p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="feature-card glass-panel text-center" style={{ borderTop: '2px solid var(--color-accent)' }}>
              <Target size={48} color="var(--color-accent)" style={{ margin: '0 auto 1.5rem auto' }} />
              <h3 className="heading-md">Excellence</h3>
              <p className="text-muted">We demand perfection in our training, our protocols, and our execution. Good enough is never good enough.</p>
            </motion.div>

            <motion.div variants={fadeUp} className="feature-card glass-panel text-center">
              <Eye size={48} color="var(--color-primary)" style={{ margin: '0 auto 1.5rem auto' }} />
              <h3 className="heading-md">Vigilance</h3>
              <p className="text-muted">Our eyes are always open. We anticipate threats before they manifest through proactive intelligence and observation.</p>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* 4. Leadership Team */}
      <section className="section-padding container">
        <SectionHeading centered={true} subtitle="Command Center" title="Meet Our Leadership" />
        
        <motion.div 
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginTop: '4rem' }}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          
          <motion.div variants={fadeUp} className="text-center">
            <div style={{ width: '220px', height: '220px', margin: '0 auto 1.5rem auto', borderRadius: '50%', overflow: 'hidden', border: '1px solid var(--color-accent)' }}>
              <img src="/guard.png" alt="CEO" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <h3 className="heading-md" style={{ marginBottom: '0.2rem' }}>Satya Prakash Singh</h3>
            <p className="text-accent">Founder & Managing Director</p>
          </motion.div>

          <motion.div variants={fadeUp} className="text-center">
            <div style={{ width: '220px', height: '220px', margin: '0 auto 1.5rem auto', borderRadius: '50%', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.2)' }}>
              <img src="/guard.png" alt="COO" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <h3 className="heading-md" style={{ marginBottom: '0.2rem' }}>Aditya Singh</h3>
            <p className="text-accent">Director of Command Operations</p>
          </motion.div>

          <motion.div variants={fadeUp} className="text-center">
            <div style={{ width: '220px', height: '220px', margin: '0 auto 1.5rem auto', borderRadius: '50%', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.2)' }}>
              <img src="/guard.png" alt="CTO" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <h3 className="heading-md" style={{ marginBottom: '0.2rem' }}>Vikramaditya Singh</h3>
            <p className="text-accent">Director of Electronic Intelligence</p>
          </motion.div>

        </motion.div>
      </section>

    </div>
  );
}

export default About;
