

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="grid grid-cols-3" style={{ gap: '3rem' }}>
          <div>
            <div className="nav-logo" style={{ marginBottom: '1.5rem' }}>
              Onecutabove<span>.co</span>
            </div>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
              A Top-Tier Landscaping Company delivering eco-friendly, exceptional quality services to the St. Catharines region.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#" className="btn-outline" style={{ display:'flex', alignItems:'center', justifyContent:'center', padding: '0.5rem 1rem', borderRadius:'24px', border:'1px solid var(--color-border)' }}>
                <span>IG</span>
              </a>
              <a href="#" className="btn-outline" style={{ display:'flex', alignItems:'center', justifyContent:'center', padding: '0.5rem 1rem', borderRadius:'24px', border:'1px solid var(--color-border)' }}>
                <span>FB</span>
              </a>
            </div>
          </div>
          
          <div>
            <h3 style={{ marginBottom: '1.5rem', fontWeight: 600 }}>Contact Info</h3>
            <ul style={{ listStyle: 'none', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li>📍 426 Queenston St.</li>
              <li>✉️ onecutabove.co@gmail.com</li>
              <li>📞 437-545-8646</li>
            </ul>
          </div>
          
          <div>
            <h3 style={{ marginBottom: '1.5rem', fontWeight: 600 }}>Quick Links</h3>
            <ul style={{ listStyle: 'none', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Our Services</a></li>
              <li><a href="#contact">Book Online</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2026 by Onecutabove.co Corp. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
