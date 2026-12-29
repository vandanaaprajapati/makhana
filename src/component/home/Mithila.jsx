import React from 'react';
import { FaSwimmer, FaBookMedical } from 'react-icons/fa'; 
import m1 from '../../assets/m1.png';
import m2 from '../../assets/m2.png';

const Mithila = () => {
  return (
    <section className="py-12 bg-[#F4F7F5] flex items-center justify-center min-h-screen p-4 font-sans">
      
      {/* Main Wrapper Container matching the Infographic Aspect Ratio */}
      <div className="max-w-[90rem] w-full bg-white  overflow-hidden grid grid-cols-1 md:grid-cols-12 relative">
        
        {/* =========================================================
            TOP ROW: HERO IMAGE (LEFT) & HISTORICAL TEXT (RIGHT)
           ========================================================= */}
        
        {/* LEFT COLUMN (Spans 8 cols): Big Hero Image with Text Overlay */}
        {/* Responsive fix: flex-col-reverse kiya taaki mobile pe text upar aur image niche dikhe */}
        <div className="md:col-span-8 relative min-h-[450px] md:min-h-[520px] flex flex-col-reverse md:flex-col justify-between p-4 md:p-12">
          {/* Background Image: Farmer / Pond */}
          {/* Responsive fix: Mobile pe static position di taaki text ke niche flows kare, desktop pe absolute hi rahegi */}
          <div className="relative md:absolute inset-0 z-0 h-[250px] md:h-full mt-4 md:mt-0">
            <img 
              src={m1} 
              className="w-full h-full object-cover object-center"
              alt="Mallah harvesting Makhana seeds"
            />
            {/* White/Clear overlay for clean text contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#ffb6c17a] to-transparent" />
          </div>

          {/* Foreground Text Content using Green & Black tones */}
          <div className="relative z-10 max-w-xl">
            <h3 className="font-serif text-2xl md:text-3xl text-[#1B3B2B] font-semibold leading-none">
              The Soul of
            </h3>
            <h1 className="font-serif text-4xl md:text-7xl text-[#0F2419] font-bold tracking-tight mt-1">
              Mithilanchal
            </h1>
            
            <p className="mt-4 text-[#2C3E35] text-sm md:text-base font-medium max-w-xs leading-relaxed">
              Mithila is not just a region; it’s an emotional experience. 
              The soil and culture welcome every visitor with love.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN (Spans 4 cols): King of Darbhanga Text */}
        <div className="md:col-span-4 bg-[#F9FBF9] p-8 flex flex-col justify-center items-center text-center border-t md:border-t-0 md:border-l border-stone-200 relative z-10">
          {/* Divider line in Pink accent */}
          <div className="w-20 h-[2px] bg-[#E06A8B] mb-5"></div>

          <p className="text-[#0F2419] font-serif text-sm md:text-base leading-relaxed px-2">
            Systematic cultivation flourished in the <span className="text-[#1B3B2B] font-bold">18th century</span> under the <span className="text-[#1B3B2B] font-bold">King of Darbhanga</span>. Since then, it has evolved from a traditional crop into a globally recognized superfood.
          </p>

          <div className="w-20 h-[2px] bg-[#E06A8B] mt-5"></div>
        </div>

        {/* =========================================================
            BOTTOM ROW: GUARDIANS FEATURES (LEFT) & OVERLAPPING IMAGE (RIGHT)
           ========================================================= */}

        {/* BOTTOM LEFT (Spans 7 cols): Features Strip */}
        <div className="md:col-span-7 bg-[#F7F9F7] p-8 md:p-10 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start z-10 border-t border-stone-200">
          
          {/* Mallah Guardians feature */}
          <div className="flex gap-4 items-start">
            {/* Dark Green badge with Pink icon tint */}
            <div className="flex-shrink-0 w-12 h-12 bg-[#1B3B2B] text-white rounded-full flex items-center justify-center shadow-inner">
              <FaSwimmer size={20} className="text-[#FFC2D4]" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-2xl text-[#0F2419]">Mallah Guardians</h4>
              <p className="text-xs text-[#2C3E35] mt-1 leading-relaxed">
                The traditional fishing community diving deep into ponds to harvest seeds.
              </p>
            </div>
          </div>

          {/* Ayurvedic Roots feature */}
          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-12 h-12 bg-[#1B3B2B] text-white rounded-full flex items-center justify-center shadow-inner">
              <FaBookMedical size={18} className="text-[#FFC2D4]" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-2xl text-[#0F2419]">Ayurvedic Roots</h4>
              <p className="text-xs text-[#2C3E35] mt-1 leading-relaxed">
                Praised in texts like Charaka Samhita for cooling properties.
              </p>
            </div>
          </div>

        </div>

        {/* BOTTOM RIGHT (Spans 5 cols): Overlapping Image Layer */}
        {/* Responsive fix: md:bg-transparent lagaya taaki grid order responsive par sahi dikhe */}
        <div className="md:col-span-5 relative bg-[#F7F9F7] min-h-[220px] md:min-h-[200px]">
          {/* Responsive fix: mobile par absolute remove kiya aur normal sequence me padding add ki taaki overlap na kare */}
          <div className="md:absolute md:-top-20 md:left-0 md:right-0 md:bottom-0 p-4 md:p-0 md:pr-4 md:pb-4 z-20 h-[250px] md:h-auto">
            <div className="w-full h-full border-4 border-white shadow-xl overflow-hidden bg-stone-50">
              <img 
                src={m2}
                className="w-full h-full object-cover"
                alt="Ancient Charaka Samhita text and Makhana"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Mithila;