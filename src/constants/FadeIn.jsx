import { motion } from 'framer-motion';

export const FadeIn = ({ children, delay = 0, direction = 'up', fullWidth = false }) => {
  const directions = {
    up: { y: 20, x: 0 },
    down: { y: -20, x: 0 },
    left: { x: 20, y: 0 },
    right: { x: -20, y: 0 },
  };

  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        y: directions[direction].y, 
        x: directions[direction].x 
      }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-100px" }} // Increased margin for better trigger timing
      transition={{ 
        duration: 0.7, 
        delay: delay, 
        ease: [0.16, 1, 0.3, 1] // Faster, premium feel ease
      }}
      style={{ willChange: "transform, opacity" }} // Boosts performance
      className={fullWidth ? "w-full" : ""}
    >
      {children}
    </motion.div>
  );
};