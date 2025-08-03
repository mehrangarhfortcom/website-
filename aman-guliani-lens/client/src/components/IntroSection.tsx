import { motion } from 'framer-motion';
import { useState } from 'react';

interface IntroSectionProps {
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const getRandomColor = () => {
  const colors = [
    'hsl(0, 100%, 60%)',    // Bright Neon Red
    'hsl(240, 100%, 65%)',  // Bright Neon Blue  
    'hsl(120, 100%, 55%)',  // Bright Neon Green
    'hsl(55, 100%, 60%)',   // Bright Neon Yellow
    'hsl(300, 100%, 65%)',  // Bright Neon Magenta
    'hsl(180, 100%, 60%)',  // Bright Neon Cyan
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};

export const IntroSection = ({ onMouseEnter, onMouseLeave }: IntroSectionProps) => {
  const [hoveredLetter, setHoveredLetter] = useState<number | null>(null);
  const [letterColors, setLetterColors] = useState<string[]>([]);

  const text = "AMAN GULIANI";
  const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', 
    '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9',
    '#FF4757', '#5352ED', '#00D2D3', '#FF9FF3', '#54A0FF'
  ];

  // Initialize colors once
  useState(() => {
    setLetterColors(text.split('').map((_, index) => colors[index % colors.length]));
  });

  const handleMouseEnter = (index: number) => {
    setHoveredLetter(index);
    const newColors = [...letterColors];
    newColors[index] = colors[Math.floor(Math.random() * colors.length)];
    setLetterColors(newColors);
  };

  return (
    <section 
      className="h-screen flex flex-col items-center justify-center text-center relative"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <motion.h1 
        className="text-6xl md:text-8xl lg:text-9xl xl:text-[8rem] font-black tracking-tighter mb-2 relative cursor-pointer"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      >
        {text.split('').map((char, index) => {
          const letterColor = letterColors[index] || colors[index % colors.length];
          
          return (
            <motion.span
              key={index}
              className="inline-block cursor-pointer relative"
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={() => setHoveredLetter(null)}
              animate={hoveredLetter === index ? {
                y: -12,
                scale: 1.1,
              } : {
                y: 0,
                scale: 1,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
                mass: 0.8
              }}
              style={{
                textShadow: hoveredLetter === index ? `
                  0 0 25px ${letterColor},
                  0 0 50px ${letterColor}aa,
                  0 0 75px ${letterColor}66,
                  0 4px 12px rgba(0, 0, 0, 0.3)
                ` : 'none',
                filter: hoveredLetter === index ? `brightness(1.5) drop-shadow(0 0 15px ${letterColor}88)` : 'none',
                color: hoveredLetter === index ? letterColor : undefined,
                transition: 'all 0.3s ease-out',
              }}
            >
              {/* Breathing glow effect when held */}
              {hoveredLetter === index && (
                <motion.div
                  className="absolute inset-0 pointer-events-none -z-10"
                  style={{
                    textShadow: `
                      0 0 30px ${letterColor},
                      0 0 60px ${letterColor}88,
                      0 0 90px ${letterColor}44
                    `,
                    color: letterColor,
                  }}
                  animate={{
                    opacity: [0.6, 1, 0.6],
                    scale: [0.95, 1.05, 0.95],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.div>
              )}
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          );
        })}
      </motion.h1>
      
      <motion.p 
        className="text-muted-foreground text-lg tracking-widest text-hover-effect"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
      >
        PHOTOGRAPHY
      </motion.p>
      
      <motion.div 
        className="absolute bottom-12 text-xs uppercase tracking-wider text-muted-foreground text-hover-effect"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
      >
        Scroll to Explore
      </motion.div>
    </section>
  );
};