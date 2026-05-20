import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import FeatureCard from '../components/FeatureCard';
import ClientMarquee from '../components/ClientMarquee';
import Hero from '../components/Hero';
import { motion } from 'framer-motion';
import { ShieldAlert, UserCheck, Eye, Lock, CheckCircle2, Star } from 'lucide-react';

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.2, ease: [0.2, 0.8, 0.2, 1] } }
};
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.3 } }
};

function Home({ onOpenQuote }) {
  return (
    <div>
      {/* 1. HERO SECTION */}
      <Hero 
        subtitle="#1 Premium Security Agency"
        primaryText="Explore Services"
        primaryLink="/services"
        secondaryText="Contact Us Today"
        onSecondaryClick={onOpenQuote}
      />

      {/* 2. STATS BAR */}
      <section style={{ backgroundColor: 'var(--color-bg-tertiary)', padding: '4rem 0', position: 'relative', zIndex: 10, marginTop: '-50px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <motion.div 
          className="container flex-center gap-2" 
          style={{ flexWrap: 'wrap', justifyContent: 'space-around' }}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.div variants={fadeUp} className="text-center">
            <h2 className="heading-lg" style={{ color: '#fff', margin: 0 }}>11+</h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '500' }}>Years Experience</p>
          </motion.div>
          <motion.div variants={fadeUp} className="text-center">
            <h2 className="heading-lg" style={{ color: '#fff', margin: 0 }}>500+</h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '500' }}>Trained Guards</p>
          </motion.div>
          <motion.div variants={fadeUp} className="text-center">
            <h2 className="heading-lg" style={{ color: '#fff', margin: 0 }}>24/7</h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '500' }}>Active Monitoring</p>
          </motion.div>
        </motion.div>
      </section>

      {/* 3. ABOUT US / WHY CHOOSE US */}
      <section className="section-padding" style={{ overflow: 'hidden' }}>
        <div className="container" style={{ display: 'flex', gap: '5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <motion.div 
            style={{ flex: '1 1 450px' }}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <SectionHeading subtitle="Who We Are" title="Unmatched Security Expertise" />
            <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>
              We don't just provide guards; we provide total peace of mind. Our team is composed of elite professionals trained to anticipate risks before they happen.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <CheckCircle2 color="var(--color-accent)" size={28} style={{ flexShrink: 0 }} />
                <div>
                  <h4 className="heading-md" style={{ marginBottom: '0.3rem' }}>Military-Grade Training</h4>
                  <p className="text-muted">Our personnel undergo rigorous physical and psychological training.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <CheckCircle2 color="var(--color-accent)" size={28} style={{ flexShrink: 0 }} />
                <div>
                  <h4 className="heading-md" style={{ marginBottom: '0.3rem' }}>Advanced Technology</h4>
                  <p className="text-muted">We integrate AI monitoring with on-the-ground human intelligence.</p>
                </div>
              </div>
            </div>
            <Link to="/about" className="btn btn-primary" style={{ marginTop: '2.5rem' }}>Learn More About Us</Link>
          </motion.div>

          <motion.div 
            style={{ flex: '1 1 450px', position: 'relative' }}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <div style={{
              width: '100%', height: '600px', backgroundColor: 'var(--color-bg-tertiary)', borderRadius: '8px',
              backgroundImage: 'url("/guard.png")', backgroundSize: 'cover', backgroundPosition: 'center',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
              border: '1px solid rgba(255,255,255,0.05)',
              position: 'relative'
            }}>
              {/* Floating Rebranded Badge Overlay */}
              <div className="glass-panel" style={{
                position: 'absolute',
                bottom: '30px',
                left: '30px',
                right: '30px',
                padding: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                background: 'rgba(7, 7, 9, 0.85)',
                border: '1px solid var(--color-accent)',
                boxShadow: '0 15px 30px rgba(0,0,0,0.5)',
                borderRadius: '4px'
              }}>
                <img src="/logo.png" alt="Satya Brothers Security Logo" style={{ height: '55px', width: 'auto', borderRadius: '4px' }} />
                <div>
                  <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: '800', color: '#fff', letterSpacing: '0.5px' }}>SATYA BROTHERS</h4>
                  <p className="text-accent" style={{ margin: 0, fontSize: '0.75rem', fontWeight: '600', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Government Vetted & Certified</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. SERVICES OVERVIEW */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <SectionHeading centered={true} subtitle="Our Solutions" title="Comprehensive Protection" />
          
          <motion.div 
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginTop: '4rem' }}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={fadeUp}><FeatureCard title="Manned Guarding" description="Professional, uniformed guards to protect your premises 24/7." icon={UserCheck} /></motion.div>
            <motion.div variants={fadeUp}><FeatureCard title="Event Security" description="Comprehensive crowd control and security management." icon={ShieldAlert} /></motion.div>
            <motion.div variants={fadeUp}><FeatureCard title="Electronic Security" description="State-of-the-art CCTV monitoring and alarm systems." icon={Eye} /></motion.div>
            <motion.div variants={fadeUp}><FeatureCard title="Corporate Security" description="Discreet and professional security for corporate environments." icon={Lock} /></motion.div>
          </motion.div>
        </div>
      </section>

      {/* 5. OUR CLIENTS MARQUEE */}
      <ClientMarquee />

      {/* 6. TESTIMONIALS */}
      <section className="section-padding">
        <div className="container">
          <SectionHeading centered={true} subtitle="Testimonials" title="What Our Clients Say" />
          
          <motion.div 
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem', marginTop: '4rem' }}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            
            <motion.div variants={fadeUp} className="glass-panel" style={{ padding: '3rem 2.5rem' }}>
              <div style={{ display: 'flex', gap: '5px', color: 'var(--color-accent)', marginBottom: '1.5rem' }}>
                <Star fill="currentColor" size={18} /><Star fill="currentColor" size={18} /><Star fill="currentColor" size={18} /><Star fill="currentColor" size={18} /><Star fill="currentColor" size={18} />
              </div>
              <p style={{ fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: '1.8' }}>
                "Satya Brothers Security handled the security for our annual summit flawlessly. Absolute professionals from start to finish."
              </p>
              <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '1rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'linear-gradient(135deg, #333, #000)', border: '1px solid var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>JS</div>
                <div><h4 className="heading-md" style={{ margin: 0, fontSize: '1.1rem' }}>John Smith</h4><p className="text-muted" style={{ margin: 0, fontSize: '0.9rem' }}>CEO, TechCorp</p></div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="glass-panel" style={{ padding: '3rem 2.5rem' }}>
              <div style={{ display: 'flex', gap: '5px', color: 'var(--color-accent)', marginBottom: '1.5rem' }}>
                <Star fill="currentColor" size={18} /><Star fill="currentColor" size={18} /><Star fill="currentColor" size={18} /><Star fill="currentColor" size={18} /><Star fill="currentColor" size={18} />
              </div>
              <p style={{ fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: '1.8' }}>
                "I feel completely safe knowing their guards are patrolling our residential complex at night. Highly recommended."
              </p>
              <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '1rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'linear-gradient(135deg, #333, #000)', border: '1px solid var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>AD</div>
                <div><h4 className="heading-md" style={{ margin: 0, fontSize: '1.1rem' }}>Amanda Davis</h4><p className="text-muted" style={{ margin: 0, fontSize: '0.9rem' }}>HOA President</p></div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

    </div>
  );
}

export default Home;
