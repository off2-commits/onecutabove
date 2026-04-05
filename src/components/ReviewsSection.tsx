import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: "Homeowner in St. Davids",
    text: "When we bought our home in St. Davids last Fall, One Cut Above immediately answered my request... That's amazing customer service!!!!",
    rating: 5
  },
  {
    name: "Gilles Bouchard",
    text: "They winterized my sprinkler system. They were very professional and efficient. I highly recommend them for all your landscaping needs.",
    rating: 5
  },
  {
    name: "Tiffany Larson",
    text: "I highly recommend One Cut Above for all your landscaping transformation.",
    rating: 5
  },
  {
    name: "Andym Montreuil",
    text: "The work was always done right and on time.",
    rating: 5
  },
  {
    name: "Ada Balaj",
    text: "Positive: Responsiveness, Punctuality, Quality, Professionalism.",
    rating: 5
  }
];

const ReviewsSection = () => {
  return (
    <section className="section" id="reviews" style={{ backgroundColor: 'var(--color-surface-hover)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="hero-subtitle" style={{ fontSize: '0.875rem' }}>Client Testimonials</span>
          <h2>What Our Community Says</h2>
          <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto' }}>
            We pride ourselves on long-lasting relationships and exceptional landscaping results built on trust.
          </p>
        </div>

        <div className="grid grid-cols-3">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              className="glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              style={{ backgroundColor: 'var(--color-surface)' }}
            >
              <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1rem' }}>
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="var(--color-secondary)" color="var(--color-secondary)" />
                ))}
              </div>
              <p style={{ color: 'var(--color-text)', fontStyle: 'italic', marginBottom: '1.5rem', flexGrow: 1 }}>
                "{review.text}"
              </p>
              <h4 style={{ color: 'var(--color-primary-dark)', fontSize: '0.95rem' }}>{review.name}</h4>
            </motion.div>
          ))}
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
           <a href="#contact" className="btn btn-primary" style={{ padding: '0.8rem 2rem' }}>Experience the Difference - Book Now</a>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
