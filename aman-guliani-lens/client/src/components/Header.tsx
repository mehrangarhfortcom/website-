import { motion } from 'framer-motion';

export const Header = () => {
  return (
    <motion.header 
      className="header-blur"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="font-bold text-2xl tracking-tight text-hover-effect">AG</div>
      <nav className="flex items-center space-x-10">
        <a 
          href="/" 
          className="text-sm font-medium nav-link transition-colors duration-300"
        >
          Home
        </a>
        <a 
          href="#about" 
          className="text-sm font-medium nav-link transition-colors duration-300"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          About
        </a>
        <a 
          href="#contact" 
          className="text-sm font-medium nav-link transition-colors duration-300"
        >
          Contact
        </a>
        <a 
          href="/store" 
          className="text-sm font-medium nav-link transition-colors duration-300 relative group"
        >
          <span className="relative z-10">Store</span>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-sm"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 rounded-lg opacity-0 group-hover:opacity-40 transition-all duration-300 scale-0 group-hover:scale-110"></div>
        </a>
      </nav>
    </motion.header>
  );
};