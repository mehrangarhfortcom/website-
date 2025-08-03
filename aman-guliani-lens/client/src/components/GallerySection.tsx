import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';

const getRandomColor = () => {
  const colors = [
    'hsl(348, 83%, 65%)',   // Elegant Rose
    'hsl(43, 89%, 70%)',    // Rich Gold
    'hsl(171, 70%, 60%)',   // Sophisticated Teal
    'hsl(262, 83%, 70%)',   // Royal Purple
    'hsl(217, 91%, 65%)',   // Premium Blue
    'hsl(14, 78%, 68%)',    // Warm Coral
    'hsl(291, 64%, 72%)',   // Luxurious Lavender
    'hsl(158, 64%, 65%)',   // Emerald Green
    'hsl(204, 86%, 70%)',   // Sky Blue
    'hsl(320, 85%, 68%)',   // Magenta Pink
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};

const galleryItems = [
  { id: 'architecture', name: 'Architecture', color: 'hsl(217, 91%, 65%)', route: '/architecture' },
  { id: 'portraits', name: 'Portraits', color: 'hsl(158, 64%, 65%)', route: '/portraits' },
  { id: 'street', name: 'Street', color: 'hsl(43, 89%, 70%)', route: '/street' },
  { id: 'abstract', name: 'Abstract', color: 'hsl(262, 83%, 70%)', route: '/abstract' },
  { id: 'landscapes-2', name: 'Landscapes', color: 'hsl(320, 85%, 68%)', route: '/landscapes' },
];

export const GallerySection = () => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [itemColors, setItemColors] = useState<{[key: string]: string}>({});
  const containerRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const handleItemHover = (itemName: string) => {
    const randomColor = getRandomColor();
    setHoveredItem(itemName);
    setItemColors(prev => ({
      ...prev,
      [itemName]: randomColor
    }));
  };

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || !galleryRef.current) return;
      
      const container = containerRef.current;
      const gallery = galleryRef.current;
      const rect = container.getBoundingClientRect();
      
      // Calculate scroll progress when container is in view
      if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
        const progress = Math.min(1, Math.max(0, -rect.top / (rect.height - window.innerHeight)));
        const totalWidth = gallery.scrollWidth;
        const viewportWidth = window.innerWidth;
        // Reduce maxScroll to prevent blank space after last item
        const maxScroll = Math.max(0, totalWidth - viewportWidth - 400);
        gallery.style.transform = `translateX(${-progress * maxScroll}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="h-[400vh] relative pt-20 pb-20">
      <div className="gallery-container sticky top-0">
        <div 
          ref={galleryRef}
          className="flex gap-[4vw] justify-start items-center transition-transform duration-100 ease-out pl-[4vw]"
        >
          {galleryItems.map((item, index) => (
            <Link key={item.id} href={item.route}>
              <motion.div
                className="gallery-item cursor-pointer"
                style={{ 
                  '--glow-color': itemColors[item.name] || item.color,
                  marginLeft: item.name === 'Architecture' ? '1200px' : '0',
                } as React.CSSProperties}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.12,
                  y: -15,
                  rotateY: 10,
                  z: 50,
                  transition: { duration: 0.4, ease: "easeOut" }
                }}
                whileTap={{ scale: 0.95 }}
                viewport={{ once: true }}
                onMouseEnter={() => handleItemHover(item.name)}
                onMouseLeave={() => setHoveredItem(null)}
              >
              <motion.div
                className="relative z-10"
                animate={hoveredItem === item.name ? {
                  y: [0, -8, 0],
                  transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                } : {}}
              >
                <motion.h3 
                  className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-primary px-8 text-hover-effect"
                  animate={hoveredItem === item.name ? {
                    textShadow: `
                      0 0 30px ${itemColors[item.name] || item.color},
                      0 0 60px ${itemColors[item.name] || item.color}80,
                      0 0 90px ${itemColors[item.name] || item.color}40
                    `,
                  } : {
                    textShadow: 'none',
                  }}
                  style={{
                    color: hoveredItem === item.name ? (itemColors[item.name] || item.color) : undefined,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {item.name}
                </motion.h3>
              </motion.div>
              
              {hoveredItem === item.name && (
                <motion.div
                  className="absolute inset-0 pointer-events-none z-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Elegant floating particles */}
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 rounded-full"
                      style={{
                        background: `radial-gradient(circle, ${itemColors[item.name] || item.color}, ${itemColors[item.name] || item.color}80)`,
                        left: `${15 + i * 10}%`,
                        top: `${25 + Math.sin(i * 0.8) * 30}%`,
                        filter: 'blur(0.5px)',
                      }}
                      animate={{
                        y: [0, -30, 0],
                        opacity: [0, 1, 0],
                        scale: [0, 1.5, 0],
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        delay: i * 0.2,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                  
                  {/* Premium radial glow */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    style={{
                      background: `radial-gradient(ellipse at center, ${itemColors[item.name] || item.color}20, transparent 70%)`,
                    }}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.4, 0.8, 0.4],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />

                  {/* Elegant border shimmer */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl border-2 pointer-events-none"
                    style={{
                      borderColor: `${item.color}60`,
                      filter: 'blur(1px)',
                    }}
                    animate={{
                      opacity: [0.3, 0.8, 0.3],
                      borderColor: [`${item.color}30`, `${item.color}80`, `${item.color}30`],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </motion.div>
              )}
            </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};