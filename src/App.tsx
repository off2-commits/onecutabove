import { useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import PricingSection from './components/PricingSection';
import ReviewsSection from './components/ReviewsSection';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Title tag & SEO
    document.title = "Onecutabove.co Corp | Top-Tier Landscaping";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Eco-friendly, quality landscaping in St. Catharines. Services include Garden Design, Seasonal, Snow Removal, and Grass Cutting.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Eco-friendly, quality landscaping in St. Catharines. Services include Garden Design, Seasonal, Snow Removal, and Grass Cutting.';
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PricingSection />
        <ReviewsSection />
        <BookingSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
