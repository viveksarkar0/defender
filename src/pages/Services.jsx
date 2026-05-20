import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import Hero from '../components/Hero';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.2, ease: [0.2, 0.8, 0.2, 1] } }
};
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.3 } }
};

function Services() {
  return (
    <div className="page-container">
      <Hero 
        title="Security Solutions"
        subtitle="Home / Services"
        description="Comprehensive, uncompromising security services tailored to your specific needs. From manned guarding to advanced electronic surveillance."
      />

      {/* 2. The Zig-Zag Services Layout */}
      <section className="section-padding">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '8rem' }}>
          
          {/* Service 1 */}
          <div style={{ display: 'flex', gap: '5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <motion.div 
              style={{ flex: '1 1 500px', position: 'relative' }}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
               <div style={{ position: 'absolute', bottom: '-20px', right: '-20px', width: '100%', height: '100%', border: '1px solid var(--color-accent)', borderRadius: '8px', zIndex: 0 }}></div>
               <img src="/hero-bg.png" alt="Manned Guarding" style={{ width: '100%', borderRadius: '8px', position: 'relative', zIndex: 1, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }} />
            </motion.div>
            <motion.div 
              style={{ flex: '1 1 500px' }}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <h2 className="heading-lg text-primary" style={{ marginBottom: '1.5rem' }}>Manned Guarding</h2>
              <p className="text-muted" style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
                Our physical security presence is unmatched. We provide highly trained, vetted, and uniformed security officers to protect your premises, assets, and personnel 24/7.
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}><CheckCircle2 color="var(--color-accent)" /> <span className="text-muted">Access Control & Visitor Management</span></li>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}><CheckCircle2 color="var(--color-accent)" /> <span className="text-muted">Perimeter Patrols & Asset Protection</span></li>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}><CheckCircle2 color="var(--color-accent)" /> <span className="text-muted">Emergency Response Readiness</span></li>
              </ul>
            </motion.div>
          </div>

          {/* Service 2 */}
          <div style={{ display: 'flex', gap: '5rem', alignItems: 'center', flexWrap: 'wrap-reverse' }}>
            <motion.div 
              style={{ flex: '1 1 500px' }}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <h2 className="heading-lg text-primary" style={{ marginBottom: '1.5rem' }}>Electronic Security</h2>
              <p className="text-muted" style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
                In the digital age, human presence isn't enough. We design, install, and monitor state-of-the-art electronic security systems that act as an unblinking eye over your property.
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}><CheckCircle2 color="var(--color-accent)" /> <span className="text-muted">AI-Powered CCTV Surveillance</span></li>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}><CheckCircle2 color="var(--color-accent)" /> <span className="text-muted">Biometric Access Control</span></li>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}><CheckCircle2 color="var(--color-accent)" /> <span className="text-muted">24/7 Remote Command Center Monitoring</span></li>
              </ul>
            </motion.div>
            <motion.div 
              style={{ flex: '1 1 500px', position: 'relative' }}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
               <div style={{ position: 'absolute', bottom: '-20px', left: '-20px', width: '100%', height: '100%', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', zIndex: 0 }}></div>
               <img src="/guard.png" alt="Electronic Security" style={{ width: '100%', borderRadius: '8px', position: 'relative', zIndex: 1, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }} />
            </motion.div>
          </div>

        </div>
      </section>

      {/* 3. Our Approach Banner */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-secondary)', position: 'relative', overflow: 'hidden', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ position: 'absolute', top: '-50%', left: '-10%', width: '1000px', height: '1000px', background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 60%)', zIndex: 0 }}></div>
        
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-lg" style={{ color: '#fff', marginBottom: '1rem' }}>Our Security Approach</h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto 4rem auto' }}>
              We don't do guesswork. Every client receives a customized security protocol based on our proven 3-step methodology.
            </p>
          </motion.div>
          
          <motion.div 
            style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '3rem' }}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            
            <motion.div variants={fadeUp} className="glass-panel" style={{ flex: '1 1 250px', padding: '3rem 2rem', background: 'rgba(0,0,0,0.2)' }}>
              <h1 className="heading-xl text-accent" style={{ opacity: 0.5, margin: 0 }}>01</h1>
              <h3 className="heading-md" style={{ color: '#fff', margin: '1rem 0' }}>Assess</h3>
              <p style={{ color: 'rgba(255,255,255,0.7)' }}>We conduct a thorough vulnerability assessment of your property or event.</p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="glass-panel" style={{ flex: '1 1 250px', padding: '3rem 2rem', background: 'rgba(0,0,0,0.2)' }}>
              <h1 className="heading-xl text-accent" style={{ opacity: 0.5, margin: 0 }}>02</h1>
              <h3 className="heading-md" style={{ color: '#fff', margin: '1rem 0' }}>Deploy</h3>
              <p style={{ color: 'rgba(255,255,255,0.7)' }}>We install necessary tech and deploy specialized guards tailored to your needs.</p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="glass-panel" style={{ flex: '1 1 250px', padding: '3rem 2rem', background: 'rgba(0,0,0,0.2)' }}>
              <h1 className="heading-xl text-accent" style={{ opacity: 0.5, margin: 0 }}>03</h1>
              <h3 className="heading-md" style={{ color: '#fff', margin: '1rem 0' }}>Monitor</h3>
              <p style={{ color: 'rgba(255,255,255,0.7)' }}>Continuous 24/7 oversight from our command center to ensure absolute safety.</p>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding container text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
        >
          <img src="/logo.png" alt="Satya Brothers Security Logo" style={{ height: '80px', width: 'auto', marginBottom: '2rem', filter: 'drop-shadow(0 10px 20px rgba(197,160,89,0.25))' }} />
          <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>Need a Custom Security Solution?</h2>
          <p className="text-muted" style={{ fontSize: '1.2rem', marginBottom: '2.5rem' }}>Contact Satya Brothers today for a free threat assessment.</p>
          <Link to="/contact" className="btn btn-primary">Contact Our Experts</Link>
        </motion.div>
      </section>

    </div>
  );
}

export default Services;
