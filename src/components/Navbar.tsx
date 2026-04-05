import { useState, useEffect } from 'react';
import { Leaf, CalendarCheck } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <a href="#" className="nav-logo">
          <Leaf color="var(--color-primary)" fill="var(--color-primary)" strokeWidth={1} size={20} />
          <span className="logo-text">Onecutabove.co</span>
        </a>
        <div className="nav-links">
          <a href="#about" className="nav-link">About Us</a>
          <a href="#services" className="nav-link">Our Services</a>
          <a href="#pricing" className="nav-link">Pricing</a>
          <a href="#reviews" className="nav-link">Reviews</a>
          <a href="#contact-form" className="btn btn-primary nav-cta">
            <CalendarCheck size={16} className="cta-icon" /> <span>Book</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
