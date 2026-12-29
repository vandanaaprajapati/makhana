import React from 'react';
import { 
  History, Activity, Heart, Droplets, ScrollText, 
  Timer, Microscope, ChevronRight, Zap, Dna, MapPin, Award, Anchor, CheckCircle2, Utensils 
} from 'lucide-react';

import { FadeIn } from '../constants/FadeIn.jsx';
import HeritageRoadmap from '../component/home/Roadmap';
import Mithila from '../component/home/Mithila.jsx';
import MakhanaHealthBenefits from '../component/home/MakhanaHealthBenefits.jsx';
import roast from '../assets/roasted-makhana-masala.jpg';
import salad from '../assets/salad makhana.jpg';
import curry from '../assets/curry.jpg';
import kheer from '../assets/makhana-kheer.webp';
import whitee from '../assets/legacy-white.webp';
const MakhanaGuide = () => {
  return (
    // 'overflow-x-hidden' ensures no horizontal scroll on mobile
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden selection:bg-[#22c55e] selection:text-white">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] md:h-[95vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={whitee} 
            alt="Mithila Lotus Pond" 
            className="w-full h-full object-cover grayscale-[0.2]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <FadeIn direction="up">
            <span className="inline-block px-4 py-1 rounded-full border border-[#22c55e] text-[#22c55e] text-[10px] font-black uppercase tracking-[0.4em] mb-6 bg-white/10 backdrop-blur-md">
              Mithila's Official Encyclopedia
            </span>
            <h2 className="text-white/30 text-2xl md:text-5xl font-serif mb-4 italic tracking-wide">
              "पग-पग पोखरि, माछ मखान"
            </h2>
            <h1 className="text-4xl sm:text-6xl md:text-9xl font-black uppercase tracking-tighter leading-none mb-8 text-white">
              THE WHITE <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22c55e] to-[#ec4899]">LEGACY.</span>
            </h1>
            <p className="text-white/70 text-base md:text-xl font-light italic max-w-2xl mx-auto">
              बिहार की मिट्टी का असली रत्न। From ancient Ayurvedic scriptures to the modern global superfood revolution.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 2. QUALITY & SIZE GUIDE */}
      <section className="py-16 md:py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn direction="up">
            <div className="text-center mb-12 md:mb-16">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#22c55e] mb-2">Quality Standards</h3>
              <h2 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter leading-tight">Makhana Suta & Grading Guide</h2>
            </div>
          </FadeIn>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
            {[
              { 
                size: "Handi (Extra Large)", 
                desc: "Premium 6 to 7 Suta size. These are the largest, brightest white seeds with maximum crunch. Primarily for exports and gourmet snacks.", 
                tag: "Export Grade",
                features: ["Bright White", "Maximum Crunch", "Uniform Roundness"] 
              },
              { 
                size: "Medium (Regular)", 
                desc: "Balanced 5 Suta size. The most versatile grade, perfect for everyday roasting and healthy snacking.", 
                tag: "Daily Wellness",
                features: ["Balanced Texture", "Perfect for Seasoning", "Most Popular"]
              },
              { 
                size: "Lowdi (Small/Culinary)", 
                desc: "3 to 4 Suta size. Retains full nutritional value. Best for grinding into flour or thickening kheer and traditional curries.", 
                tag: "Kitchen Staple",
                features: ["Flavor Absorber", "Great for Desserts", "High Nutrient Density"]
              }
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="p-8 md:p-10 bg-white border border-slate-200 rounded-[2rem] md:rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all group h-full flex flex-col">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-slate-100 rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:bg-[#22c55e] group-hover:rotate-6 transition-all duration-500">
                    <CheckCircle2 className="text-[#22c55e] group-hover:text-white" size={24} />
                  </div>
                  <h4 className="text-xl md:text-2xl font-black uppercase mb-4 tracking-tight">{item.size}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-grow">{item.desc}</p>
                  <div className="space-y-2 mb-6">
                    {item.features.map((f, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        <div className="w-1 h-1 bg-[#22c55e] rounded-full" /> {f}
                      </div>
                    ))}
                  </div>
                  <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#ec4899]">{item.tag}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

  
<Mithila/>
      {/* ROADMAP SECTION */}
      <div className="max-w-full overflow-hidden">
        <HeritageRoadmap/>
      </div>

     
{/* 4. SCIENTIFIC NUTRITION (PREMIUM LIGHT VERSION) */}
      <section className="py-24 md:py-36 bg-slate-50 border-y border-slate-200 relative overflow-hidden">
        {/* Subtle luminous accent overlays matching the tech aesthetic */}
        <div className="absolute top-0 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#22c55e]/5 blur-[100px] md:blur-[160px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[250px] h-[250px] bg-[#ec4899]/5 blur-[80px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          {/* HEADER LAYER */}
          <FadeIn direction="up">
            <div className="mb-20 border-b border-slate-200 pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <h2 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none text-slate-900">
                  The Anatomy <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22c55e] to-emerald-600">
                    of Science
                  </span>
                </h2>
                <p className="text-[#22c55e] uppercase text-[11px] font-black tracking-[0.4em] mt-4 inline-block border-l-2 border-[#22c55e] pl-4">
                  Bio-Chemical Profile & Clinical Assets
                </p>
              </div>
              <p className="text-slate-500 text-xs uppercase tracking-widest max-w-xs lg:text-right font-semibold leading-relaxed">
                Empirical laboratory parameters detailing molecular composition and functional benefits.
              </p>
            </div>
          </FadeIn>

          {/* CONTENT GRID MATRIX */}
          <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-start">
            
            {/* LEFT SIDE: MACRO MATRIX CONFIGURATION */}
            <div className="space-y-12 md:space-y-16">
              <div className="flex items-center gap-4 border-b border-slate-200 pb-6">
                <Dna className="text-[#ec4899]" size={26} />
                <h3 className="text-xl font-black uppercase tracking-wider text-slate-900">
                  Macro Profile
                </h3>
              </div>
              
              <div className="grid gap-10">
                {[
                  { 
                    t: "9.7g Plant Protein", 
                    d: "Highly bio-available organic compounds engineered for accelerated muscle synthesis and cellular repair." 
                  },
                  { 
                    t: "14.5g Dietary Fiber", 
                    d: "Optimizes gastrointestinal transit efficiency while regulating systemic metabolic satiety indices." 
                  },
                  { 
                    t: "Low GI Value (<50)", 
                    d: "Attenuates glucose absorption kinetics to systematically prevent dangerous post-prandial insulin spikes." 
                  }
                ].map((item, i) => (
                  <FadeIn key={i} delay={i * 0.08} direction="left" className="group">
                    <div className="border-l border-slate-200 group-hover:border-[#22c55e] pl-6 transition-colors duration-500">
                      <h4 className="text-lg md:text-xl font-black text-[#22c55e] mb-2 uppercase tracking-tight transition-colors">
                        {item.t}
                      </h4>
                      <p className="text-xs md:text-sm text-slate-500 uppercase tracking-normal leading-relaxed font-medium">
                        {item.d}
                      </p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>

            {/* RIGHT SIDE: MICRO NUTRIENTS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 w-full">
              {[
                { 
                  v: "210mg", 
                  n: "Magnesium", 
                  d: "Crucial catalyst for myocardial stabilization and cardiovascular rhythm equilibrium." 
                },
                { 
                  v: "350mg", 
                  n: "Potassium", 
                  d: "Regulates intra-cellular fluid pressure and offsets sodium-induced hypertension." 
                },
                { 
                  v: "Kaempferol", 
                  n: "Antioxidants", 
                  d: "Active flavonoid scavenging free radicals to mitigate systemic oxidative stress." 
                },
                { 
                  v: "Zero", 
                  n: "Cholesterol", 
                  d: "Lipid-neutral profile certified safe for rigorous atherogenic prevention diets." 
                }
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 0.08} direction="right">
                  <div className="p-8 bg-white border border-slate-200/80 rounded-[2rem] hover:border-[#ec4899]/30 hover:shadow-xl transition-all duration-500 group flex flex-col justify-between h-48">
                    <div>
                      <p className="text-3xl md:text-4xl font-black text-slate-900 group-hover:text-[#ec4899] mb-1 transition-colors tracking-tighter">
                        {item.v}
                      </p>
                      <p className="text-[10px] font-black uppercase tracking-widest text-[#22c55e]">
                        {item.n}
                      </p>
                    </div>
                    <p className="text-[11px] text-slate-400 uppercase leading-snug tracking-tight mt-4 font-medium">
                      {item.d}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>

          </div>
        </div>
      </section>
 {/* 5. HOW TO EAT (OPTIMIZED GRAPHIC MATRIX) */}
      <section className="py-24 md:py-36 bg-[#041610] text-white relative overflow-hidden">
        {/* Subtle geometric grid markers for high-end aesthetic */}
        <div className="absolute top-0 left-1/4 w-px h-full bg-white/[0.03]" />
        <div className="absolute top-0 left-2/4 w-px h-full bg-white/[0.03]" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-white/[0.03]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          {/* SIMPLIFIED DIRECT HEADLINE */}
          <div className="mb-20 border-b border-white/10 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <FadeIn direction="up">
              <span className="text-[#22c55e] text-[10px] font-black uppercase tracking-[0.4em] block mb-3">
                Daily Consumption
              </span>
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter leading-none">
                Ways To <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-[#22c55e] to-[#ec4899]">Eat Makhana</span>
              </h2>
            </FadeIn>
            <p className="text-slate-400 text-xs uppercase tracking-widest max-w-xs md:text-right font-medium leading-relaxed">
              From traditional regional recipes to modern fitness nutrition meals.
            </p>
          </div>
          
          {/* MAP-OPTIMIZED EDITORIAL IMAGE CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {[
              {
                title: <>The Classic <br />Roast</>,
                desc: "Slow roasted in pure cow ghee and rock salt for the perfect healthy, low-calorie evening snack crunch.",
                tag: "Fast Snack",
                img: roast,
                icon: <Utensils size={22} />,
                themeClass: "hover:border-[#22c55e]/50 hover:shadow-[0_0_50px_rgba(34,197,94,0.15)]",
                iconClass: "text-[#22c55e] group-hover:bg-[#22c55e]",
                titleClass: "group-hover:text-[#22c55e]",
                tagClass: "group-hover:border-[#22c55e]"
              },
              {
                title: <>Makhana <br />Kheer</>,
                desc: "Sacred festive Mithila dessert slow-cooked with full-cream milk, crushed saffron threads, and organic jaggery.",
                tag: "Traditional",
                img: kheer,
                icon: <Heart size={22} />,
                themeClass: "hover:border-[#ec4899]/50 hover:shadow-[0_0_50px_rgba(236,72,153,0.15)]",
                iconClass: "text-[#ec4899] group-hover:bg-[#ec4899]",
                titleClass: "group-hover:text-[#ec4899]",
                tagClass: "group-hover:border-[#ec4899]"
              },
              {
                title: <>Protein <br />Salads</>,
                desc: "Toss cleanly air-popped seeds into green bowls as a crunchy, gluten-free molecular alternative to bread croutons.",
                tag: "Fitness Gym",
                img: salad,
                icon: <Activity size={22} />,
                themeClass: "hover:border-[#22c55e]/50 hover:shadow-[0_0_50px_rgba(34,197,94,0.15)]",
                iconClass: "text-[#22c55e] group-hover:bg-[#22c55e]",
                titleClass: "group-hover:text-[#22c55e]",
                tagClass: "group-hover:border-[#22c55e]"
              },
              {
                title: <>Thick Curry <br />Bases</>,
                desc: "Grind seeds into a super-fine raw powder to naturally thicken rich commercial Indian gravies without starch additives.",
                tag: "Thickener",
                img: curry,
                icon: <Timer size={22} />,
                themeClass: "hover:border-[#ec4899]/50 hover:shadow-[0_0_50px_rgba(236,72,153,0.15)]",
                iconClass: "text-[#ec4899] group-hover:bg-[#ec4899]",
                titleClass: "group-hover:text-[#ec4899]",
                tagClass: "group-hover:border-[#ec4899]"
              }
            ].map((use, i) => (
              <FadeIn key={i} delay={i * 0.05} className="h-full">
                <div className={`group h-[420px] rounded-[2.5rem] border border-white/10 relative flex flex-col justify-between p-8 transition-all duration-700 overflow-hidden ${use.themeClass}`}>
                  
                  {/* Background Image Layer - True Color (No Grayscale) */}
                  <div className="absolute inset-0 z-0 overflow-hidden rounded-[2.5rem]">
                    <img 
                      src={use.img} 
                      alt={use.tag} 
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-in-out"
                    />
                    {/* Bottom to Top gradient for typography contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-90" />
                  </div>

                  {/* Top Overlay Row */}
                  <div className="relative z-10 flex justify-between items-start">
                    <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:text-white group-hover:rotate-6 transition-all duration-500 ${use.iconClass}`}>
                      {use.icon}
                    </div>
                    <span className={`text-[9px] font-black uppercase tracking-widest bg-white/5 border border-white/10 px-3 py-1 rounded-md text-slate-400 group-hover:text-white transition-colors duration-300 ${use.tagClass}`}>
                      {use.tag}
                    </span>
                  </div>

                  {/* Bottom Content Row */}
                  <div className="relative z-10">
                    <h4 className={`font-black uppercase text-2xl tracking-tight mb-2 transition-colors duration-300 ${use.titleClass}`}>
                      {use.title}
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed font-medium tracking-wide">
                      {use.desc}
                    </p>
                  </div>

                </div>
              </FadeIn>
            ))}
          </div>

        </div>
      </section>
<MakhanaHealthBenefits/>
     

    </div>
  );
};

export default MakhanaGuide;