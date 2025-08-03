import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { FooterSection } from '@/components/FooterSection';

const StorePage = () => {

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Header />
      
      <main className="pt-20">
        {/* Coming Soon Section */}
        <section className="min-h-screen flex items-center justify-center px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Coming Soon
              </span>
            </motion.h1>
            
            <motion.p
              className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Our premium print store is launching soon. Get ready for high-quality prints, exclusive collections, and limited editions.
            </motion.p>

            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.div
                className="text-8xl md:text-9xl font-bold text-white/10"
                animate={{
                  textShadow: [
                    '0 0 30px rgba(147, 51, 234, 0.2)',
                    '0 0 60px rgba(147, 51, 234, 0.4)',
                    '0 0 30px rgba(147, 51, 234, 0.2)'
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                ?
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  );
};

export default StorePage;