import React from 'react';
import { motion } from 'framer-motion';
import { 
  CloudSun, Sprout, LayoutTemplate, ShieldCheck, 
  Waves, Droplets, ThermometerSun, Leaf, 
  Anchor, ArrowRight, Settings, Microscope, Timer, Zap,
  Clock, Scissors, Sun
} from 'lucide-react';
import cul from '../assets/cultivation-pg.png';
import guri from '../assets/guri.webp';
// High-Performance FadeIn Component
const FadeIn = ({ children, delay = 0, direction = 'up' }) => {
  const directions = {
    up: { y: 20, x: 0 },
    down: { y: -20, x: 0 },
    left: { x: 20, y: 0 },
    right: { x: -20, y: 0 },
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

const CultivationManual = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden selection:bg-[#22c55e] selection:text-white font-sans">
      
   {/* --- HERO SECTION --- */}
<section className="relative w-full h-screen flex flex-col justify-center px-6 md:px-12 overflow-hidden bg-black">
  
  {/* Full Viewport Background Image Layer */}
  <div className="absolute inset-0 w-full h-full">
    <img 
      src={guri}
      alt="Makhana Cultivation" 
      className="w-full h-full object-cover object-center"
    />
    {/* Premium Industrial Overlays for Sharp Text Contrast */}
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />
    <div className="absolute inset-0 bg-[#0A3D2E]/30 mix-blend-multiply" />
  </div>

  {/* Content Layer with Framer Motion Integration */}
  <div className="max-w-7xl mx-auto w-full relative z-10 text-white">
    <FadeIn direction="up">
      
      {/* Top Tagline */}
      <div className="flex items-center gap-4 mb-6">
        <span className="h-[1px] w-12 bg-[#22c55e]" />
        <p className="text-[10px] font-black uppercase tracking-[0.6em] text-gray-300">Technical Manual</p>
      </div>
      
      {/* Main Massive Title */}
      <h1 className="text-5xl md:text-[8vw] font-black uppercase tracking-tighter leading-[0.85]">
        Makhana <br /> 
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22c55e] to-[#16a34a] drop-shadow-sm">
          Cultivation
        </span>
      </h1>
      
    </FadeIn>
  </div>
</section>

      {/* --- SECTION 1: AGRO-CLIMATIC REQUIREMENTS --- */}
      <section className="py-32 px-6 max-w-7xl mx-auto overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <FadeIn direction="right">
            <div className="relative">
              <span className="absolute -top-20 -left-10 text-[15vw] font-black text-slate-50 select-none -z-10">01</span>
              <div className="flex items-center gap-3 mb-6">
                <span className="h-[2px] w-8 bg-[#ec4899]" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#ec4899]">Phase One</span>
              </div>
              <h3 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-10 text-slate-900 italic">
                Agro-Climatic <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22c55e] to-[#16a34a]">Precision</span>
              </h3>
              <p className="text-xl text-slate-500 font-medium leading-relaxed mb-8 max-w-lg">
                Makhana is highly climate-sensitive. To achieve premium "Export Quality" pops, environmental conditions must be precisely balanced.
              </p>
            </div>
          </FadeIn>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { t: "Temperature", v: "20°C — 35°C", d: "Ideal growth threshold. Extreme shifts reduce seed quality.", icon: <ThermometerSun size={20} /> },
              { t: "Water Quality", v: "pH 6.5 — 7.5", d: "Stagnant, fresh water is essential for neutral balance.", icon: <Droplets size={20} /> },
              { t: "Humidity", v: "70% +", d: "Required for the healthy expansion of giant thorny leaves.", icon: <Waves size={20} /> },
              { t: "Soil Texture", v: "Water Retention", d: "Preferred for field cultivation to ensure moisture.", icon: <Leaf size={20} /> }
            ].map((spec, i) => (
              <FadeIn key={i} delay={i * 0.1} direction="up">
                <div className="group relative p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  <div className="relative z-10">
                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-[#22c55e] transition-all mb-6">
                      {spec.icon}
                    </div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">{spec.t}</h4>
                    <p className="text-2xl font-black text-slate-900 mb-4 italic tracking-tighter">{spec.v}</p>
                    <p className="text-[11px] font-bold text-slate-400 uppercase leading-relaxed">{spec.d}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION 2: SEED SELECTION & NURSERY --- */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden rounded-[4rem] mx-4 md:mx-6 shadow-2xl">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
          <div className="h-full w-full" style={{ 
            backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', 
            backgroundSize: '50px 50px' 
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="grid lg:grid-cols-5 gap-16 items-start">
            <div className="lg:col-span-2">
              <FadeIn direction="right">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 rounded-full border border-white/10 mb-8 backdrop-blur-md">
                  <div className="w-2 h-2 bg-[#22c55e] rounded-full animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#22c55e]">Nursery Protocol 2.0</span>
                </div>
                
                <h3 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] italic mb-8">
                  Starting <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-white/80 to-white/20">
                    Right
                  </span>
                </h3>

                <div className="space-y-6">
                  <p className="text-xl text-slate-400 font-medium leading-relaxed italic">
                    "The journey of a premium Makhana begins with the seed."
                  </p>
                  <p className="text-sm text-slate-500 font-bold uppercase leading-relaxed tracking-tight">
                    At Makhan Institute, we categorize seeds based on their **"Popping Potential."** Our dedicated nursery ensures saplings are resilient enough for the transition.
                  </p>

                  <div className="pt-8 grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-2xl font-black text-[#22c55e] italic tracking-tighter">98%</p>
                      <p className="text-[9px] uppercase font-bold text-slate-500">Survival Rate</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-2xl font-black text-[#22c55e] italic tracking-tighter">Organic</p>
                      <p className="text-[9px] uppercase font-bold text-slate-500">Treatment</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
              {[
                { t: "Seed Treatment", d: "Soaked and treated with organic fungicides to prevent root rot.", label: "Sterilization", icon: <Droplets size={24} /> },
                { t: "Sowing Window", d: "Conducted between December and January in controlled beds.", label: "Environment", icon: <Timer size={24} /> },
                { t: "Nutrient Priming", d: "Organic compost enrichment to boost primary leaf growth.", label: "Bio-Inputs", icon: <Zap size={24} /> },
                { t: "Sapling Selection", d: "Selection of 3-4 healthy leaves and strong root systems.", label: "Final QC", icon: <ShieldCheck size={24} /> }
              ].map((step, i) => (
                <FadeIn key={i} delay={i * 0.15} direction="up">
                  <div className="group relative h-full p-8 bg-white/[0.03] border border-white/10 rounded-[2.5rem] hover:bg-white transition-all duration-700 overflow-hidden">
                    <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-[#22c55e]/10 group-hover:bg-slate-900 flex items-center justify-center text-[#22c55e] transition-all duration-500">
                      {step.icon}
                    </div>
                    
                    <div className="relative z-10">
                      <span className="text-4xl font-black italic text-white/5 group-hover:text-pink-600 transition-colors mb-6 block">
                        02
                      </span>
                      <p className="text-[10px] font-black uppercase tracking-widest text-[#22c55e] mb-2">{step.label}</p>
                      <h4 className="text-xl font-black uppercase tracking-tighter mb-4 group-hover:text-slate-900 transition-colors italic">
                        {step.t}
                      </h4>
                      <p className="text-[11px] font-bold uppercase leading-relaxed text-slate-500 group-hover:text-slate-400 tracking-tight transition-colors">
                        {step.d}
                      </p>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-[#22c55e] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700" />
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 3: FIELD VS POND --- */}
      <section className="py-32 px-6 max-w-7xl mx-auto overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-10">
          <FadeIn direction="right">
            <div className="bg-slate-50 p-16 rounded-[4rem] border border-slate-100 flex flex-col justify-between h-full group hover:shadow-xl transition-all">
              <div>
                <Anchor size={40} className="mb-10 text-slate-300" />
                <h3 className="text-4xl font-black uppercase tracking-tighter italic mb-8">Pond System</h3>
                <p className="text-slate-500 font-medium leading-relaxed mb-12">Uses natural wetlands (4-6 feet deep). Low-cost model but labor-intensive during harvesting.</p>
              </div>
              <div className="flex gap-10 border-t border-slate-200 pt-10">
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Traditional Model</p>
                <p className="text-[10px] font-black uppercase text-[#ec4899] tracking-widest">Natural Wetlands</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <div className="bg-slate-900 p-16 rounded-[4rem] text-white flex flex-col justify-between h-full relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 opacity-10"><LayoutTemplate size={200} /></div>
              <div className="relative z-10">
                <LayoutTemplate size={40} className="mb-10 text-slate-700" />
                <h3 className="text-4xl font-black uppercase tracking-tighter italic mb-8 text-[#22c55e]">Field System</h3>
                <p className="text-slate-400 font-medium leading-relaxed mb-12">Developed like paddy fields (1-1.5 feet deep). Easier crop monitoring and integrated fish farming.</p>
              </div>
              <div className="flex gap-12 relative z-10">
                <div><p className="text-2xl font-black italic tracking-tighter">1.2m x 1.2m</p><p className="text-[9px] uppercase font-bold text-slate-600 tracking-widest">Transplantation Space</p></div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* --- SECTION 4: CROP & NUTRIENT MANAGEMENT --- */}
      <section className="py-32 bg-white px-6 overflow-hidden border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="relative mb-24">
            <FadeIn direction="up">
              <span className="text-[15vw] font-black text-slate-50 absolute -top-24 left-0 select-none -z-10">04</span>
              <div className="flex items-center gap-3 mb-6">
                <span className="h-[2px] w-10 bg-[#22c55e]" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#22c55e]">Crop & Nutrient Management</span>
              </div>
              <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none italic mb-8">
                Ensuring Optimal Growth <br /> 
                <span className="text-slate-300">through Organic Bio-Inputs</span>
              </h3>
              <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-3xl">
                Once transplanted, Makhana requires minimal but precise intervention. The focus is on maintaining water levels and ensuring the plant has enough nutrients to produce heavy, starch-rich seeds. We advocate for an <span className="text-slate-900 font-bold">Integrated Pest Management (IPM)</span> approach to keep the crop export-ready and chemical-free.
              </p>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              { t: "Water Level Monitoring", d: "Ensuring the water never dries up, especially during the peak summer heat of April and May.", icon: <Waves size={24} /> },
              { t: "Organic Fertilization", d: "Application of Neem cakes and organic Nitrogen sources during the leaf-expansion stage.", icon: <Settings size={24} /> },
              { t: "Pest Control", d: "Monitoring for the \"Leaf Thrips\" or \"Root Borers\" and using bio-pesticides to maintain organic integrity.", icon: <ShieldCheck size={24} /> },
              { t: "Intercropping Potential", d: "Smart farmers often introduce Air-breathing fish (like Magur or Singhi) into the fields for an additional revenue stream.", icon: <Microscope size={24} /> }
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.1} direction="up">
                <div className="group p-10 bg-white rounded-[3rem] border border-[#22c55e]/20 shadow-xl hover:scale-[1.02] hover:shadow-2xl transition-all duration-500 flex flex-col h-full transform">
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#22c55e] shadow-lg transition-all">
                      {item.icon}
                    </div>
                    <span className="text-[10px] font-black text-slate-400">PROTOCOL 0{i+1}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xl font-black uppercase tracking-tighter italic mb-4 text-slate-900">{item.t}</h4>
                    <p className="text-sm font-bold uppercase text-slate-500 leading-relaxed tracking-tight">{item.d}</p>
                  </div>
                  <div className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
                    <span className="text-[8px] font-black uppercase tracking-widest text-[#22c55e]">Active Management Required</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* --- NEW SECTION: THE INFOGRAPHIC BLUEPRINT (FULL VIEWWIDTH) --- */}
      <section className="w-screen bg-slate-950 py-32 px-6 md:px-12 relative overflow-hidden left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
        {/* Subtle Tech Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:5rem_5rem] opacity-30" />
        
        <div className="max-w-[85rem] mx-auto relative z-10">
          <FadeIn direction="up">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[10px] font-mono tracking-[0.4em] text-[#22c55e] uppercase block mb-4">
                Technical Blueprint // Visual Mapping
              </span>
              <h3 className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase italic leading-none">
                The Anatomy of <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22c55e] to-emerald-400">
                  Makhana Science
                </span>
              </h3>
              <p className="text-neutral-400 font-medium text-sm md:text-base mt-6">
                An industrial-grade breakdown mapping out the dual cores of *Euryale ferox*—integrating botanical cultivation ecosystems with the precise nutritional chemistry of the starch endosperm matrix.
              </p>
            </div>
          </FadeIn>

          {/* High-Fidelity Image Container Layer */}
          <FadeIn direction="up" delay={0.2}>
            <div className="w-full bg-neutral-900 border border-neutral-800 rounded-[3rem] p-4 md:p-8 shadow-2xl backdrop-blur-md">
              <img 
                src={cul} 
                alt="Foundations of Makhana Science Infographic" 
                className="w-full h-auto object-contain rounded-[2rem] shadow-inner"
                loading="lazy"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* --- SECTION 5: HARVESTING --- */}
      <section className="py-16 md:py-24 bg-[#F4F7F5] flex items-center justify-center min-h-screen p-4 font-sans selection:bg-[#ec4899] selection:text-white">
        <div className="max-w-[85rem] w-full bg-white shadow-2xl border border-stone-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
          
          <div className="lg:col-span-6 bg-[#EAEAEA] p-6 md:p-14 flex flex-col justify-between relative min-h-[500px] lg:min-h-full">
            <div className="relative z-10 max-w-xl">
              <h1 className="font-serif text-5xl md:text-7xl text-black font-black tracking-tight leading-none">
                <span className="text-[#ec4899]">Guri</span> Collection
              </h1>
              <p className="mt-6 text-black text-sm md:text-base font-bold uppercase tracking-wide leading-relaxed max-w-md border-t-2 border-black/10 pt-6">
                <span className="font-black">HARVESTING:</span> The dramatic phase of collecting these “Black Diamonds” from the pool floor requires skilled endurance.
              </p>
            </div>

            <div className="relative w-full h-[280px] sm:h-[350px] lg:h-[380px] mt-8 lg:mt-6 rounded-[2rem] overflow-hidden shadow-lg border border-black/5">
              <img 
                src="https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&q=80&w=800" 
                className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-700 ease-in-out" 
                alt="Mallah community harvesting Makhana seeds from the pond floor"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </div>
          </div>

          <div className="lg:col-span-6 bg-white p-8 md:p-16 flex flex-col justify-center relative border-t lg:border-t-0 lg:border-l border-stone-200">
            <div className="hidden md:block absolute left-12 lg:left-20 top-16 bottom-16 w-[1.5px] bg-dashed border-l border-dashed border-emerald-600/40 z-0">
              <div className="absolute top-1/2 -translate-y-1/2 -left-[5px] w-2.5 h-2.5 rounded-full bg-emerald-600" />
            </div>

            <div className="space-y-12 md:space-y-14 relative z-10 md:pl-12 lg:pl-16">
              <div className="flex flex-col sm:flex-row items-start gap-5 group">
                <div className="flex-shrink-0 w-14 h-14 bg-[#00A854] text-white rounded-full flex items-center justify-center shadow-md shadow-emerald-900/10 transition-transform group-hover:scale-105">
                  <Clock size={26} />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">TIMING</span>
                  <h4 className="text-lg font-black uppercase text-slate-900 tracking-tight">
                    August - September: <span className="text-emerald-600 font-medium lowercase italic">Harvesting Window.</span>
                  </h4>
                  <p className="text-xs font-bold text-emerald-700/90 tracking-tight">Seeds settle completely on the ecosystem bed.</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-5 group">
                <div className="flex-shrink-0 w-14 h-14 bg-white border border-emerald-600/20 text-[#00A854] rounded-full flex items-center justify-center shadow-sm transition-transform group-hover:scale-105">
                  <Scissors size={24} />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">THE PROCESS</span>
                  <h4 className="text-lg font-black uppercase text-slate-900 tracking-tight">
                    Manual Dredging: <span className="font-medium text-slate-600">Skilled extraction from mud.</span>
                  </h4>
                  <p className="text-xs font-medium text-slate-500 leading-relaxed max-w-md">Divers submerge multiple times, scraping and accumulating the raw seeds into baskets.</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-5 group">
                <div className="flex-shrink-0 w-24 h-24 bg-white border border-slate-100 rounded-full flex items-center justify-center shadow-xl transition-all group-hover:shadow-2xl sm:absolute sm:right-10 sm:top-[63%] z-20">
                  <Droplets size={36} className="text-slate-900" />
                </div>
                <div className="space-y-1 sm:max-w-[70%]">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">CLEANING</span>
                  <h4 className="text-lg font-black uppercase text-slate-900 tracking-tight">
                    Aril Removal: <span className="font-medium text-slate-600">Cleaning in active streams.</span>
                  </h4>
                  <p className="text-xs font-medium text-emerald-700 font-bold tracking-tight">Removing the fleshy outer layer to expose the hard shell.</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-5 group">
                <div className="flex-shrink-0 w-14 h-14 bg-white text-[#00A854] rounded-full flex items-center justify-center transition-transform group-hover:scale-105">
                  <Sun size={32} strokeWidth={2.5} />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">DRYING</span>
                  <h4 className="text-lg font-black uppercase text-slate-900 tracking-tight">
                    Sun Drying: <span className="font-medium text-slate-600">Optimal core setting.</span>
                  </h4>
                  <p className="text-xs font-medium text-slate-500 leading-relaxed max-w-md">Seeds are spread in thin layers under precise sunlight for several days.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default CultivationManual;