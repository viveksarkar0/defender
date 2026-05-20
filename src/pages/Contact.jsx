import React from 'react';
import SectionHeading from '../components/SectionHeading';
import Hero from '../components/Hero';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.2, ease: [0.2, 0.8, 0.2, 1] } }
};
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.3 } }
};

function Contact() {
  return (
    <div className="page-container">
      <Hero 
        title="Contact HQ"
        subtitle="Home / Contact"
        description="Our command center is standing by 24/7. Reach out for immediate emergency security or to plan a long-term corporate protection strategy."
      />

      {/* 2. Main Contact Form & Info */}
      <section className="section-padding container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '5rem' }}>
          
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <SectionHeading subtitle="Get In Touch" title="We Are Ready To Deploy" />
            <p className="text-muted" style={{ marginBottom: '3rem', fontSize: '1.1rem' }}>
              Whether you need immediate emergency security or want to plan a long-term corporate protection strategy, our command center is standing by 24/7.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="glass-panel" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', padding: '2rem' }}>
                <div className="flex-center" style={{ backgroundColor: 'rgba(255,255,255,0.05)', width: '60px', height: '60px', borderRadius: '50%', color: 'var(--color-primary)' }}>
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="heading-md" style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>Headquarters</h4>
                  <p className="text-muted">Satya Complex, Sareni, Lalganj Road, Raebareli, UP - 229215</p>
                </div>
              </div>

              <div className="glass-panel" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', padding: '2rem' }}>
                <div className="flex-center" style={{ backgroundColor: 'rgba(197, 160, 89, 0.1)', width: '60px', height: '60px', borderRadius: '50%', color: 'var(--color-accent)' }}>
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="heading-md" style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>24/7 Dispatch</h4>
                  <p className="text-muted">+91 98765 43210 <br/> (Emergency: Press 1)</p>
                </div>
              </div>

              <div className="glass-panel" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', padding: '2rem' }}>
                <div className="flex-center" style={{ backgroundColor: 'rgba(255,255,255,0.05)', width: '60px', height: '60px', borderRadius: '50%', color: 'var(--color-primary)' }}>
                  <Mail size={28} />
                </div>
                <div>
                  <h4 className="heading-md" style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>Encrypted Email</h4>
                  <p className="text-muted">operations@satyabrothers.co.in</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <div className="glass-panel" style={{ padding: '3rem' }}>
              <h3 className="heading-lg text-primary" style={{ marginBottom: '2rem' }}>Send Secure Message</h3>
              <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => { e.preventDefault(); alert("Message Sent Successfully!"); }}>
                
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>First Name</label>
                    <input type="text" placeholder="John" required style={{ width: '100%', padding: '1rem', backgroundColor: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: '#fff', outline: 'none', fontFamily: 'var(--font-body)' }} onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'} onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>Last Name</label>
                    <input type="text" placeholder="Doe" required style={{ width: '100%', padding: '1rem', backgroundColor: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: '#fff', outline: 'none', fontFamily: 'var(--font-body)' }} onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'} onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>Email Address</label>
                  <input type="email" placeholder="john@example.com" required style={{ width: '100%', padding: '1rem', backgroundColor: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: '#fff', outline: 'none', fontFamily: 'var(--font-body)' }} onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'} onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>Requirement Details</label>
                  <textarea placeholder="Describe your security needs..." rows="4" required style={{ width: '100%', padding: '1rem', backgroundColor: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: '#fff', resize: 'vertical', outline: 'none', fontFamily: 'var(--font-body)' }} onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'} onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
                  Transmit Request
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. FAQ Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <SectionHeading centered={true} subtitle="Intel" title="Frequently Asked Questions" />
          
          <motion.div 
            style={{ maxWidth: '800px', margin: '3rem auto 0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            
            <motion.div variants={fadeUp} className="glass-panel" style={{ padding: '2.5rem' }}>
              <h3 className="heading-md text-primary" style={{ marginBottom: '1rem' }}>How quickly can you deploy guards to my location?</h3>
              <p className="text-muted">In emergency situations, our rapid response teams can be deployed within 2-4 hours depending on your exact location. Standard contracts require a 24-hour setup period.</p>
            </motion.div>

            <motion.div variants={fadeUp} className="glass-panel" style={{ padding: '2.5rem' }}>
              <h3 className="heading-md text-primary" style={{ marginBottom: '1rem' }}>Are your guards armed or unarmed?</h3>
              <p className="text-muted">We provide both. The deployment of armed vs. unarmed personnel depends entirely on the threat assessment of your property and local legal regulations.</p>
            </motion.div>

            <motion.div variants={fadeUp} className="glass-panel" style={{ padding: '2.5rem' }}>
              <h3 className="heading-md text-primary" style={{ marginBottom: '1rem' }}>Do you provide security for residential neighborhoods?</h3>
              <p className="text-muted">Yes, we partner with numerous Homeowners Associations (HOAs) to provide dedicated gated security, mobile patrols, and 24/7 CCTV monitoring.</p>
            </motion.div>

          </motion.div>
        </div>
      </section>

    </div>
  );
}

export default Contact;
