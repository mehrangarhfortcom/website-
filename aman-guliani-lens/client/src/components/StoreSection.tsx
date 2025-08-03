import { motion } from 'framer-motion';
import { useState } from 'react';

export const StoreSection = () => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const storeItems = [
    {
      id: 'prints',
      title: 'Print Store',
      description: 'High-quality prints and premium photography collections. Physical prints, frames, and exclusive limited editions.',
      price: '?',
      gradient: 'from-purple-600 via-pink-600 to-blue-600'
    }
  ];

  return (
    <section id="store" className="min-h-screen py-20 px-8 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
            Premium Store
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Bring the art home with our curated collection of premium prints and digital downloads
          </p>
        </motion.div>

        <div className="flex justify-center">
          <div className="max-w-md">
          {storeItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative group cursor-pointer"
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="relative p-8 rounded-2xl border border-gray-800 bg-black/50 backdrop-blur-sm overflow-hidden">
                {/* Animated background gradient */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  animate={hoveredItem === item.id ? {
                    scale: [1, 1.1, 1],
                    rotate: [0, 2, -2, 0],
                  } : {}}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                {/* Glowing border effect */}
                <motion.div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-30 blur-xl`}
                  animate={hoveredItem === item.id ? {
                    opacity: [0.2, 0.4, 0.2],
                  } : {}}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />

                {/* Content */}
                <div className="relative z-10">
                  <motion.h3 
                    className="text-2xl font-bold mb-4"
                    animate={hoveredItem === item.id ? {
                      scale: [1, 1.05, 1],
                    } : {}}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    {item.title}
                  </motion.h3>
                  
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <motion.span 
                      className={`text-xl font-semibold bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}
                      animate={hoveredItem === item.id ? {
                        opacity: [0.8, 1, 0.8],
                      } : {}}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      {item.price}
                    </motion.span>
                    
                    <motion.button
                      className={`px-6 py-2 rounded-full bg-gradient-to-r ${item.gradient} text-white font-medium relative overflow-hidden`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => window.location.href = '/store'}
                      animate={hoveredItem === item.id ? {
                        boxShadow: [
                          `0 0 20px rgba(147, 51, 234, 0.3)`,
                          `0 0 40px rgba(147, 51, 234, 0.5)`,
                          `0 0 20px rgba(147, 51, 234, 0.3)`
                        ],
                      } : {}}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <span className="relative z-10">Shop ?</span>
                      <motion.div
                        className="absolute inset-0 bg-white/20"
                        animate={hoveredItem === item.id ? {
                          x: ['-100%', '100%'],
                        } : {}}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                    </motion.button>
                  </div>
                </div>

                {/* Floating particles effect */}
                {hoveredItem === item.id && (
                  <>
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-full opacity-60"
                        style={{
                          background: `linear-gradient(45deg, ${item.gradient.split(' ')[1]}, ${item.gradient.split(' ')[3]})`,
                          left: `${20 + i * 15}%`,
                          top: `${30 + Math.sin(i) * 20}%`,
                        }}
                        animate={{
                          y: [0, -30, 0],
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: i * 0.3,
                          ease: "easeInOut"
                        }}
                      />
                    ))}
                  </>
                )}
              </div>
            </motion.div>
          ))}
          </div>
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 mb-8">
            Custom sizing and framing options available. Contact for special orders.
          </p>
        </motion.div>
      </div>
    </section>
  );
};