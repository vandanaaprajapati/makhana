import React from 'react'
import MakhanaHero from '../component/home/MakhanaHero'
import { FadeIn } from '../constants/FadeIn.jsx';
import { Microscope, Globe, Zap, ArrowRight, ShieldCheck, Droplets, FlaskConical, Leaf, Sprout, Warehouse, Factory } from 'lucide-react';
import Revolutionizing from '../assets/Revolutionizing-Cultivation.webp'
import zerowaste from '../assets/zero waste comp.webp'

const Home = () => {
  return (
    <div className="selection:bg-[#0A3D2E] selection:text-[#22c55e] overflow-x-hidden">
      <MakhanaHero />

      {/* SECTION 4: THE FIELD SYSTEM BREAKTHROUGH - Focused on Innovation */}
      <section className="relative py-16 md:py-24 bg-[#FCFBFA] overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#ec4899]/[0.10] rounded-l-[5rem] md:rounded-l-[10rem] pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
            
            {/* Content Side */}
            <div className="w-full lg:w-5/12 order-2 lg:order-1">
              <FadeIn direction="right">
                <div className="inline-block px-4 py-1 rounded-full bg-[#22c55e]/10 text-[#ec4899] text-[10px] font-bold tracking-[0.3em] uppercase mb-6">
                  Agritech Revolution
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#0A3D2E] leading-tight mb-6">
                  Field System: <br />
                  <span className="font-serif italic font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#22c55e] to-[#ec4899]">The Yield Breakthrough</span>
                </h2>
                <p className="text-md font-bold text-[#0A3D2E] uppercase tracking-widest mb-4">Bridging Tradition with High-Performance Tech</p>
                <p className="text-base md:text-lg text-gray-500 font-light leading-relaxed mb-8 md:mb-12">
                  Traditional pond farming is limited. We promote <strong>"Field Systems"</strong> where Makhana grows in 20-30 cm of water, similar to rice. This model reduces water usage by <strong>40%</strong> and harvesting labor by <strong>50%</strong>, allowing scalability across non-traditional regions.
                </p>

                <div className="grid grid-cols-1 gap-4 md:gap-6">
                  {[
                    { icon: <Droplets size={18} />, title: "Precision Water Engineering", text: "Expert management of stagnant water ecosystems for peak seed development." },
                    { icon: <Sprout size={18} />, title: "Varietal Purity", text: "Selection of high-grade, resilient seeds that naturally resist local pests." },
                    { icon: <Zap size={18} />, title: "Harvest Automation", text: "Specialized tools designed to eliminate manual intensity during collection." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 group">
                      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#22c55e] group-hover:bg-[#22c55e] group-hover:text-white transition-all">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm md:text-base text-[#0A3D2E]">{item.title}</h4>
                        <p className="text-xs md:text-sm text-gray-400 leading-tight">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>

            <div className="w-full lg:w-7/12 order-1 lg:order-2">
               <img src={Revolutionizing} alt="Makhana Field System" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: INFRASTRUCTURE - The 10x Efficiency */}
      <section className="relative mt-12 md:mt-16 bg-[#0A3D2E] rounded-t-[3rem] md:rounded-t-[4rem] pt-20 pb-20 md:pt-32 md:pb-32">
          {/* Bihar Origin Watermark */}
          <div className="absolute -top-12 md:-top-24 left-0 w-full text-center pointer-events-none select-none z-0">
            <h1 className="text-[15vw] md:text-[18vw] font-black leading-none tracking-tighter text-white opacity-[0.05] whitespace-nowrap">
              BIHAR
            </h1>
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-3xl mb-16 md:mb-20">
              <h2 className="text-white text-4xl md:text-5xl lg:text-7xl font-bold font-serif leading-tight">
                World-Class <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22c55e] to-[#ec4899] italic font-light">Infrastructure</span>
              </h2>
              <p className="text-[#22c55e] uppercase tracking-widest text-xs font-bold mt-4 italic">
                From Bihar’s Soil to Global Shelves
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: <Factory size={24}/>, t: "Automated Popping", d: "Replaces manual roasting with 10x efficiency and 100% untouched hygiene standards." },
                { icon: <Warehouse size={24}/>, t: "Climate Control", d: "Advanced warehousing that blocks humidity to ensure a consistent 12-month shelf life." },
                { icon: <Microscope size={24}/>, t: "R&D Innovation Lab", d: "Dedicated space for testing eco-friendly packaging and resilient new seed strains." }
              ].map((item, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 p-8 md:p-10 hover:bg-[#22c55e] group transition-all duration-500 rounded-3xl">
                  <div className="text-[#22c55e] group-hover:text-white mb-6 transition-colors">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#0A3D2E] transition-colors leading-tight">
                    {item.t}
                  </h3>
                  <p className="text-sm text-gray-400 group-hover:text-[#0A3D2E]/80 transition-colors leading-relaxed">
                    {item.d}
                  </p>
                </div>
              ))}
            </div>
          </div>
      </section>

      {/* SECTION 6: SUSTAINABILITY - Zero Waste Narrative */}
      <section className="py-10 md:py-16 bg-[#FCFBFA]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 relative group">
              <FadeIn direction="right">
                <div className="relative h-[400px] md:h-[550px] rounded-[3rem] overflow-hidden shadow-2xl">
                  <img 
                    src={zerowaste} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                    alt="Sustainable Farming" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A3D2E] via-transparent to-transparent" />
                  <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#22c55e] mb-2">The Charter</p>
                    <p className="text-sm italic opacity-90">Rooted in Bihar, Engineered for the Planet.</p>
                  </div>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-7">
              <FadeIn direction="left">
                <span className="text-[#22c55e] font-black tracking-[0.4em] uppercase text-[10px] mb-6 inline-block">Sustainability Charter</span>
                <h2 className="text-4xl md:text-6xl font-light text-[#0A3D2E] leading-tight mb-8">
                  Zero-Waste <br />
                  <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-[#22c55e] to-[#ec4899]">Methodologies.</span>
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 hover:shadow-lg transition-all">
                    <Leaf className="text-[#22c55e] mb-4" />
                    <h4 className="text-[#0A3D2E] font-bold text-lg mb-2">Shell Valorization</h4>
                    <p className="text-gray-400 text-sm">Converting waste shells into organic manure and high-protein poultry feed.</p>
                  </div>
                  <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 hover:shadow-lg transition-all">
                    <Droplets className="text-[#22c55e] mb-4" />
                    <h4 className="text-[#0A3D2E] font-bold text-lg mb-2">Soil Health</h4>
                    <p className="text-gray-400 text-sm">Field-based methods that prevent erosion and groundwater depletion.</p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: GLOBAL COMPLIANCE */}
      <section className="py-10 md:py-16 bg-white border-t border-gray-50">
        <div className="container mx-auto px-4 md:px-6 text-center lg:text-left">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <FadeIn direction="right">
                <h2 className="text-4xl md:text-6xl font-black text-[#0A3D2E] leading-tight mb-6">
                  Global <br /> <span className="font-serif italic font-light text-transparent bg-clip-text bg-gradient-to-r from-[#22c55e] to-[#ec4899]">Intelligence.</span>
                </h2>
                <p className="text-gray-500 text-lg font-light leading-relaxed mb-8">
                  Strategically rooted in <strong>Mithila, Bihar</strong>—the heartland of 90% of the world's Makhana. We facilitate setups that exceed international safety benchmarks for North America, Europe, and Asia.
                </p>
                <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                   {['FSSAI', 'Organic Certified', 'Global GAP', 'ISO 22000'].map((cert) => (
                     <span key={cert} className="px-4 py-2 bg-slate-50 rounded-lg text-[10px] font-black text-[#0A3D2E] border border-slate-100">
                       {cert}
                     </span>
                   ))}
                </div>
              </FadeIn>
            </div>
            <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
               <div className="bg-[#F8F7F4] p-10 rounded-[3rem] text-left">
                  <Globe className="text-[#22c55e] mb-6" />
                  <h4 className="font-bold text-xl mb-4 text-[#0A3D2E]">Export Ready</h4>
                  <p className="text-sm text-gray-400">Logistics and infrastructure optimized for international supply chains.</p>
               </div>
               <div className="bg-[#0A3D2E] p-10 rounded-[3rem] text-left text-white">
                  <ShieldCheck className="text-[#22c55e] mb-6" />
                  <h4 className="font-bold text-xl mb-4">Hygiene First</h4>
                  <p className="text-sm text-white/50">Fully automated systems designed to eliminate human touchpoints.</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn direction="up">
            <div className="bg-[#0A3D2E] rounded-[3rem] md:rounded-full p-8 md:p-12 flex flex-col md:flex-row items-center justify-between text-white shadow-2xl">
              <div className="mb-8 md:mb-0 text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-light mb-2">Ready to scale your <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-[#22c55e] to-[#ec4899]">Agri-Business?</span></h2>
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-bold">Scaling Farmers, Investors, and Food Brands Globally</p>
              </div>
              <button className="px-10 py-5 bg-white text-[#0A3D2E] rounded-full font-black text-sm hover:bg-[#22c55e] hover:text-white transition-all">
                CONSULT OUR EXPERTS
              </button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}

export default Home;