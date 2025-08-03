import { useState, useEffect } from 'react';
import { CustomCursor } from '@/components/CustomCursor';
import { Header } from '@/components/Header';
import { IntroSection } from '@/components/IntroSection';
import { GallerySection } from '@/components/GallerySection';
import { AboutSection } from '@/components/AboutSection';
import { StoreSection } from '@/components/StoreSection';
import { FooterSection } from '@/components/FooterSection';

const Index = () => {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [scrollY, setScrollY] = useState(0);
  const [hasMouseMoved, setHasMouseMoved] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMousePosition({ x, y });
      setHasMouseMoved(true);
    };

    const handleScroll = () => setScrollY(window.scrollY);

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Fade out spotlight when scrolling into gallery
  const spotlightOpacity = hasMouseMoved ? Math.max(0, 1 - (scrollY / window.innerHeight) * 1.5) : 0;

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <CustomCursor />

      {/* Spotlight overlay */}
      <div 
        className="fixed inset-0 pointer-events-none z-[9999] transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle 200px at ${mousePosition.x}% ${mousePosition.y}%, transparent 0%, transparent 120px, rgba(0,0,0,0.9) 280px)`,
          opacity: spotlightOpacity,
        }}
      />

      <div className="relative z-10">
        <Header />
        
        <IntroSection 
          onMouseEnter={() => {}}
          onMouseLeave={() => {}}
        />
        
        <GallerySection />
        
        <AboutSection />
        
        <StoreSection />
        
        <FooterSection />
      </div>
    </div>
  );
};

export default Index;
