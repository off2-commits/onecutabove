import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const BookingSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    service: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLDivElement>(null);
  
  const APPSCRIPT_URL = import.meta.env.VITE_APPSCRIPT_URL;

  // Scroll to form when status changes to success
  useEffect(() => {
    if (status === 'success' && formRef.current) {
      const yOffset = -100; 
      const y = formRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, [status]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = () => {
    setStatus('loading');
    // The iframe onLoad will handle the success state
  };

  const handleIframeLoad = () => {
    if (status === 'loading') {
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', address: '', service: '', message: '' });
    }
  };

  return (
    <section className="section" id="contact" style={{ position: 'relative' }}>
      <div className="container">
        <div className="grid grid-cols-2" style={{ gap: '4rem', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="hero-subtitle" style={{ fontSize: '0.875rem' }}>Book Now</span>
            <h2>Let's transform your property.</h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
              Communication and involvement are key, so feel free to let us know how we can accommodate your needs. Fill out the form and we will get back to you promptly.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '3rem' }}>
              <div>
                <h4 style={{ color: 'var(--color-primary)' }}>Email Us</h4>
                <p>onecutabove.co@gmail.com</p>
              </div>
              <div>
                <h4 style={{ color: 'var(--color-primary)' }}>Call Us</h4>
                <p>437 545 8646</p>
              </div>
              <div>
                <h4 style={{ color: 'var(--color-primary)' }}>Location</h4>
                <p>426 Queenston st, St. Catharines</p>
              </div>
              
              <div className="mobile-book-arrow" style={{ marginTop: '2rem', display: 'none' }}>
                <h4 style={{ color: 'var(--color-primary)', fontSize: '1.2rem', textTransform: 'uppercase', marginBottom: '1rem' }}>OR Book Online</h4>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pulse-arrow">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <polyline points="19 12 12 19 5 12"></polyline>
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Hidden iframe to silently process Google form submission without CORS issues */}
          <iframe name="hidden_iframe" id="hidden_iframe" style={{ display: 'none' }} onLoad={handleIframeLoad}></iframe>

          <motion.div
            id="contact-form"
            ref={formRef}
            className="glass-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {status === 'success' ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '0', backgroundColor: 'rgba(16, 185, 129, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <h3>Request Sent Successfully!</h3>
                <p style={{ color: 'var(--color-text-muted)', marginTop: '1rem' }}>We've received your booking request and will be in touch shortly.</p>
                <button onClick={() => setStatus('idle')} className="btn btn-outline" style={{ marginTop: '2rem' }}>Send Another</button>
              </div>
            ) : (
              <form action={APPSCRIPT_URL} method="POST" target="hidden_iframe" onSubmit={handleFormSubmit}>
                <div className="grid grid-cols-2" style={{ gap: '1rem', marginBottom: '0' }}>
                  <div className="form-group">
                    <label className="form-label">Name</label>
                    <input type="text" name="name" className="form-input" placeholder="Enter your name" required value={formData.name} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input type="email" name="email" className="form-input" placeholder="Enter your email" required value={formData.email} onChange={handleChange} />
                  </div>
                </div>

                <div className="grid grid-cols-2" style={{ gap: '1rem', marginBottom: '0' }}>
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input type="tel" name="phone" className="form-input" placeholder="Enter your phone number" required value={formData.phone} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Service Required</label>
                    <select name="service" className="form-select" required value={formData.service} onChange={handleChange}>
                      <option value="" disabled>Select a service</option>
                      <option value="Basic Package">Basic Package ($100/mo)</option>
                      <option value="Garden Design">Garden Design</option>
                      <option value="Seasonal Clean Up">Seasonal Clean Up</option>
                      <option value="Grass Cutting">Grass Cutting</option>
                      <option value="Other">Other Request</option>
                    </select>
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="form-label">Property Address</label>
                  <input type="text" name="address" className="form-input" placeholder="Enter your address" required value={formData.address} onChange={handleChange} />
                </div>

                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea name="message" className="form-textarea" placeholder="Type your message here..." required value={formData.message} onChange={handleChange}></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={status === 'loading'}>
                  {status === 'loading' ? 'Sending...' : 'Submit Request'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
