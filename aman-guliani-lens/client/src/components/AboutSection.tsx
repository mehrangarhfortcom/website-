import { motion } from 'framer-motion';
import profileImg from '@assets/IMG_0763_1754217696859.jpeg';

export const AboutSection = () => {
  return (
    <motion.section 
      id="about"
      className="py-24 px-8 bg-card/30"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto max-w-6xl">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-hover-effect"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            className="relative group max-w-md mx-auto"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <motion.img
                src={profileImg}
                alt="Aman Guliani"
                className="w-full h-[500px] object-cover transition-transform duration-500 group-hover:scale-110"
                whileHover={{
                  scale: 1.05,
                  filter: "brightness(1.1) contrast(1.1)",
                }}
                transition={{ duration: 0.4 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Glowing border effect */}
              <motion.div
                className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-secondary/50 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
                whileHover={{
                  opacity: 1,
                  scale: 1.02,
                }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </motion.div>
          
          <motion.div
            className="space-y-8 flex flex-col justify-center max-w-md"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <motion.h3 
              className="text-3xl font-bold text-primary mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              Hey, I'm Aman!
            </motion.h3>
            
            <motion.div
              className="space-y-5 text-muted-foreground leading-relaxed text-left"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <p className="text-lg">
                I'm a 2nd year Mechanical Engineering student at <span className="text-primary font-semibold">NSUT Delhi</span>, 
                balancing technical studies with creative expression through photography.
              </p>
              
              <p className="text-lg">
                My camera captures the world's beauty across diverse subjects - from breathtaking landscapes 
                and architectural marvels to intimate portraits and vibrant street scenes.
              </p>
              
              <p className="text-lg">
                Engineering gives me an analytical edge in understanding light physics and composition, 
                creating a unique fusion of technical precision with artistic vision.
              </p>
              
              <p className="text-lg font-medium text-primary/80">
                Welcome to my visual journey where engineering precision meets artistic soul.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};