import { motion } from 'framer-motion';
import { Shovel, CloudSnow, Scissors, Droplets } from 'lucide-react';

const services = [
  {
    title: "Garden Design",
    description: "Keep your property in tip-top shape with our Garden Design services. Complete attention to your every need.",
    icon: <Shovel size={24} color="var(--color-primary)" />,
    img: "/assets/manicured.png"
  },
  {
    title: "Seasonal Cleaning",
    description: "We specialize in Seasonal services, collaborating with our clients to best express their unique personal vision.",
    icon: <Droplets size={24} color="var(--color-primary)" />,
    img: "/assets/botanical.png"
  },
  {
    title: "Snow Removal",
    description: "Reliable commercial and residential snow clearing, ensuring safety and accessibility during winter.",
    icon: <CloudSnow size={24} color="var(--color-primary)" />,
    img: "/assets/snow.png"
  },
  {
    title: "Grass Cutting & Edging",
    description: "Precision trimming, minor weeding, and consistent cutting to maintain a pristine lawn.",
    icon: <Scissors size={24} color="var(--color-primary)" />,
    img: "/assets/manicured.png"
  }
];

const ServicesSection = () => {
  return (
    <section className="section" id="services" style={{ backgroundColor: 'rgba(0, 29, 9, 1)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="hero-subtitle" style={{ fontSize: '0.875rem' }}>Our Services</span>
          <h2 style={{ color: 'white' }}>Everything Your Property Needs</h2>
        <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          At Onecutabove.co, we work with you to build a successful business relationship and make sure you get the most out of our services.
        </p>
      </div>

      <div className="grid grid-cols-2">
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            className="glass-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}
          >
            <div style={{
              padding: '1.25rem',
              backgroundColor: 'rgba(30, 59, 43, 0.05)',
              borderRadius: '0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {service.icon}
            </div>
            <div>
              <h3 style={{ marginBottom: '0.5rem' }}>{service.title}</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
                {service.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
    </section >
  );
};

export default ServicesSection;
