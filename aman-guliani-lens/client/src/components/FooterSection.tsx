import { motion } from 'framer-motion';
import { Instagram, Twitter } from 'lucide-react';

export const FooterSection = () => {
  return (
    <motion.footer 
      className="bg-gradient-to-b from-background to-card pt-24 pb-16 px-8 text-center relative overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-5">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-32 h-32 border border-primary/20 rounded-full"
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 2) * 40}%`,
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>
      <motion.h2 
        className="text-4xl font-bold mb-4 text-hover-effect"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
      >
        Let's Connect
      </motion.h2>
      
      <motion.p 
        className="text-lg text-muted-foreground mb-8 text-hover-effect"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
      >
        Have a project in mind or just want to say hello?
      </motion.p>
      
      <motion.a 
        href="mailto:theamanguliani@gmail.com" 
        className="text-xl text-primary email-link mb-8 inline-block transition-all duration-300 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}
        whileHover={{ 
          scale: 1.05,
          textShadow: "0 0 20px hsl(var(--primary))",
        }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.span
          whileHover={{
            background: "linear-gradient(45deg, hsl(var(--primary)), hsl(var(--secondary)))",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          theamanguliani@gmail.com
        </motion.span>
      </motion.a>

      <motion.div 
        className="flex justify-center space-x-8 mb-12 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: true }}
      >
        <motion.a 
          href="https://www.instagram.com/amanframesdotcom?igsh=MWY4dWdvNm5naTdoZA%3D%3D&utm_source=qr" 
          target="_blank"
          rel="noopener noreferrer"
          className="relative group"
          whileHover={{ scale: 1.2, y: -2 }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.div 
            className="absolute -inset-2 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full opacity-0 group-hover:opacity-20 blur"
            transition={{ duration: 0.3 }}
          />
          <Instagram 
            size={28} 
            className="text-muted-foreground group-hover:text-pink-500 transition-colors duration-300 relative z-10" 
          />
        </motion.a>
        
        <motion.a 
          href="https://x.com/theamanguliani?s=21" 
          target="_blank"
          rel="noopener noreferrer"
          className="relative group"
          whileHover={{ scale: 1.2, y: -2 }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.div 
            className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full opacity-0 group-hover:opacity-20 blur"
            transition={{ duration: 0.3 }}
          />
          <Twitter 
            size={28} 
            className="text-muted-foreground group-hover:text-blue-400 transition-colors duration-300 relative z-10" 
          />
        </motion.a>
      </motion.div>
      
      <motion.p 
        className="text-sm text-muted-foreground mt-12 text-hover-effect"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: true }}
      >
        &copy; 2025 Aman Guliani. All Rights Reserved.
      </motion.p>
    </motion.footer>
  );
};