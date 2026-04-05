import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const PricingSection = () => {
  return (
    <section className="section" id="pricing">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="hero-subtitle" style={{ fontSize: '0.875rem' }}>Pricing & Plans</span>
          <h2>Explore Our Packages</h2>
          <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto' }}>
            Transparent pricing for exceptional landscaping. Choose a plan that fits your property needs.
          </p>
        </div>

        <div className="grid grid-cols-2" style={{ maxWidth: '900px', margin: '0 auto' }}>
          {/* Summer Package */}
          <motion.div 
            className="glass-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ borderTop: '4px solid var(--color-primary)' }}
          >
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Basic Package</h3>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                <span style={{ fontSize: '2.5rem', fontWeight: 700 }}>$100</span>
                <span style={{ color: 'var(--color-text-muted)' }}>/ month</span>
              </div>
              <p style={{ color: 'var(--color-primary)', fontSize: '0.875rem', marginTop: '0.5rem' }}>May 1st — October 31st</p>
            </div>
            
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Check size={18} color="var(--color-primary)" />
                <span>12 Bi-weekly Cuts</span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Check size={18} color="var(--color-primary)" />
                <span>Professional Trimming</span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Check size={18} color="var(--color-primary)" />
                <span>Minor Weeding</span>
              </li>
            </ul>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontStyle: 'italic' }}>*Price depends on property size.</p>
            
            <a href="#contact" className="btn btn-primary" style={{ width: '100%' }}>Book Package</a>
          </motion.div>

          {/* Winter Package */}
          <motion.div 
            className="glass-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ borderTop: '4px solid #818cf8', opacity: 0.8 }}
          >
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Snow Removal</h3>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                <span style={{ fontSize: '2.5rem', fontWeight: 700 }}>$75.99</span>
                <span style={{ color: 'var(--color-text-muted)' }}>CAD</span>
              </div>
              <p style={{ color: '#818cf8', fontSize: '0.875rem', marginTop: '0.5rem' }}>Winter Season</p>
            </div>
            
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Check size={18} color="#818cf8" />
                <span>Basic Path Clearing</span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Check size={18} color="#818cf8" />
                <span>Driveway Plowing</span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Check size={18} color="#818cf8" />
                <span>Salting available upon request</span>
              </li>
            </ul>
            
            <button disabled className="btn" style={{ width: '100%', background: 'rgba(255,255,255,0.1)', color: 'var(--color-text-muted)', cursor: 'not-allowed' }}>Season Ended</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
