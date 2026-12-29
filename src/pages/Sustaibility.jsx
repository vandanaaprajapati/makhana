import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
// FadeIn component ko external file se import kiya gaya hai
import { FadeIn } from '../constants/FadeIn.jsx';
import { 
  Leaf, 
  Droplets, 
  RefreshCw, 
  ShieldCheck, 
  Waves, 
  Zap, 
  Users, 
  ArrowRight, 
  Sprout, 
  Microscope,
  Globe,
  Recycle
} from 'lucide-react';
import { Layers, Cpu } from 'lucide-react';
import wisdom from '../assets/wisdom.webp'
import heroBg from '../assets/sust-bg.webp'; // Or whatever your local filename is
import communityBg from '../assets/sust-bg.webp'; // Or whatever your local filename is
import nature from '../assets/Nature-Based.webp'; // Or whatever your local filename is
const SustainabilityPage = () => {
  const { scrollY } = useScroll();
  const titleY = useTransform(scrollY, [0, 500], [0, -50]);

  return (
    <div className="min-h-screen bg-[#fafaf9] text-[#064e3b] selection:bg-pink-500 selection:text-white overflow-x-hidden font-sans">
      
    {/* --- HERO SECTION --- */}
<section className="relative h-screen flex flex-col justify-end pb-20 px-6">
  {/* REMOVED style={{ backgroundImage: ... }} and used standard Tailwind or standard src */}
  <div className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat">
    {/* Option A: Using a standard HTML img tag for the background */}
    <img 
      src={heroBg} 
      alt="Hero Background" 
      className="w-full h-full object-cover"
    />
    
    {/* If you are using Next.js, use this instead of the standard img tag: */}
    {/* <Image 
      src={heroBg} 
      alt="Hero Background" 
      fill 
      priority
      className="object-cover" 
    /> 
    */}

    {/* Overlays */}
    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-95"></div>
    <div className="absolute inset-0 bg-[#064e3b]/40"></div>
  </div>

  <div className="relative z-10 max-w-7xl mx-auto w-full">
    <FadeIn direction="left">
      <div className="flex items-center gap-4 mb-6 text-white">
        <div className="h-[1px] w-12 bg-pink-500"></div>
        <span className="text-pink-400 text-xs font-black uppercase tracking-[0.4em]">Makhan Institute Charter</span>
      </div>
    </FadeIn>
    
    <motion.div style={{ y: titleY }}>
      <h1 className="text-6xl md:text-[8rem] font-black leading-[0.8] tracking-tighter mb-8 text-white uppercase">
        ROOTED IN <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22c55e] to-[#ec4899] italic font-serif font-light lowercase">RESPONSIBILITY.</span>
      </h1>
    </motion.div>

    <div className="grid md:grid-cols-2 gap-10 items-end">
      <FadeIn delay={0.2}>
        <p className="text-xl md:text-2xl text-white/80 max-w-md font-light leading-snug">
          Cultivating a <span className="text-white font-bold italic">Greener Future</span> through nature-based agriculture and socio-economic upliftment.
        </p>
      </FadeIn>
      <div className="flex md:justify-end gap-4">
         <button className="bg-pink-500 text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-[#064e3b] transition-all shadow-2xl">
           Our Sustainability Pact
         </button>
      </div>
    </div>
  </div>
</section>

      <main className="max-w-[1700px] mx-auto px-4 md:px-6">
        
      {/* --- SECTION 1: REGENERATIVE AQUATIC FARMING --- */}
<section className="grid lg:grid-cols-2 gap-6 py-6 items-stretch">
  <FadeIn fullWidth>
    <div className="h-full min-h-[500px] lg:h-[500px] bg-white rounded-[3.5rem] p-8 md:p-12 flex flex-col justify-between border border-gray-100 relative overflow-hidden group shadow-sm">
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-green-900 rounded-xl text-white">
            <Leaf size={22} />
          </div>
          <span className="text-xs font-black uppercase tracking-[0.3em] text-green-900">Ecosystem Preservation</span>
        </div>
        
        <h3 className="text-4xl md:text-5xl font-black text-[#064e3b] mb-6 leading-[0.95] tracking-tighter uppercase">
          Nature-Based <br /> <span className="text-pink-500 italic font-serif font-light lowercase">Agriculture.</span>
        </h3>
        
        <p className="text-base md:text-lg text-gray-500 font-medium leading-relaxed max-w-xl">
          Makhana thrives in harmony with nature. Our ponds act as <span className="text-green-800 italic">"Earth’s Kidneys,"</span> protecting vital wetlands from drainage while enriching soil and water through regenerative cycles.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 relative z-10 pt-6 border-t border-gray-100 mt-6">
        {[
          { label: "WETLANDS", val: "Economic Incentive to Protect" },
          { label: "CARBON SINK", val: "CO2 Absorption" },
          { label: "BIO-SHIELD", val: "Chemical-Free Growth" },
          { label: "SANCTUARY", val: "Migratory Bird Habitat" }
        ].map((stat) => (
          <div key={stat.label} className="space-y-0.5">
            <p className="text-[9px] font-black text-pink-500 uppercase tracking-widest">{stat.label}</p>
            <p className="text-sm md:text-base font-bold text-green-900 leading-tight">{stat.val}</p>
          </div>
        ))}
      </div>
    </div>
  </FadeIn>

  <FadeIn fullWidth delay={0.2}>
    <div className="h-[500px] lg:h-[500px] rounded-[3.5rem] overflow-hidden relative border-4 md:border-8 border-white shadow-2xl group flex items-end">
      <img 
        src={nature}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
        alt="Nature biodiversity"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-[#064e3b]/20 to-transparent z-10" />
      
      <div className="relative bottom-0 left-0 right-0 p-6 md:p-8 m-4 md:m-6 bg-white/95 backdrop-blur-xl rounded-[2.5rem] border border-white/20 z-20 shadow-lg">
         <div className="flex items-center gap-2 mb-2">
            <Sprout size={18} className="text-pink-500" />
            <span className="text-[9px] font-black text-pink-500 uppercase tracking-[0.2em]">Biodiversity Impact</span>
         </div>
         <p className="text-green-900 font-bold text-base md:text-lg leading-snug">
           "Our cultivation provides a thriving sanctuary for local fish, amphibians, and migratory bird species, maintaining local biodiversity."
         </p>
      </div>
    </div>
  </FadeIn>
</section>

        {/* --- SECTION 2: WATER STEWARDSHIP --- */}
        <section className="py-4">
          <FadeIn fullWidth>
            <div className="bg-[#064e3b] rounded-[4rem] p-12 md:p-24 relative overflow-hidden text-white shadow-2xl">
              <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <Droplets size={600} />
              </div>
              
              <div className="relative z-10 grid lg:grid-cols-12 gap-16 items-center">
                <div className="lg:col-span-6">
                  <span className="text-pink-400 font-black text-xs uppercase tracking-[0.5em] mb-10 block underline decoration-pink-500/30 underline-offset-8 uppercase">Resource Stewardship</span>
                  <h2 className="text-6xl md:text-8xl font-black mb-10 leading-[0.8] tracking-tighter uppercase">
                    Smart <br /> Water.
                  </h2>
                  <p className="text-green-100/70 text-2xl font-light leading-snug">
                    Through <strong className="text-white font-black italic">Field-Based Cultivation</strong>, we reduced water depth from 5ft to 1.5ft—saving millions of liters and building climate resilience.
                  </p>
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { t: "Low-Water Tech", d: "1.5ft Depth vs Traditional 6ft", i: Droplets },
                    { t: "Rain Integration", d: "Monsoon as primary source", i: Waves },
                    { t: "Stagnant Efficiency", d: "No runoff, zero erosion", i: ShieldCheck },
                    { t: "Groundwater Safety", d: "Organic bio-shielding", i: Zap }
                  ].map((item, idx) => (
                    <div key={idx} className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all">
                      <item.i className="text-pink-400 mb-6" size={32} />
                      <h4 className="font-bold text-xl mb-2">{item.t}</h4>
                      <p className="text-xs text-green-100/40 uppercase tracking-widest font-black leading-relaxed">{item.d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </section>
<section className="grid lg:grid-cols-12 gap-6 py-6 md:py-10 items-stretch">
  
  <div className="lg:col-span-7 bg-white rounded-[2.5rem] p-8 md:p-12 border border-gray-100 relative overflow-hidden group shadow-sm flex flex-col justify-between">
    <div className="relative z-10 flex flex-col h-full justify-between gap-8">
      <div>
        <div className="flex items-center gap-3 mb-6 md:mb-8">
          <div className="p-2.5 bg-pink-100 text-pink-600 rounded-xl">
            <RefreshCw size={20} className="group-hover:rotate-180 transition-transform duration-1000" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Circular Logic</span>
        </div>

        <h3 className="text-5xl md:text-7xl font-black text-[#064e3b] leading-[0.9] tracking-tighter mb-6 uppercase">
          100% <br/> 
          <span className="text-pink-500 italic font-serif font-light tracking-tighter lowercase">Circular.</span>
        </h3>
        
        <p className="text-base md:text-lg text-gray-500 font-medium leading-relaxed max-w-xl">
          Our <span className="text-[#064e3b] font-bold italic">Shell-to-Soil</span> journey ensures that every byproduct is valued. Hard shells are processed into nutrient-rich organic manure and returned to the fields, eliminating waste entirely.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-gray-100 pt-6">
        <div className="flex flex-col gap-1.5">
          <Recycle size={24} className="text-pink-500" />
          <span className="text-base font-bold text-[#064e3b]">Shell Utilization</span>
          <span className="text-xs text-gray-400">Processed into industrial flour and bio-manure.</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <Zap size={24} className="text-pink-500" />
          <span className="text-base font-bold text-[#064e3b]">Energy Efficiency</span>
          <span className="text-xs text-gray-400">Traditional techniques updated with automation.</span>
        </div>
      </div>
    </div>
  </div>

  <div className="lg:col-span-5 flex flex-col">
    <div className="flex-1 bg-neutral-900 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden group border border-neutral-800 flex flex-col justify-between gap-8">
      
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-[2.5rem]">
        <img 
          src={communityBg} 
          alt="Community Work" 
          className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-neutral-950/40"></div>
      </div>

      <div className="relative z-10 flex flex-col justify-between h-full gap-6">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-pink-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-black text-pink-400 uppercase tracking-widest">Ethical Trade</span>
          </div>
          
          <h4 className="text-3xl font-black mb-4 text-white tracking-tighter leading-tight uppercase">
            Socio-Economic <br/> Empowerment
          </h4>
          
          <p className="text-neutral-300 text-base md:text-lg font-medium leading-relaxed">
            We transcend profit by dedicating our mission to the <span className="text-green-400 font-bold italic">"Mallah" community</span>. We eliminate middlemen through direct-from-farm procurement models.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          {[
            "Fair-Trade Pricing",
            "Modern Tool Provisioning",
            "Ancient Expertise Preservation",
            "Full Batch Traceability"
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="p-1 bg-green-500 rounded-full shrink-0">
                <ArrowRight size={8} className="text-neutral-950" />
              </div>
              <span className="text-xs font-black text-green-400 uppercase tracking-wider">{item}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  </div>

</section>
     {/* --- SECTION 4: GLOBAL EXPORT QUALITY --- */}
<section className="py-6 md:py-12">
  <FadeIn fullWidth>
    <div className="bg-white rounded-[2.5rem] border border-gray-100 p-8 md:p-12 shadow-sm">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-100 pb-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Globe size={18} className="text-pink-500 animate-spin" style={{ animationDuration: '6s' }} />
            <span className="text-[10px] font-black text-pink-500 uppercase tracking-widest">Compliance Matrix</span>
          </div>
          <h3 className="text-4xl md:text-5xl font-black text-[#064e3b] tracking-tighter uppercase">
            Global Standards.
          </h3>
        </div>
        <div className="max-w-md">
          <p className="text-base text-gray-500 leading-relaxed">
            Makhana demand is accelerating at <span className="text-pink-500 font-bold">15% annually</span>. We facilitate processing setups that comply with FSSAI, Organic, and ISO standards to exceed international expectations.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { t: "Moisture Control", d: "Strict <5% threshold for 12+ months shelf life.", icon: <Layers size={22} /> },
          { t: "Uniformity", d: "Precision machine-sorting for aesthetic jumbo grades.", icon: <Cpu size={22} /> },
          { t: "Hygiene Excellence", d: "Zero human touchpoints via automated systems.", icon: <ShieldCheck size={22} /> }
        ].map((benchmark, i) => (
          <div key={i} className="p-6 bg-[#fafaf9] rounded-[1.75rem] border border-gray-200/60 flex flex-col justify-between gap-6 hover:border-pink-200 transition-colors duration-300">
            <div className="text-[#064e3b] bg-white w-12 h-12 rounded-xl flex items-center justify-center shadow-sm border border-gray-100">
              {benchmark.icon}
            </div>
            <div>
              <h4 className="text-lg font-bold text-[#064e3b] mb-1">{benchmark.t}</h4>
              <p className="text-gray-400 text-xs font-medium leading-relaxed">{benchmark.d}</p>
            </div>
          </div>
        ))}
      </div>
{/* 
      <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-gray-100">
        <span className="px-3 py-1.5 bg-[#fafaf9] rounded-lg text-[10px] font-black text-[#064e3b] border border-gray-200 uppercase tracking-widest">Global GAP</span>
        <span className="px-3 py-1.5 bg-[#fafaf9] rounded-lg text-[10px] font-black text-[#064e3b] border border-gray-200 uppercase tracking-widest">Organic Certified</span>
        <span className="px-3 py-1.5 bg-[#fafaf9] rounded-lg text-[10px] font-black text-[#064e3b] border border-gray-200 uppercase tracking-widest">ISO 22000</span>
      </div> */}

    </div>
  </FadeIn>
</section>

        {/* --- FINAL CTA --- */}
        <section className="py-20 text-center">
          <FadeIn>
            <span className="text-pink-500 font-black text-xs uppercase tracking-[0.5em] mb-6 block uppercase">Ready to scale?</span>
            <h2 className="text-5xl md:text-8xl font-black text-[#064e3b] mb-12 tracking-tighter uppercase">Transform Your <br/> <span className="italic font-serif font-light text-pink-500 lowercase">Agri-Business.</span></h2>
            <div className="flex flex-col md:flex-row gap-6 justify-center">
              <button className="bg-[#064e3b] text-white px-12 py-6 rounded-full font-black text-xs uppercase tracking-widest hover:bg-pink-500 transition-all shadow-xl">
                Consult Our Experts
              </button>
              <button className="bg-white text-[#064e3b] border border-[#064e3b]/10 px-12 py-6 rounded-full font-black text-xs uppercase tracking-widest hover:bg-[#fafaf9] transition-all">
                Download Research Papers
              </button>
            </div>
          </FadeIn>
        </section>

      </main>
    </div>
  );
};

export default SustainabilityPage;