import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor = () => {
  const [ripples, setRipples] = useState([]);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth cursor follow (Apple style)
  const springConfig = { damping: 25, stiffness: 250 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleClick = (e) => {
      // Naya ripple add karein click position par
      const newRipple = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
      };
      setRipples((prev) => [...prev, newRipple]);

      // 1 second baad ripple ko array se hata dein performance ke liye
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 1000);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <>
      {/* Ripple Waves Layer */}
      <div className="fixed inset-0 pointer-events-none z-[9998] overflow-hidden">
        <AnimatePresence>
          {ripples.map((ripple) => (
            <motion.div
              key={ripple.id}
              initial={{ opacity: 0.8, scale: 0 }}
              animate={{ opacity: 0, scale: 4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute border-2 border-[#72B227] rounded-full"
              style={{
                left: ripple.x,
                top: ripple.y,
                width: '40px',
                height: '40px',
                translateX: '-50%',
                translateY: '-50%',
                boxShadow: '0 0 15px rgba(114, 178, 39, 0.4)',
              }}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Main Sharp Cursor (A Precision Grow Style) */}
      <motion.div
        className="fixed top-0 left-0 w-5 h-5 border-2 border-[#72B227] rounded-full pointer-events-none z-[9999] hidden lg:flex items-center justify-center"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      >
        {/* Center Point */}
        <div className="w-1.5 h-1.5 bg-[#FFB6C1] rounded-full shadow-[0_0_8px_#FFB6C1]" />
      </motion.div>
    </>
  );
};

export default CustomCursor;