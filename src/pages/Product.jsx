import React, { useState, useEffect } from 'react';
import { FadeIn } from '../constants/FadeIn.jsx';
import { 
  Trophy, Droplets, Wheat, Star,
  ChevronRight, ShieldCheck, Grid, ArrowUpRight
} from 'lucide-react';
import soot from '../assets/6soot.webp'
const IndustrialEcosystem = () => {
  const [activeTab, setActiveTab] = useState('all-products');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['all-products', 'jumbo-phool', 'classic-phool', 'raw-guri', 'makhana-flour'];
      const current = sections.find(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top >= -100 && rect.top <= 400;
        }
        return false;
      });
      if (current) setActiveTab(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#f9fafb] text-black font-sans selection:bg-pink-500 selection:text-white antialiased">
      <div className="flex flex-col lg:flex-row min-h-screen relative">
        
        {/* --- STICKY SIDE-NAV --- */}
        <aside className="w-full lg:w-[340px] flex-shrink-0 z-40 px-4 sm:px-6 lg:py-20 py-6 border-b lg:border-b-0 lg:border-r border-gray-100 bg-black text-white sticky top-0 lg:h-screen lg:overflow-y-auto">
          <div className="lg:sticky lg:top-28 space-y-6 lg:space-y-10">
            <FadeIn direction="right">
              <div className="mb-4 lg:mb-8 px-2">
                <span className="text-pink-500 font-black text-xs uppercase tracking-widest italic block">Makhana Institute</span>
                <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mt-1">Product Grid Gallery</h2>
              </div>
              <nav className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 pb-3 lg:pb-0 scrollbar-none">
                {[
                  { id: 'all-products', label: 'Commercial Portfolio', icon: <Grid size={18}/> },
                  { id: 'jumbo-phool', label: 'Premium Jumbo (6+ Soot)', icon: <Trophy size={18}/> },
                  { id: 'classic-phool', label: 'Classic Grade (5 Soot)', icon: <Star size={18}/> },
                  { id: 'raw-guri', label: 'Raw Black Guri Seeds', icon: <Droplets size={18}/> },
                  { id: 'makhana-flour', label: '100-Mesh Starch Flour', icon: <Wheat size={18}/> },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}
                    className={`flex-shrink-0 lg:w-full flex items-center justify-between p-3 lg:p-5 rounded-xl lg:rounded-2xl transition-all duration-500 group ${
                      activeTab === item.id 
                      ? 'bg-pink-600 text-white shadow-lg shadow-pink-600/20 lg:scale-[1.02]' 
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3 lg:gap-4">
                      <span className={activeTab === item.id ? 'text-white' : 'group-hover:text-pink-500'}>{item.icon}</span>
                      <span className="text-[11px] lg:text-xs font-bold uppercase tracking-tight italic whitespace-nowrap">{item.label}</span>
                    </div>
                    <ChevronRight size={14} className={`hidden lg:block transition-all duration-300 ${activeTab === item.id ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}`} />
                  </button>
                ))}
              </nav>
            </FadeIn>

            <div className="hidden lg:block">
              <FadeIn direction="up" delay={0.3}>
                <div className="p-8 bg-neutral-900 rounded-[2.5rem] border border-neutral-800 text-white overflow-hidden relative group">
                  <div className="relative z-10">
                    <p className="text-[10px] font-bold text-pink-500 uppercase tracking-widest mb-2">Visual Vault</p>
                    <p className="text-sm text-gray-300 leading-relaxed font-medium italic">High-resolution commercial stock catalog for verification metrics.</p>
                  </div>
                  <ShieldCheck size={120} className="absolute -bottom-6 -right-6 text-pink-500/10 group-hover:scale-125 transition-transform duration-1000" />
                </div>
              </FadeIn>
            </div>
          </div>
        </aside>

        {/* --- MAIN CONTENT AREA: IMAGE HEAVY MULTI-GRID --- */}
        <main className="flex-1 overflow-hidden w-full bg-white px-4 sm:px-8 lg:px-16 py-12 lg:py-20 space-y-32">
          
          {/* CATALOG HEADER */}
          <section id="all-products" className="scroll-mt-24">
            <FadeIn direction="up">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="text-pink-600 font-bold uppercase text-[10px] tracking-[0.4em] italic block">Verified Product Offerings</span>
                </div>
                <h1 className="text-5xl sm:text-7xl font-black italic tracking-tighter uppercase leading-none">Commercial <br /> Product Suite</h1>
                <p className="text-base text-gray-500 leading-relaxed font-medium italic mt-4">
                  A comprehensive visual breakdown of our wholesale makhana inventory tiers. Click or browse individual sizing parameters below.
                </p>
              </div>
            </FadeIn>
          </section>

          {/* TYPE 1: PREMIUM JUMBO PHOOL (MULTIPLE IMAGES FRAME) */}
          <section id="jumbo-phool" className="scroll-mt-24">
            <FadeIn direction="up">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                
                {/* Product Meta Card */}
                <div className="lg:col-span-4 bg-black text-white p-8 rounded-[2.5rem] flex flex-col justify-between border border-neutral-900">
                  <div>
                    <span className="text-pink-500 text-[10px] font-black tracking-widest uppercase italic block mb-1">01 // Premium Export Line</span>
                    <h3 className="text-3xl font-black italic uppercase tracking-tighter leading-tight mb-3">Premium Jumbo <br /> (6+ Soot)</h3>
                    <p className="text-xs text-gray-400 font-medium leading-relaxed italic">
                      Large snow-white puffs (20mm+ diameter) hand-sorted for premium global retail snack buyers.
                    </p>
                  </div>
                  <div className="pt-4 mt-8 border-t border-neutral-800 text-[10px] font-black text-gray-500 uppercase tracking-widest flex justify-between items-center">
                    <span>Ivory Finish // 0% Bleach</span>
                    <span className="text-pink-500"><Trophy size={12} /></span>
                  </div>
                </div>
                
                {/* Dynamically Expandable Image Sub-Grid */}
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {/* Image 1 (Large Anchor Box) */}
                  <div className="sm:col-span-2 bg-gray-50 rounded-[2rem] overflow-hidden min-h-[250px] border border-gray-100 group relative">
                    <img src={soot} className="absolute inset-0 w-full h-full object-cover  transition-all duration-700 group-hover:scale-102" alt="Jumbo Spec 1" />
                    <div className="absolute top-4 right-4 bg-black/50 p-2 rounded-full text-white"><ArrowUpRight size={14} /></div>
                  </div>
                  {/* Image 2 */}
                  <div className="bg-gray-50 rounded-[2rem] overflow-hidden min-h-[250px] border border-gray-100 group relative">
                    <img src={soot} className="absolute inset-0 w-full h-full object-cover  transition-all duration-700 group-hover:scale-105" alt="Jumbo Spec 2" />
                  </div>
                  {/* Add more image divs down here seamlessly as needed */}
                  <div className="bg-gray-50 rounded-[2rem] overflow-hidden min-h-[250px] border border-gray-100 group relative">
                    <img src={soot} className="absolute inset-0 w-full h-full object-cover  transition-all duration-700 group-hover:scale-105" alt="Jumbo Spec 3" />
                  </div>
                  <div className="bg-gray-50 rounded-[2rem] overflow-hidden min-h-[250px] border border-gray-100 group relative">
                    <img src={soot} className="absolute inset-0 w-full h-full object-cover  transition-all duration-700 group-hover:scale-105" alt="Jumbo Spec 4" />
                  </div>
                </div>

              </div>
            </FadeIn>
          </section>

          {/* TYPE 2: CLASSIC GRADED PHOOL */}
          <section id="classic-phool" className="scroll-mt-24">
            <FadeIn direction="up">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                
                {/* Flexible Image Sub-Grid */}
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 order-2 lg:order-1">
                  <div className="bg-gray-50 rounded-[2rem] overflow-hidden min-h-[250px] border border-gray-100 group relative">
                    <img src={soot} className="absolute inset-0 w-full h-full object-cover  transition-all duration-700 group-hover:scale-105" alt="Classic Spec 1" />
                  </div>
                  <div className="sm:col-span-2 bg-gray-50 rounded-[2rem] overflow-hidden min-h-[250px] border border-gray-100 group relative">
                    <img src={soot} className="absolute inset-0 w-full h-full object-cover  transition-all duration-700 group-hover:scale-102" alt="Classic Spec 2" />
                  </div>
                  <div className="bg-gray-50 rounded-[2rem] overflow-hidden min-h-[250px] border border-gray-100 group relative">
                    <img src={soot} className="absolute inset-0 w-full h-full object-cover  transition-all duration-700 group-hover:scale-105" alt="Classic Spec 3" />
                  </div>
                  <div className="bg-gray-50 rounded-[2rem] overflow-hidden min-h-[250px] border border-gray-100 group relative">
                    <img src={soot} className="absolute inset-0 w-full h-full object-cover  transition-all duration-700 group-hover:scale-105" alt="Classic Spec 4" />
                  </div>
                </div>

                {/* Product Meta Card */}
                <div className="lg:col-span-4 bg-gray-50 border border-gray-200/60 p-8 rounded-[2.5rem] flex flex-col justify-between order-1 lg:order-2">
                  <div>
                    <span className="text-gray-400 text-[10px] font-black tracking-widest uppercase italic block mb-1">02 // Industrial Standard</span>
                    <h3 className="text-3xl font-black italic uppercase tracking-tighter leading-tight mb-3 text-black">Classic Uniform <br /> (5 Soot)</h3>
                    <p className="text-xs text-gray-500 font-medium leading-relaxed italic">
                      Calibrated perfectly across sorting sieves to secure seamless configuration in massive high-speed roasting lines.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-gray-200 text-[10px] font-bold uppercase tracking-widest text-neutral-800 flex justify-between items-center">
                    <span>Breakage &lt; 3% // Uniform Grid</span>
                    <Star size={12} className="text-black" />
                  </div>
                </div>

              </div>
            </FadeIn>
          </section>

          {/* TYPE 3: RAW BLACK GURI SEEDS (GREEN ECO ACCENT FRAME) */}
          <section id="raw-guri" className="scroll-mt-24">
            <FadeIn direction="up">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                
                {/* Product Meta Card */}
                <div className="lg:col-span-4 bg-emerald-950 text-white p-8 rounded-[2.5rem] flex flex-col justify-between border border-emerald-900">
                  <div>
                    <span className="text-emerald-400 text-[10px] font-black tracking-widest uppercase italic block mb-1">03 // Field Core Material</span>
                    <h3 className="text-3xl font-black italic uppercase tracking-tighter leading-tight mb-3">Raw Black <br /> Guri Seeds</h3>
                    <p className="text-xs text-emerald-100/70 font-medium leading-relaxed italic">
                      Freshly collected black seed pods completely cleaned of organic jackets, moisture locked for external popping lines.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-emerald-900 text-[10px] font-bold uppercase tracking-widest text-emerald-400 flex justify-between items-center">
                    <span>Mithila Crop Inventory</span>
                    <Droplets size={12} />
                  </div>
                </div>

                {/* Flexible Image Sub-Grid */}
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-[2rem] overflow-hidden min-h-[250px] border border-gray-100 group relative">
                    <img src={soot} className="absolute inset-0 w-full h-full object-cover  opacity-70 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105" alt="Guri Spec 1" />
                  </div>
                  <div className="bg-gray-50 rounded-[2rem] overflow-hidden min-h-[250px] border border-gray-100 group relative">
                    <img src={soot} className="absolute inset-0 w-full h-full object-cover  opacity-70 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105" alt="Guri Spec 2" />
                  </div>
                  <div className="sm:col-span-2 md:col-span-1 bg-gray-50 rounded-[2rem] overflow-hidden min-h-[250px] border border-gray-100 group relative">
                    <img src={soot} className="absolute inset-0 w-full h-full object-cover  opacity-70 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105" alt="Guri Spec 3" />
                  </div>
                </div>

              </div>
            </FadeIn>
          </section>

          {/* TYPE 4: PURE STARCH FLOUR */}
          <section id="makhana-flour" className="scroll-mt-24">
            <FadeIn direction="up">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                
                {/* Flexible Image Sub-Grid */}
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 order-2 lg:order-1">
                  <div className="sm:col-span-2 bg-gray-50 rounded-[2rem] overflow-hidden min-h-[250px] border border-gray-100 group relative">
                    <img src={soot} className="absolute inset-0 w-full h-full object-cover  transition-all duration-700 group-hover:scale-102" alt="Flour Spec 1" />
                  </div>
                  <div className="bg-gray-50 rounded-[2rem] overflow-hidden min-h-[250px] border border-gray-100 group relative">
                    <img src={soot} className="absolute inset-0 w-full h-full object-cover  transition-all duration-700 group-hover:scale-105" alt="Flour Spec 2" />
                  </div>
                </div>

                {/* Product Meta Card */}
                <div className="lg:col-span-4 bg-gray-50 border border-gray-200/60 p-8 rounded-[2.5rem] flex flex-col justify-between order-1 lg:order-2">
                  <div>
                    <span className="text-gray-400 text-[10px] font-black tracking-widest uppercase italic block mb-1">04 // Milled Fine Derivative</span>
                    <h3 className="text-3xl font-black italic uppercase tracking-tighter leading-tight mb-3 text-black">100-Mesh Fine Aquatic Flour</h3>
                    <p className="text-xs text-gray-500 font-medium leading-relaxed italic">
                      Pulverized cleanly from internal broken processing lots. Delivers an allergen-free starch core loaded with complex amino acids.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-gray-200 text-[10px] font-bold uppercase tracking-widest text-emerald-600 flex justify-between items-center">
                    <span>Gluten-Free Certified</span>
                    <Wheat size={12} />
                  </div>
                </div>

              </div>
            </FadeIn>
          </section>

          {/* PRIVATE COMMITTED B2B ORDER ELEMENT */}
          <FadeIn direction="up">
            <div className="bg-black text-white rounded-[2.5rem] sm:rounded-[3.5rem] p-8 sm:p-12 text-center border border-neutral-950 max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-600/10 to-transparent pointer-events-none"></div>
              <h4 className="text-3xl sm:text-4xl font-black italic mb-3 uppercase tracking-tighter relative z-10">Secure Your Batch Sourcing</h4>
              <p className="text-xs text-gray-400 font-medium mb-8 max-w-md mx-auto italic leading-relaxed relative z-10">
                Need customized sizing parameters, specific moisture analysis sheets, or logistics container freight optimization quotes?
              </p>
              <button className="bg-pink-600 text-white px-8 py-5 rounded-full font-black uppercase text-xs tracking-widest hover:bg-pink-500 hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-pink-600/30 relative z-10">
                Contact Our Sourcing Experts
              </button>
            </div>
          </FadeIn>

        </main>
      </div>
    </div>
  );
};

export default IndustrialEcosystem;