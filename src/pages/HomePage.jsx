import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import IntroSection from '../components/IntroSection';
import CollectionsEditorial from '../components/CollectionsEditorial';
import FeaturedShowcase from '../components/FeaturedShowcase';
import About from '../components/About';
import Contact from '../components/Contact';

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      }
    }
  }, [location.hash]);

  return (
    <div>
      <Hero />
      <IntroSection />
      <CollectionsEditorial />
      <FeaturedShowcase />
      <About />
      <Contact />
    </div>
  );
}
