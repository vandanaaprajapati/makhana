import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiExternalLink } from 'react-icons/fi';
import { FadeIn } from '../../constants/FadeIn.jsx'; 

// Local Assets
import banner3 from '../../assets/home-banner-3.webp';
import banner2 from '../../assets/home-banner-2.webp';
import heroVideo from '../../assets/Makhana.mp4'; 
import { Link } from 'react-router-dom';

const MakhanaHero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [progress, setProgress] = useState(0);
  
  const IMAGE_DURATION = 3000; // 3 seconds for images
  const timerRef = useRef(null);
  const progressRef = useRef(null);
  const videoRef = useRef(null);

  const slides = [
    { type: 'video', url: heroVideo },
    { type: 'image', url: banner2 },
    { type: 'image', url: banner3 },
  ];

  const steps = [
    { name: 'HARVEST', img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&q=80' },
    { name: 'DRYING', img: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=400&q=80' },
    { name: 'ROAST', img: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400&q=80' },
    { name: 'POP', img: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?w=400&q=80' },
    { name: 'SORT', img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80' }
  ];
  
  const benchmarks = [
    { label: 'SIZE: 7+ SUTA', value: 'Jumbo' },
    { label: 'MOISTURE: <5%', value: 'Safe' },
    { label: 'COLOR: WHITE', value: 'Pure' },
  ];

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  useEffect(() => {
    clearInterval(timerRef.current);
    clearInterval(progressRef.current);
    setProgress(0);

    if (slides[currentSlide].type === 'image') {
      const startTime = Date.now();
      progressRef.current = setInterval(() => {
        const elapsedTime = Date.now() - startTime;
        setProgress(Math.min((elapsedTime / IMAGE_DURATION) * 100, 100));
      }, 30);

      timerRef.current = setInterval(handleNextSlide, IMAGE_DURATION);
    }
    return () => {
      clearInterval(timerRef.current);
      clearInterval(progressRef.current);
    };
  }, [currentSlide]);

  const handleVideoTimeUpdate = () => {
    if (videoRef.current) {
      setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
    }
  };

  // Spine Click logic fixed
  const handleStepClick = (idx) => {
    const slideIdx = idx % slides.length;
    setCurrentSlide(slideIdx);
  };

  return (
    <section className="flex flex-col lg:flex-row min-h-screen bg-white">
      
      {/* LEFT SECTION: MEDIA STRIP */}
      <div className="w-full lg:w-1/2 lg:sticky lg:top-0 lg:h-screen h-[45vh] sm:h-[50vh] overflow-hidden bg-black relative">
        {/* mode="popLayout" prevents black screen by keeping slides in DOM during transition */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 w-full h-full"
          >
            {slides[currentSlide].type === 'video' ? (
              <video
                ref={videoRef}
                src={slides[currentSlide].url}
                autoPlay
                muted
                playsInline
                onTimeUpdate={handleVideoTimeUpdate}
                onEnded={handleNextSlide}
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={slides[currentSlide].url}
                alt="Banner"
                className="w-full h-full object-cover"
              />
            )}
          </motion.div>
        </AnimatePresence>
        
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 z-10" />

        <div className="absolute bottom-6 md:bottom-12 left-6 md:left-12 z-20 pr-6">
          <FadeIn direction="up">
            <span className="text-[#F48FB1] font-black text-[10px] tracking-[0.5em] uppercase mb-2 block">
              Precision Grow x Mithila
            </span>
            <h2 className="text-white text-lg md:text-3xl font-serif italic max-w-sm leading-tight drop-shadow-lg">
              Supporting the Mallah communities—the original custodians of Bihar's crop.
            </h2>
          </FadeIn>
        </div>

        {/* Side Slide Indicators */}
        <div className="absolute top-1/2 right-4 md:right-8 -translate-y-1/2 flex flex-col gap-4 z-20">
          {slides.map((_, i) => (
            <div key={i} className="h-12 w-[3px] bg-white/20 relative rounded-full overflow-hidden">
              {i === currentSlide && (
                <div 
                  className="absolute top-0 left-0 w-full bg-[#F48FB1]"
                  style={{ height: `${progress}%` }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT SECTION: CONTENT */}
      <div className="w-full lg:w-1/2 p-6 md:p-12 lg:p-20 flex flex-col justify-center bg-[#FCFBFA] relative">
        
        <FadeIn direction="up">
          <header className="mb-8 md:mb-10 relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-[2px] w-8 bg-[#F48FB1]" />
              <p className="text-[#0A3D2E] font-black tracking-[0.3em] text-[9px] md:text-[10px] uppercase">
                Makhana Institute Legacy
              </p>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-black leading-[0.9] tracking-tighter uppercase mb-6">
              Rooted in <br/> 
              <span className="font-serif italic text-[#0A3D2E] font-light">Responsibility.</span>
            </h1>

            <p className="text-gray-500 text-sm md:text-lg leading-relaxed max-w-md font-light italic">
              Transforming tradition into precision. One institute spine from pond edge to packaged pop.
            </p>
          </header>
        </FadeIn>

     {/* Buttons */}
<FadeIn direction="up" delay={0.2}>
  <div className="flex flex-wrap gap-3 mb-10 md:mb-14">
    <Link to="/makhana-legacy">
      <button className="bg-[#0A3D2E] text-white px-6 md:px-10 py-3 md:py-4 rounded-full text-[10px] md:text-[11px] font-black uppercase tracking-widest hover:bg-black transition-all flex items-center gap-2 shadow-lg group">
        Makhana Guide 
        <FiArrowRight className="text-[#F48FB1] group-hover:translate-x-1 transition-transform" />
      </button>
    </Link>
  </div>
</FadeIn>

        {/* Quality Benchmarks */}
        <FadeIn direction="up" delay={0.3}>
          <div className="mb-10 md:mb-14">
            <h3 className="text-black font-black tracking-[0.2em] text-[10px] uppercase mb-4 border-b border-gray-100 pb-2">
              Quality Benchmarks
            </h3>
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {benchmarks.map((item, index) => (
                <div key={index} className="bg-white p-3 md:p-5 rounded-xl border border-gray-100 shadow-sm text-center">
                  <div className="text-[7px] md:text-[9px] font-black text-black mb-1 leading-none">{item.label}</div>
                  <div className="text-[6px] md:text-[8px] font-bold text-[#F48FB1] uppercase tracking-tighter">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Traceability Spine */}
        <FadeIn direction="up" delay={0.4}>
          <div className="relative w-full">
            <h3 className="text-gray-900 font-black tracking-[0.2em] text-[10px] uppercase mb-6 flex items-center gap-3">
               Traceability Spine <span className="h-[1px] flex-grow bg-gray-100" />
            </h3>
            
            <div className="relative bg-[#0A3D2E] rounded-[2rem] p-6 md:p-12 overflow-visible shadow-2xl">
              
              <AnimatePresence>
                {hoveredIndex !== null && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.5, y: 0 }}
                    animate={{ opacity: 1, scale: 1, y: -70 }}
                    exit={{ opacity: 0, scale: 0.5, y: 0 }}
                    className="absolute top-0 w-16 h-16 md:w-24 md:h-24 rounded-full overflow-hidden border-2 md:border-4 border-[#F48FB1] shadow-xl z-50 pointer-events-none"
                    style={{ 
                      left: `${(hoveredIndex / (steps.length - 1)) * 100}%`,
                      transform: 'translateX(-50%)',
                      marginLeft: hoveredIndex === 0 ? '20px' : hoveredIndex === steps.length - 1 ? '-20px' : '0'
                    }}
                  >
                    <img src={steps[hoveredIndex].img} className="w-full h-full object-cover" alt="Process" />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative h-12 flex items-center">
                <div className="absolute w-full h-[1px] bg-white" />
                
                {/* Clickable Spine Line & Dots */}
                <div className="flex justify-between w-full relative z-10">
                  {steps.map((step, idx) => {
                    const stepActive = idx <= (hoveredIndex !== null ? hoveredIndex : (currentSlide % steps.length));
                    return (
                      <div 
                        key={idx} 
                        className="flex flex-col items-center cursor-pointer"
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        onClick={() => handleStepClick(idx)} // Click logic fix
                      >
                        <div className={`w-2.5 h-2.5 md:w-4 md:h-4 rounded-full border border-white transition-all duration-300 ${stepActive ? 'bg-[#F48FB1] scale-125' : 'bg-gray-700'}`} />
                        <span className={`text-[5px] md:text-[8px] font-black mt-3 transition-colors ${stepActive ? 'text-[#F48FB1]' : 'text-white/30'}`}>
                          {step.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default MakhanaHero;