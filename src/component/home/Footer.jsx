import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaFacebookF, FaLeaf, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaArrowUp } from 'react-icons/fa';
import logo from '../../assets/logo.webp';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#041610] text-white pt-12 pb-6 overflow-hidden">
      
      {/* --- UNIQUE ADDITION: SLIM MARQUEE --- */}
      <div className="absolute top-0 left-0 w-full bg-white/[0.02] py-2 border-b border-white/5 overflow-hidden whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          className="flex gap-20 text-[10px] font-black uppercase tracking-[5px] text-white/10"
        >
          {Array(10).fill("A Precision Grow • Hand-Picked Foxnuts • Nature's Best Snack •").map((text, i) => (
            <span key={i}>{text}</span>
          ))}
        </motion.div>
      </div>

      {/* Background Decorative Glows */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#72B227]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-[#FFB6C1]/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-8 relative z-10 pt-8">
        
        {/* --- MAIN GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-white/5 pb-10">
          
          {/* 1. Brand Section */}
          <div className="md:col-span-4 space-y-6">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="w-[180px] bg-white p-2 rounded-2xl shadow-xl cursor-pointer"
            >
              <img src={logo} alt="A Precision Grow" className="w-full h-auto object-contain" />
            </motion.div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs font-light">
              Crafting premium quality foxnuts with precision and care. 
              Experience the crunch of <span className="text-[#FFB6C1] font-medium">pure nutrition</span> in every bite.
            </p>
            <div className="flex gap-4">
              {[<FaInstagram />, <FaFacebookF />].map((icon, i) => (
                <motion.a 
                  key={i} 
                  whileHover={{ y: -3, color: '#72B227', backgroundColor: 'rgba(114, 178, 39, 0.1)' }} 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 border border-white/10 transition-all"
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* 2. Contact Details */}
          <div className="md:col-span-5 space-y-6">
            <h4 className="text-[#72B227] text-xs font-bold uppercase tracking-[3px] flex items-center gap-2">
              <span className="w-2 h-2 bg-[#72B227] rounded-full animate-pulse" />
              Get In Touch
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-4">
                <a href="tel:18008897311" className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#FFB6C1] group-hover:bg-[#FFB6C1] group-hover:text-[#041610] transition-all">
                    <FaPhoneAlt size={12}/>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] text-white/30 uppercase tracking-tighter">Phone</span>
                    <span className="text-sm text-white/70 group-hover:text-white transition-colors">+91 80972 83444</span>
                  </div>
                </a>
                <a href="mailto:info@aprecisiongrow.com" className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#FFB6C1] group-hover:bg-[#FFB6C1] group-hover:text-[#041610] transition-all">
                    <FaEnvelope size={12}/>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] text-white/30 uppercase tracking-tighter">Email Us</span>
                    <span className="text-sm text-white/70 group-hover:text-white transition-colors">info@makhanainstitute.com</span>
                  </div>
                </a>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#72B227]">
                  <FaMapMarkerAlt size={14}/>
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] text-white/30 uppercase tracking-tighter">Office</span>
                  <p className="text-xs text-white/50 leading-relaxed">
                    Unit No 22, Building No. 2(A3), Sector 1, Millennium Business Park, Mahape, Navi Mumbai, 400710.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Quick Nav */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="text-[#FFB6C1] text-xs font-bold uppercase tracking-[3px]">Quick Links</h4>
            <ul className="space-y-3">
              {['Products', 'Benefits', 'Our Story', 'Terms'].map(link => (
                <li key={link}>
                  <a href="#" className="text-xs text-white/40 hover:text-[#72B227] transition-all flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-[#72B227] group-hover:w-3 transition-all" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* --- BOTTOM ROW --- */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6 relative">
          <div className="flex items-center gap-2">
            <FaLeaf className="text-[#72B227] animate-pulse" />
            <p className="text-[10px] text-white/20 font-bold uppercase tracking-[4px]">
              © {currentYear} A Precision Grow | All Rights Reserved
            </p>
          </div>
          
          {/* Scroll to top circle */}
          <motion.button 
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            className="absolute -top-14 right-0 md:relative md:top-0 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/20 hover:text-[#72B227] hover:border-[#72B227] transition-all"
          >
            <FaArrowUp size={12} />
          </motion.button>

          <div className="flex gap-8">
            <span className="text-[9px] text-[#72B227] font-black uppercase tracking-[2px]">100% Organic</span>
            <span className="text-[9px] text-[#FFB6C1] font-black uppercase tracking-[2px]">Export Quality</span>
          </div>
        </div>

      </div>

      {/* Decorative Line Accent */}
      <div className="absolute bottom-0 left-0 w-full h-[4px] bg-gradient-to-r from-transparent via-[#FFB6C1]/30 to-transparent" />
    </footer>
  );
};

export default Footer;