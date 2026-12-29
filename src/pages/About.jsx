import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sprout, Globe2, Leaf, 
  Microscope, Warehouse, 
  ShieldCheck, Sparkles 
} from 'lucide-react';
import wisdom from '../assets/wisdom.webp';
import mission from '../assets/Globall stander mission.webp';
import op1 from '../assets/Operational1.webp';
import op2 from '../assets/Operational2.webp';

const FadeIn = ({ children, delay = 0, direction = 'up', fullWidth = false }) => {
  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
  };

  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        y: directions[direction].y, 
        x: directions[direction].x 
      }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.8, 
        delay: delay, 
        ease: [0.21, 0.47, 0.32, 0.98] 
      }}
      className={fullWidth ? "w-full" : ""}
    >
      {children}
    </motion.div>
  );
};

const About = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden font-sans">
      
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-5%] right-[-5%] w-[500px] h-[500px] bg-green-50/60 blur-[120px] rounded-full" />
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 max-w-[1400px] mx-auto min-h-[80vh] flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <FadeIn direction="up">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[2px] w-12 bg-[#22c55e]" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#ec4899]">Makhan Institute</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black uppercase leading-[0.95] tracking-tighter mb-8 text-slate-900">
              Defining the <br /> Global Standard for <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22c55e] to-[#ec4899]">Aquatic Superfoods</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-xl leading-relaxed font-semibold">
              Leadership Through Research, Quality, and Transparency.
            </p>
          </FadeIn>
          
          <FadeIn direction="left" delay={0.3}>
            <div className="relative">
              <img 
                src={wisdom} 
                className="rounded-[3rem] shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700 object-cover h-[500px] w-full"
                alt="Modern Agriculture Technology"
              />
              <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-xl hidden md:block border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-3 rounded-2xl text-[#22c55e]"><ShieldCheck /></div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-400">Quality Assured</p>
                    <p className="text-sm font-bold text-slate-900">Verified Traceability</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Section 1: Vision & Mission */}
      <div className='bg-gray-100'>
      <section className=" py-24 px-6 max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <FadeIn direction="right">
            <div className="relative group rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src={mission}
                alt="Vast Agricultural Fields" 
                className="w-full h-[600px] object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
            </div>
          </FadeIn>

          <div className="space-y-12">
            <FadeIn direction="left" delay={0.2}>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-slate-900 leading-none">
                Vision & <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22c55e] to-[#ec4899]">Mission</span>
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 gap-6">
              <FadeIn direction="up" delay={0.3}>
                <div className="p-8 bg-slate-50 border-l-4 border-[#22c55e] rounded-r-[2rem]">
                  <h4 className="text-xs font-black uppercase mb-2 tracking-widest text-[#22c55e]">Vision</h4>
                  <p className="text-lg font-bold text-slate-800">
                    To transform the Makhana industry into a world-class agritech ecosystem.
                  </p>
                </div>
              </FadeIn>

              <FadeIn direction="up" delay={0.4}>
                <div className="p-8 bg-slate-50 border-l-4 border-[#ec4899] rounded-r-[2rem]">
                  <h4 className="text-xs font-black uppercase mb-2 tracking-widest text-[#ec4899]">Mission</h4>
                  <p className="text-lg font-bold text-slate-800">
                    Empowering rural communities through modern food science and sustainable livelihood.
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
</div>
      {/* Section 2: Why Choose Makhan Institute? */}
      <section className="py-24 px-6 max-w-[1400px] mx-auto">
        <FadeIn direction="up">
          <div className="bg-[#041610] rounded-[3.5rem] p-8 md:p-20 relative overflow-hidden text-white">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#22c55e]/20 blur-[120px]" />
            <div className="relative z-10 grid lg:grid-cols-2 gap-16">
              <div className="space-y-8">
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic leading-none">
                  Why <br /> Choose <br /> Us?
                </h2>
              </div>
              <div className="space-y-8">
                {[
                  { t: "Direct Sourcing", d: "Located in Mithila, ensuring fresh harvest directly from farmers without middlemen." },
                  { t: "Soot Precision", d: "Using a rigorous grading system (5–7 Soot) for uniform size and crunch." },
                  { t: "Purity Guarantee", d: "100% natural processing—no chemicals, bleaching agents, or preservatives." }
                ].map((item, i) => (
                  <div key={i} className="group border-b border-white/10 pb-6">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="text-sm font-bold uppercase group-hover:text-[#22c55e] transition-colors">{item.t}</h4>
                      <span className="text-xs font-black text-white/20 italic">0{i+1}</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed uppercase tracking-wide">{item.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Section 3: Our Specialized Multidisciplinary Team */}
      <section className="py-24 px-6 max-w-[1400px] mx-auto text-center">
        <FadeIn direction="up">
          <Sparkles className="mx-auto text-[#ec4899] mb-4" size={32} />
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-20 text-slate-900">Our Specialized Multidisciplinary Team</h2>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { t: "Agronomists", s: "Training farmers in soil health, pH management, and organic pest control.", icon: <Sprout className="text-[#22c55e] mx-auto mb-4" /> },
            { t: "Food Technologists", s: "Developing innovative \"Zero-Fry\" roasting and international flavor profiles.", icon: <Microscope className="text-[#ec4899] mx-auto mb-4" /> },
            { t: "Export Consultants", s: "Helping global partners navigate trade regulations and seamless delivery.", icon: <Globe2 className="text-[#22c55e] mx-auto mb-4" /> }
          ].map((member, i) => (
            <FadeIn key={i} delay={i * 0.1} direction="up">
              <div className="group border border-slate-100 p-8 rounded-[2rem] bg-slate-50 hover:bg-white hover:shadow-xl transition-all">
                {member.icon}
                <h4 className="text-md font-black uppercase text-slate-900 mb-2">{member.t}</h4>
                <div className="h-px w-12 bg-slate-200 group-hover:bg-[#22c55e] mx-auto mb-4 transition-colors" />
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wide leading-relaxed">{member.s}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Section 4: Operational Excellence & Automation */}
      <section className="py-24 px-6 max-w-[1400px] mx-auto border-t border-slate-100">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <FadeIn direction="left">
              <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter italic leading-none text-slate-900">
                Operational <br /> Excellence
              </h2>
              
              <div className="grid grid-cols-1 gap-6 mt-8">
                <div className="flex gap-4 items-start">
                  <div className="p-2 bg-slate-50 rounded-lg text-[#ec4899]"><Warehouse size={20} /></div>
                  <div>
                    <h5 className="text-xs font-black uppercase text-slate-900">Efficiency</h5>
                    <p className="text-sm text-slate-600 font-medium">Hand-popping techniques updated with mechanical hammer technology.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2 bg-slate-50 rounded-lg text-[#22c55e]"><ShieldCheck size={20} /></div>
                  <div>
                    <h5 className="text-xs font-black uppercase text-slate-900">Hygiene</h5>
                    <p className="text-sm text-slate-600 font-medium">Stainless steel processing lines that meet ISO and HACCP standards.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2 bg-slate-50 rounded-lg text-[#ec4899]"><Globe2 size={20} /></div>
                  <div>
                    <h5 className="text-xs font-black uppercase text-slate-900">Logistics</h5>
                    <p className="text-sm text-slate-600 font-medium">Strategic supply chain management for timely bulk shipments worldwide.</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="relative order-1 lg:order-2">
            <FadeIn direction="right">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src={op1} 
                  className="rounded-3xl h-64 w-full object-cover shadow-lg border-4 border-white" 
                  alt="Industrial Storage"
                />
                <img 
                  src={op2} 
                  className="rounded-3xl h-64 w-full object-cover shadow-lg mt-12 border-4 border-white" 
                  alt="Quality Control Lab"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Section 5: Socio-Economic Impact */}
      <section className="py-24 px-6 max-w-[1400px] mx-auto border-t border-slate-100">
        <FadeIn direction="up">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-center mb-16 text-slate-900">Socio-Economic Impact</h2>
        </FadeIn>
        <div className="grid md:grid-cols-2 gap-8">
          <FadeIn direction="up" delay={0.1}>
            <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 flex items-start gap-4">
              <div className="p-3 bg-white rounded-xl text-[#22c55e] shadow-sm"><Leaf size={24} /></div>
              <div>
                <h4 className="text-md font-black uppercase text-slate-900 mb-2">Empowerment</h4>
                <p className="text-sm text-slate-600 font-medium">Supporting 5,000+ kisaan parivars with fair trade and technical education.</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 flex items-start gap-4">
              <div className="p-3 bg-white rounded-xl text-[#ec4899] shadow-sm"><Warehouse size={24} /></div>
              <div>
                <h4 className="text-md font-black uppercase text-slate-900 mb-2">Mallah Community</h4>
                <p className="text-sm text-slate-600 font-medium">Uplifting traditional harvesters by providing safety gear and modern dredging tools.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
      
      {/* Footer Padding */}
      <div className="h-20 bg-white" />

    </div>
  );
};

export default About;