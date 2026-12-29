import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Sacredorigins from '../../assets/Sacred-origins.webp'
import BornWater from '../../assets/BornWater.webp'
import Heartland from '../../assets/Heartland.webp'
import Deepwater from '../../assets/Deepwater.webp'
import Bloom from '../../assets/Bloom.webp'
import Wellness from '../../assets/Wellness.webp'
const TIMELINE_DATA = [
  {
    year: "Ancient India",
    title: "Sacred Origins",
    content:
      "Makhana has been cherished in Indian food traditions for centuries for its purity, nourishment, and naturally light nutrition profile. Rooted in traditional wellness practices, it became known as a wholesome source of balanced energy.",
    tag: "Ancient Wisdom",
    img: Sacredorigins,
    color: "#1B8102",
  },
  {
    year: "Natural Ecosystem",
    title: "Born in Water",
    content:
      "Thriving in freshwater ponds and wetland ecosystems, Makhana is deeply connected to aquatic biodiversity. Its cultivation reflects harmony between nature, water, soil, and seasonal cycles.",
    tag: "Wetland Farming",
    img: BornWater,
    color: "#FAA228",
  },
  {
    year: "Mithila Heritage",
    title: "Heartland of Makhana",
    content:
      "The fertile wetlands of Bihar—especially the Mithila region—became the center of premium Makhana cultivation, building a legacy of quality, farming wisdom, and regional pride.",
    tag: "Regional Legacy",
    img: Heartland,
    color: "#063D5B",
  },
  {
    year: "Generational Skill",
    title: "Deep Water Harvest",
    content:
      "Harvesting Makhana is one of agriculture’s most specialized crafts—requiring skilled farmers to collect seeds from pond beds under demanding conditions, preserving a tradition built on resilience and expertise.",
    tag: "Human Craft",
    img: Deepwater,
    color: "#1B8102",
  },
  {
    year: "Traditional Processing",
    title: "From Seed to Bloom",
    content:
      "From drying and roasting to popping and grading, raw seeds transform into the light, crunchy form loved worldwide. Every stage reflects craftsmanship, precision, and generations of processing knowledge.",
    tag: "Value Creation",
    img: Bloom,
    color: "#FAA228",
  },
  {
    year: "Present & Future",
    title: "Wellness for the World",
    content:
      "Today, Makhana is redefining healthy snacking—combining clean nutrition, sustainable farming, premium processing, and global export opportunity for the wellness economy.",
    tag: "Future Ready",
    img: Wellness,
    color: "#1B8102",
    isDark: true,
  },
];

const HeritageRoadmap = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.3, 0.6, 0.9],
    ["#ffffff", "#f0fdf4", "#fdf2f8", "#0a0a0a"]
  );

  const ballY = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <motion.section
      ref={containerRef}
      style={{ backgroundColor: bgColor }}
      className="relative w-full transition-colors duration-700 overflow-visible min-h-[400vh]"
    >
      {/* Header */}
      <div className="pt-32 md:pt-40 px-6 max-w-7xl mx-auto text-center md:text-left mb-20 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl md:text-[8vw] font-black uppercase tracking-tighter leading-[0.8] italic text-slate-900"
        >
          The Legacy of <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22c55e] to-[#ec4899]">Makhana</span>
        </motion.h2>
      </div>

      {/* Progress line */}
      <div className="absolute left-4 md:left-1/2 top-[450px] bottom-40 w-[2px] md:w-[4px] md:-translate-x-1/2 z-20">
        <div className="w-full h-full bg-slate-200/40 rounded-full overflow-hidden">
          <motion.div
            style={{ scaleY: smoothProgress, originY: 0 }}
            className="w-full h-full bg-gradient-to-b from-[#1B8102] via-[#FAA228] to-[#1B8102]"
          />
        </div>

        {/* Ball */}
        <motion.div
          style={{ top: ballY }}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12 z-30"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
            className="w-full h-full bg-white rounded-full border-2 md:border-4 border-slate-100 shadow-xl flex items-center justify-center overflow-hidden"
          >
            <div className="absolute top-2 left-2 w-2 h-2 md:w-3 md:h-3 bg-slate-100 rounded-full opacity-60" />
          </motion.div>

          <div className="absolute inset-0 bg-[#FAA228]/20 blur-lg rounded-full scale-150 -z-10" />
        </motion.div>
      </div>

      {/* Timeline */}
      <div className="max-w-7xl mx-auto px-10 md:px-6 relative z-10">
        <div className="space-y-[60vh] md:space-y-[80vh] pb-60">
          {TIMELINE_DATA.map((item, index) => (
            <TimelineRow
              key={item.title}
              {...item}
              isLeft={index % 2 === 0}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
};

const TimelineRow = ({
  year,
  title,
  content,
  tag,
  img,
  color,
  isLeft,
  isDark,
}) => {
  return (
    <div
      className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 lg:gap-32 ${
        isLeft ? "" : "md:flex-row-reverse"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ margin: "-150px", once: true }}
        className="w-full md:w-1/2"
      >
        <span
          style={{ color }}
          className="font-black text-lg md:text-xl mb-4 block tracking-widest"
        >
          [{year}]
        </span>

        <h3
          className={`text-5xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-6 ${
            isDark ? "text-white" : "text-black"
          }`}
        >
          {title}
        </h3>

        <p
          className={`text-lg md:text-xl font-medium leading-relaxed mb-8 ${
            isDark ? "text-slate-400" : "text-slate-600"
          }`}
        >
          {content}
        </p>

        <div
          className="px-6 py-2 border-2 inline-block font-black uppercase text-[10px] md:text-xs tracking-widest"
          style={{
            borderColor: isDark
              ? "rgba(255,255,255,0.3)"
              : "rgba(0,0,0,0.1)",
            color: isDark ? "white" : "black",
          }}
        >
          {tag}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ margin: "-150px", once: true }}
        className="w-full md:w-1/2"
      >
        <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-[2rem] md:rounded-[3rem] overflow-hidden border-[8px] md:border-[12px] border-white shadow-2xl">
          <img
            src={img}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default HeritageRoadmap;