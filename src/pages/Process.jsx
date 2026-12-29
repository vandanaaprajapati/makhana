import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Droplets, ThermometerSun, Zap, 
  ShieldCheck, PackageCheck, ArrowRight, 
  Layers, Wind, Sliders, Activity, Scale, Eye
} from 'lucide-react';
import prc from '../assets/process banner.webp';
import K1 from '../assets/1.webp';
import K2 from '../assets/2.webp';
import K3 from '../assets/3.webp';
import K4 from '../assets/4.webp';
import K5 from '../assets/5.webp';
import K6 from '../assets/6.webp';
import gri from '../assets/grii.webp'; // Or whatever your local filename is

const FadeIn = ({ children, delay = 0, direction = 'up' }) => {
  const directions = {
    up: { y: 30, x: 0 },
    down: { y: -30, x: 0 },
    left: { x: 30, y: 0 },
    right: { x: -30, y: 0 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
};

const TechnologyPage = () => {
  const [activeStep, setActiveStep] = useState(0);

  const processSteps = [
    { 
      n: "01", 
      t: "Hydraulic Washing", 
      d: "Post-harvest raw nuts undergo high-pressure washing loops to thoroughly strip away deeply nested wetland mud, silt, and sticky organic aril layers before sorting.", 
      icon: <Droplets size={16} /> 
    },
    { 
      n: "02", 
      t: "Mechanical Grading", 
      d: "Heavy-duty mechanical grading sifters precisely segregate the raw seeds into 7 distinct dimensional variants, universally measured as 'Soot grading' benchmarks.", 
      icon: <Sliders size={16} /> 
    },
    { 
      n: "03", 
      t: "Field Sun-Drying", 
      d: "Cleaned raw seeds are systematically spread across drying mats under direct sunlight to lower internal core moisture parameters precisely to 25%–30% before thermal cycles.", 
      icon: <Wind size={16} /> 
    },
    { 
      n: "04", 
      t: "Shell Hardening Roast", 
      d: "Seeds hit intense initial roasting cycles inside heavy iron pans. This crucial thermal conditioning hardens the dense outer coat to properly stabilize interior starch properties.", 
      icon: <ThermometerSun size={16} /> 
    },
    { 
      n: "05", 
      t: "Starch Tempering", 
      d: "The hot roasted seeds undergo a strict 48–72 hour resting and curing cycle. This chemical pause ensures total equilibrium and uniform moisture redistribution within the starchy center.", 
      icon: <Layers size={16} /> 
    },
    { 
      n: "06", 
      t: "Explosive Flash Popping", 
      d: "Seeds are subjected to flash roasting at a calibrated 230°C–300°C range. Instant high-pressure steam cracks the hard shell, triggering a high-speed expansion into premium jumbo flakes.", 
      icon: <Zap size={16} /> 
    },
  ];

  return (
    <div className="min-h-screen bg-[#FDFBFB] text-slate-900 overflow-x-hidden selection:bg-[#22c55e] selection:text-white font-sans relative">
      
      {/* GLOBAL BRANDING SHAPES (Asymmetric Background Layers) */}
      <div className="absolute top-[110vh] right-0 w-[45vw] h-[65vh] bg-gradient-to-l from-pink-50/60 to-transparent pointer-events-none rounded-l-[6rem] z-0 hidden lg:block" />
      <div className="absolute top-[260vh] left-0 w-[35vw] h-[80vh] bg-emerald-50/40 pointer-events-none rounded-r-[6rem] z-0 hidden lg:block" />

      {/* --- HERO BANNER SECTION --- */}
      <section className="relative h-[80vh] flex flex-col justify-center px-6 md:px-12 bg-black text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
           <img src={prc} className="w-full h-full object-cover" alt="Processing Plant" />
        </div>
        {/* Subtle split linear panel gradient */}
        <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-gradient-to-l from-pink-500/[0.08] to-transparent pointer-events-none z-10 hidden md:block" />
        
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <FadeIn direction="right">
            <div className="flex items-center gap-3 mb-8">
              <span className="h-[1px] w-12 bg-[#22c55e]" />
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#22c55e]">Processing Excellence</span>
            </div>
            <h1 className="text-5xl md:text-[8vw] font-black uppercase tracking-tighter leading-[0.85] mb-6 text-white">
              From Guri <br /> <span className="text-[#ec4899] italic">to Phool</span>
            </h1>
            <p className="text-sm md:text-base font-normal tracking-wide max-w-xl uppercase text-slate-300">
              The Path to Perfection through Scientific Roasting and Popping.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* --- THE PRODUCTION PIPELINE (CONSOLIDATED CONTROL MATRIX) --- */}
      <section className="py-24 px-4 md:px-8 bg-white border-b border-slate-100 relative z-10 shadow-sm">
        <div className="max-w-7xl mx-auto">
          
          {/* Headline Block with Left Color Indicator Bar */}
          <div className="mb-16 text-left relative max-w-2xl">
            <div className="absolute -left-4 top-0 bottom-0 w-[3px] bg-[#ec4899] rounded-full hidden md:block" />
            <div className="flex items-center gap-3 mb-3 md:pl-2">
              <span className="w-2 h-2 rounded-full bg-[#ec4899]" />
              <span className="text-[10px] font-mono tracking-[0.4em] uppercase text-[#ec4899] font-bold">
                Execution Matrix
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-black md:pl-2">
              The Production Pipeline
            </h2>
            <p className="text-sm md:text-base text-slate-700 font-normal mt-3 leading-relaxed md:pl-2">
              Hover or click through the sequence nodes below to monitor how raw seeds transition through engineered thermal validation loops.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Column: Interactive Node Controls (Cols 3) */}
            <div className="lg:col-span-3 flex flex-row lg:flex-col justify-between gap-3 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-none relative pr-0 lg:pr-4">
              
              {/* Decorative Connecting Rail Line */}
              <div className="absolute left-[27px] top-4 bottom-4 w-[1px] bg-slate-200 hidden lg:block z-0" />

              {processSteps.map((step, i) => (
                <div 
                  key={i} 
                  onMouseEnter={() => setActiveStep(i)}
                  onClick={() => setActiveStep(i)}
                  className="flex items-center gap-4 cursor-pointer group relative z-10 flex-shrink-0"
                >
                  {/* Step Icon Node Frame - Shifts smoothly between Black and brand colors */}
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 border font-mono ${
                    activeStep === i 
                      ? 'bg-black text-[#22c55e] border-black shadow-xl scale-105' 
                      : 'bg-[#FDFBFB] text-slate-400 border-slate-200 group-hover:border-pink-200 group-hover:text-slate-700'
                  }`}>
                    {activeStep === i ? step.icon : <span className="text-xs font-black">{step.n}</span>}
                  </div>

                  {/* Step Meta Label Text */}
                  <div className="hidden sm:flex flex-col text-left">
                    <span className={`text-[9px] font-black tracking-widest uppercase ${activeStep === i ? 'text-[#ec4899]' : 'text-slate-400'}`}>
                      Phase {step.n}
                    </span>
                    <h4 className={`text-sm font-bold uppercase tracking-wider transition-colors ${activeStep === i ? 'text-black' : 'text-slate-600'}`}>
                      {step.t}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Right Column: Integrated Full Image View Panel Overlay (Cols 9) */}
            <div className="lg:col-span-9 bg-black rounded-[2.5rem] min-h-[440px] relative overflow-hidden text-white shadow-2xl flex flex-col justify-between p-8 md:p-12">
              
              {/* Animated Background Dynamic Imagery */}
            <div className="absolute inset-0 w-full h-full z-0">
  <AnimatePresence mode="wait">
    <motion.img 
      key={activeStep}
      src={
        activeStep === 0 ? K1 : 
        activeStep === 1 ? K2 : 
        activeStep === 2 ? K3 : 
        activeStep === 3 ? K4 : 
        activeStep === 4 ? K5 : 
        K6
      } 
      alt={processSteps[activeStep]?.t || "Process Step"}
      className="w-full h-full object-cover"
      initial={{ opacity: 0, scale: 1.02 }}
      animate={{ opacity: 0.3, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    />
  </AnimatePresence>
  {/* <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" /> */}
</div>

              {/* Dynamic Number Watermark Layout */}
              <div className="absolute right-8 bottom-0 text-[18vw] font-black leading-none text-white/[0.02] select-none pointer-events-none font-sans z-10">
                {processSteps[activeStep].n}
              </div>

              {/* Text Layer Elements */}
              <div className="w-full h-full flex flex-col justify-between relative z-20 mt-auto">
                <div className="flex items-center gap-3 mb-16 lg:mb-24">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ec4899] animate-pulse" />
                  <span className="text-[10px] font-mono tracking-[0.4em] uppercase text-[#ec4899]">
                    SYSTEM LOG // DATASET {processSteps[activeStep].n}
                  </span>
                </div>

                <div className="max-w-2xl bg-neutral-900/50 p-6 rounded-3xl backdrop-blur-md border border-white/5">
                  <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-3 text-white font-sans">
                    {processSteps[activeStep].t}
                  </h3>
                  <p className="text-sm md:text-base text-slate-200 font-normal leading-relaxed">
                    {processSteps[activeStep].d}
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* --- THE ANATOMY & PRODUCTION MATRIX SECTION --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT SIDE: TECHNICAL ANATOMY SCREEN with soft pink patch overlay (Cols 5) */}
          <div className="lg:col-span-5 bg-white border border-slate-200 p-6 md:p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden flex flex-col h-full">
            {/* Top right design element */}
            <div className="absolute top-0 right-0 w-28 h-28 bg-pink-500/[0.03] rounded-bl-full pointer-events-none" />
            
            <div className="mb-6 relative z-10">
              <span className="text-[9px] font-mono tracking-[0.4em] text-[#ec4899] uppercase font-bold block mb-1">Botanical Engine</span>
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-black font-sans">
                The Anatomy of Makhana Science
              </h3>
            </div>
            
            {/* High-End Tech Schematic Container */}
            <div className="relative w-full h-[260px] rounded-2xl overflow-hidden border border-slate-200 bg-[#FDFBFB] group flex items-center justify-center p-4">
              <img 
                src={gri} 
                alt="Makhana Seed Cross-Section Diagram" 
                className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-500/[0.01] to-transparent pointer-events-none" />
            </div>
            
            {/* Scientific Structural Identifiers */}
            <div className="grid grid-cols-1 gap-3 mt-6 relative z-10">
              <div className="p-4 bg-[#FDFBFB] rounded-xl border border-slate-100 transition-colors hover:border-[#ec4899]/30">
                <h4 className="font-bold text-xs uppercase tracking-wide text-slate-900 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" /> Outer Seed Coat (Hard Shell)
                </h4>
                <p className="text-xs md:text-sm text-slate-700 font-normal leading-relaxed mt-1">
                  Heavy rigid protective barrier layer. It traps moisture inside during roasting to generate high internal pressure loops.
                </p>
              </div>
              <div className="p-4 bg-[#FDFBFB] rounded-xl border border-slate-100 transition-colors hover:border-[#22c55e]/30">
                <h4 className="font-bold text-xs uppercase tracking-wide text-slate-900 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" /> Interior Perisperm Core
                </h4>
                <p className="text-xs md:text-sm text-slate-700 font-normal leading-relaxed mt-1">
                  The high-density organic starch system that undergoes instantaneous cellular expansion to form the white 'phool' shape.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: BUSINESS USECASE & PARAMETERS inside custom geometric split canvas card (Cols 7) */}
          <div className="lg:col-span-7 flex flex-col justify-center h-full relative p-6 md:p-10 rounded-[2.5rem] bg-gradient-to-br from-white via-slate-50 to-emerald-50/[0.15] border border-slate-200 shadow-sm">
            <div className="mb-6">
              <span className="px-3 py-1 bg-[#22c55e]/10 text-[#22c55e] text-[10px] font-black tracking-widest uppercase rounded-md inline-block w-max">
                Value Addition Parameters
              </span>
              <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-black mt-4 mb-4 leading-tight font-sans">
                Traditional Artisanship <br/> Meets 10x Automation
              </h3>
              <p className="text-sm md:text-base text-slate-700 font-normal leading-relaxed max-w-xl">
                Traditional popping methods rely entirely on manual labor, which risks contamination and inconsistent sizes. Our system keeps the authentic premium crunch but replaces manual intensity with high-speed automated lines.
              </p>
            </div>

            {/* Industrial Key Performance Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              <div className="p-6 bg-black text-white rounded-2xl shadow-md group hover:border-[#22c55e]/30 transition-all">
                <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-[#22c55e] mb-4">
                  <Activity size={18} />
                </div>
                <h5 className="font-black uppercase text-xs tracking-wider text-slate-400">Scale Metrics</h5>
                <p className="text-3xl font-mono font-bold text-white mt-1">10x Speed</p>
                <p className="text-xs md:text-sm text-slate-400 mt-2 font-normal leading-normal">
                  Eliminated slow manual roasting bottlenecks to fulfill bulk international orders seamlessly.
                </p>
              </div>

              <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm group hover:border-[#ec4899]/30 transition-all">
                <div className="w-8 h-8 rounded-xl bg-pink-50 flex items-center justify-center text-[#ec4899] border border-pink-100 shadow-sm mb-4">
                  <Scale size={18} />
                </div>
                <h5 className="font-black uppercase text-xs tracking-wider text-slate-500">Yield Optimization</h5>
                <p className="text-3xl font-mono font-bold text-black mt-1">&lt; 3.5% Loss</p>
                <p className="text-xs md:text-sm text-slate-700 mt-2 font-normal leading-normal">
                  Smart structural impact loops prevent seed breakage, ensuring maximum 'Premium Jumbo' output.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
{/* --- SECTION 4: QUALITY CONTROL & BENCHMARKS (With Left Asymmetric Image Backdrop Shade) --- */}
<section className="py-24 px-6 border-t border-slate-200 relative z-10">
  
  {/* ASYMMETRIC LEFT BACKDROP SHAPE WITH BACKGROUND IMAGE */}
  {/* Yeh shade left side me adhi screen (`w-full lg:w-1/2`) ko cover karega, just like Section 5 */}
  <div className="absolute top-0 bottom-0 left-0 w-full lg:w-1/2 pointer-events-none z-0 hidden lg:block">
    <img 
      src="https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&q=80&w=1200" // Industrial Quality Control/Lab Testing Asset
      alt="Quality Control Laboratory Center" 
      className="w-full h-full object-cover"
    />
    {/* Light soft brand gradient overlay covering the image for smooth reading contrast */}
    <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50/90 to-emerald-50/[0.2] mix-blend-multiply" />
    {/* Smooth transition fade for the right edge of the backdrop */}
    <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />
  </div>
<div className='max-w-7xl mx-auto '>
  {/* SECTION HEADLINE CONTENT */}
  <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6 relative z-10">
    <FadeIn direction="right">
      <span className="px-3 py-1 bg-pink-100 text-[#ec4899] text-[10px] font-black tracking-widest uppercase rounded-md">
        Verification Benchmarks
      </span>
    <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic mt-3 text-white [text-shadow:3px_3px_10px_rgba(0,0,0,0.7)]">
  Quality Control
</h3>
    </FadeIn>
    <FadeIn direction="left">
      <p className="text-sm md:text-base text-slate-600 font-normal max-w-sm uppercase tracking-tight leading-normal">
        Rigorous testing metrics protecting size uniformity and raw chemical safety lines.
      </p>
    </FadeIn>
  </div>

  {/* QUALITY CONTROL CARDS GRID */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
    {[
      { t: "Premium Classification", v: "Jumbo (6+ Soot Scale)", d: "The absolute premium scale benchmark optimized specifically for luxury retail systems and high-end international shipping lines." },
      { t: "Optical Laser Sorting", v: "Zero Defect Allocation", d: "High-speed industrial optical sorting systems immediately parse through product arrays to completely remove unpopped kernels and dark micro-spotted items." },
      { t: "Starch Matrix Purity", v: "100% Chemical-Free", d: "Strict laboratory checking arrays maintain raw organic evaluation limits, validating zero contact or use of harmful artificial bleaching agents." }
    ].map((stat, i) => (
      <FadeIn key={i} delay={i * 0.1}>
        <div className="p-8 bg-[white] border border-slate-200 rounded-[2.5rem] hover:bg-[#073d2b] hover:text-white transition-all duration-500 h-full flex flex-col justify-between group shadow-sm hover:shadow-2xl relative overflow-hidden">
          
          {/* Pink corner aesthetic accent strip */}
          <div className="absolute top-0 right-0 w-16 h-1 bg-[#ec4899] transition-all group-hover:w-full" />
          
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-[#22c55e] mb-2">{stat.t}</p>
            <h5 className="text-2xl font-black italic tracking-tight mb-4 group-hover:text-white text-[#073d2b] transition-colors">
              {stat.v}
            </h5>
          </div>
          
          <p className="text-xs md:text-sm font-normal text-slate-600 group-hover:text-slate-300 leading-relaxed transition-colors">
            {stat.d}
          </p>
        </div>
      </FadeIn>
    ))}
  </div>
  </div>
</section>

      {/* --- SECTION 5: PACKAGING & STORAGE INTELLIGENCE (Asymmetric Screen Split) --- */}
      <section className="py-24 bg-white px-6 border-t border-slate-100 overflow-hidden relative z-10">
         {/* Asymmetric layout backdrop shape splitting half-screen space */}
         <div className="absolute top-0 bottom-0 right-0 w-full lg:w-1/2 bg-gradient-to-b from-slate-50 to-pink-50/[0.15] border-l border-slate-100 pointer-events-none z-0 hidden lg:block" />
         
         <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <FadeIn direction="right">
               <span className="px-3 py-1 bg-emerald-100 text-[#22c55e] text-[10px] font-black tracking-widest uppercase rounded-md">Product Security</span>
               <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none italic mt-4 mb-6 text-black">Packaging & <br/> Storage</h3>
               <div className="space-y-6">
                  <p className="text-sm md:text-base text-slate-700 font-normal leading-relaxed">
                    Makhana seeds show high structural sensitivity to atmospheric degradation and humidity traps. Our protective barrier setups secure characteristics uniformly for extended lifetimes.
                  </p>
                  
                  <div className="space-y-4 my-6">
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-start sm:items-center bg-[#FDFBFB] p-4 rounded-xl border border-slate-200">
                      <div className="text-[#22c55e] font-bold text-xs uppercase tracking-wider flex-shrink-0 w-28">Moisture Locking</div>
                      <p className="text-xs md:text-sm text-slate-700 font-normal">Total moisture metrics are actively managed down below 5% to guarantee consistent product snap profiles and a crispy shell snap texture.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-start sm:items-center bg-[#FDFBFB] p-4 rounded-xl border border-slate-200">
                      <div className="text-[#22c55e] font-bold text-xs uppercase tracking-wider flex-shrink-0 w-28">Barrier Layers</div>
                      <p className="text-xs md:text-sm text-slate-700 font-normal">Five specialized industrial polymer/metal alloy lining sheets isolate vapor transport lines to block external humidity spikes completely.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-start sm:items-center bg-[#FDFBFB] p-4 rounded-xl border border-slate-200">
                      <div className="text-[#22c55e] font-bold text-xs uppercase tracking-wider flex-shrink-0 w-28">Nitrogen Flush</div>
                      <p className="text-xs md:text-sm text-slate-700 font-normal">Displaces interior active oxygen molecules to fully protect roasted flavored variations against oxidation loops and early rancidity lines.</p>
                    </div>
                  </div>
               </div>
            </FadeIn>
            
            <FadeIn direction="left">
               <div className="relative p-2 bg-white rounded-[3.8rem] border border-slate-200 shadow-xl">
                 <img src="https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&q=80&w=800" className="rounded-[3.5rem] shadow-inner h-[450px] w-full object-cover" alt="Industrial Facility Storage" />
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 border border-white/10 rounded-[2.5rem] pointer-events-none" />
               </div>
            </FadeIn>
         </div>
      </section>

    </div>
  );
};

export default TechnologyPage;