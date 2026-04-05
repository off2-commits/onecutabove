import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="grid grid-cols-2" style={{ alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div style={{ padding: '0', backgroundColor: 'transparent' }}>
              <img src="/assets/botanical.png" alt="Botanical Garden" style={{ width: '100%', borderRadius: '0', display: 'block' }} />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ padding: '2rem' }}
          >
            <span className="hero-subtitle" style={{ fontSize: '0.875rem' }}>About Onecutabove.co</span>
            <h2>A Top-Tier Landscaping Company</h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
              Onecutabove.co is known for its eco-friendly, quality landscaping that our clients in the region of St. Catharine's appreciate and trust. From small, neighborhood gardens to sprawling lawns and commercial spaces, we approach every project with care and meticulous detail.
            </p>
            <p style={{ color: 'var(--color-text-muted)' }}>
              We believe in building lasting relationships with our clients, getting to know them and their personal style so that we can best bring their vision to life.
            </p>
            <div style={{ marginTop: '2.5rem', display: 'flex', gap: '2rem' }}>
              <div>
                <h3 className="text-gradient" style={{ fontSize: '2.5rem', margin: 0 }}>10+</h3>
                <span style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Years Experience</span>
              </div>
              <div>
                <h3 className="text-gradient" style={{ fontSize: '2.5rem', margin: 0 }}>200+</h3>
                <span style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Happy Clients</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
