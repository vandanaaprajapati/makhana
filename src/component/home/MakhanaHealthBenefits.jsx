import React from 'react';
import { 
  Activity, 
  Sparkles, 
  Heart, 
  ShieldAlert, 
  Zap, 
  Brain,
  Binary
} from 'lucide-react';
import { FadeIn } from '../../constants/FadeIn.jsx';
import mk from '../../assets/wisdom.webp';

const MakhanaHealthBenefits = () => {
  const compactMetrics = [
    {
      id: "SYS_01",
      title: "Sugar & Diabetes Control",
      desc: "Low Glycemic Index (GI < 50) releases energy slowly, preventing sudden blood sugar spikes. Highly safe for diabetic daily diets.",
      val: "< 50 GI",
      icon: <Activity size={18} />,
      borderClass: "hover:border-[#22c55e]/40 hover:shadow-[0_0_30px_rgba(34,197,94,0.08)]",
      textClass: "text-[#22c55e]",
      graphPath: "M 0 20 Q 20 5, 40 25 T 80 15 T 120 20"
    },
    {
      id: "SYS_02",
      title: "Anti-Aging & Skin Renewal",
      desc: "Packed with natural Kaempferol antioxidants that fight cell damage, repair skin layers, and reduce internal inflammation.",
      val: "Kaempferol+",
      icon: <Sparkles size={18} />,
      borderClass: "hover:border-[#ec4899]/40 hover:shadow-[0_0_30px_rgba(236,72,153,0.08)]",
      textClass: "text-[#ec4899]",
      graphPath: "M 0 10 Q 30 28, 60 12 T 120 5"
    },
    {
      id: "SYS_03",
      title: "Healthy Heart Rhythm",
      desc: "High Magnesium and low Sodium combination keeps your blood pressure stable and protects your overall cardiac health.",
      val: "High Magnesium",
      icon: <Heart size={18} />,
      borderClass: "hover:border-[#22c55e]/40 hover:shadow-[0_0_30px_rgba(34,197,94,0.08)]",
      textClass: "text-[#22c55e]",
      graphPath: "M 0 25 Q 25 5, 50 25 T 100 15 T 120 22"
    },
    {
      id: "DATA_04",
      title: "Kidney Detox & Cleansing",
      desc: "Acts as a natural flush system to eliminate harmful body toxins easily while keeping your blood vessels clean and flexible.",
      val: "Natural Detox",
      icon: <ShieldAlert size={18} />,
      borderClass: "hover:border-[#ec4899]/40 hover:shadow-[0_0_30px_rgba(236,72,153,0.08)]",
      textClass: "text-[#ec4899]",
      graphPath: "M 0 15 Q 40 5, 80 25 T 120 10"
    },
    {
      id: "DATA_05",
      title: "Pure Plant Protein base",
      desc: "Contains 9.7g clean plant protein with all 9 essential amino acids. 100% gluten-free and zero-cholesterol for muscle recovery.",
      val: "9.7g Protein",
      icon: <Zap size={18} />,
      borderClass: "hover:border-[#22c55e]/40 hover:shadow-[0_0_30px_rgba(34,197,94,0.08)]",
      textClass: "text-[#22c55e]",
      graphPath: "M 0 28 Q 30 10, 60 20 T 120 8"
    },
    {
      id: "SYS_06",
      title: "Stress Relief & Calm Sleep",
      desc: "Nutrient-dense Ayurvedic Sattvic food that naturally lowers stress hormones (cortisol), calming nerves for deeper sleep cycles.",
      val: "Cortisol Down",
      icon: <Brain size={18} />,
      borderClass: "hover:border-[#ec4899]/40 hover:shadow-[0_0_30px_rgba(236,72,153,0.08)]",
      textClass: "text-[#ec4899]",
      graphPath: "M 0 20 Q 20 25, 50 10 T 100 18 T 120 12"
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-zinc-950 text-white relative overflow-hidden font-sans antialiased">
      
      {/* BACKGROUND IMAGE - Fixed Variable Parsing */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none opacity-10">
        <img 
          src={mk} 
          alt="Mithila Ecology Backdrop" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-transparent to-zinc-950" />
      </div>

      {/* Industrial Grid Mesh */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none select-none z-10">
        <div className="w-full h-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-20">
        
        {/* COMPACT HEADLINE LAYER */}
        <div className="mb-14 border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <FadeIn direction="up">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded border border-white/10 text-[#22c55e] text-[9px] font-black uppercase tracking-widest bg-white/[0.01] mb-3">
              <Binary size={10} className="animate-pulse" /> LABORATORY PROFILE // HEALTH INDEX
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-none">
              HEALTH <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-[#22c55e] to-[#ec4899]">BENEFITS</span>
            </h2>
          </FadeIn>
          <p className="text-zinc-500 text-xs tracking-wider max-w-xs md:text-right font-medium leading-relaxed">
            Simple verified scientific parameters and laboratory profiles of organic Makhana.
          </p>
        </div>

        {/* STREAMLINED COMPACT GRID ROW PANELS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
          {compactMetrics.map((item, i) => (
            <FadeIn key={i} delay={i * 0.04} direction="up">
              <div className={`group bg-zinc-900/30 border border-white/5 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 transition-all duration-300 relative overflow-hidden min-h-[120px] ${item.borderClass}`}>
                
                {/* Left Side: Description */}
                <div className="flex items-start gap-4 flex-grow max-w-xl">
                  <div className={`w-9 h-9 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-white group-hover:text-black ${item.textClass}`}>
                    {item.icon}
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-base font-black uppercase tracking-tight text-white group-hover:text-white/90 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed font-light max-w-sm tracking-wide">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Right Side: Graph Line & Badge */}
                <div className="flex sm:flex-col justify-between sm:justify-center items-center sm:items-end w-full sm:w-auto border-t sm:border-t-0 border-white/5 pt-3 sm:pt-0 flex-shrink-0 sm:min-w-[140px] gap-2">
                  
                  <div className="w-28 h-8 opacity-40 group-hover:opacity-100 transition-opacity duration-500 hidden sm:block">
                    <svg className="w-full h-full overflow-visible" viewBox="0 0 120 30">
                      <path
                        d={item.graphPath}
                        fill="none"
                        className={`stroke-current ${item.textClass}`}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded bg-white/[0.02] border border-white/5 shadow-inner ${item.textClass}`}>
                    {item.val}
                  </span>
                </div>

              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
};

export default MakhanaHealthBenefits;