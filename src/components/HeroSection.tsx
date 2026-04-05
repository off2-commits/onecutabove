import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section className="hero" id="home">
      <div className="container">
        
        {/* On mobile, image moves to top because of flex order (or we can use column-reverse), 
            but for grid we'll let CSS handle the flow. It flows DOM order: text then image, 
            let's ensure mobile styling is fine. */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-content"
        >
          <span className="hero-subtitle">Top-Tier Landscaping</span>
          <h1 style={{ marginBottom: '1.5rem', color: 'var(--color-primary)' }}>
            Curating nature to fit your lifestyle.
          </h1>
          <p className="hero-text">
            Transform your outdoor space with St. Catharines' most trusted, eco-friendly landscaping professionals. Precision lawn care, sophisticated garden design, and reliable seasonal maintenance.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
            <a href="#contact-form" className="btn btn-primary">
              Book a Service
            </a>
            <a href="#services" className="btn btn-outline">
              Discover Our Work
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-img-wrap"
        >
          <img src="/assets/hero.png" alt="Luxury Landscaping with golden hour lighting" />
        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;
