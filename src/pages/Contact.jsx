import React, { useEffect, useState } from "react";
import axios from "axios";
import { 
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaLinkedinIn, 
  FaTwitter, 
  FaInstagram, 
  FaGlobe,
  FaPaperPlane 
} from 'react-icons/fa';
import { IoChevronDownOutline } from 'react-icons/io5';

const Contact = () => {
  // --- STATE MANAGEMENT ---
  const [isOtpRequested, setIsOtpRequested] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [otpValue, setOtpValue] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    inquiryType: "Agri-Tech Bulk Sourcing",
    message: "",
    domain: "MakhanaInstitute",
  });
  const [status, setStatus] = useState({ success: false, error: null });

  // --- OTPLESS SDK INITIALIZATION ---
  useEffect(() => {
    const script = document.getElementById("otpless-sdk");
    if (script) {
      const callback = (userinfo) => {
        console.log("OTPless User Info:", userinfo);
      };
      window.OTPlessSignin = new window.OTPless(callback);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // --- OTP LOGIC ---
  const phoneAuth = () => {
    if (!formData.phone || formData.phone.length < 10) {
      alert("Please enter a valid 10-digit number");
      return;
    }
    setIsOtpRequested(true);
    window.OTPlessSignin.initiate({
      channel: "PHONE",
      phone: formData.phone,
      countryCode: "+91",
    });
  };

  const verifyOTP = () => {
    window.OTPlessSignin.verify({
      channel: "PHONE",
      phone: formData.phone,
      otp: otpValue,
      countryCode: "+91",
    })
      .then((res) => {
        if (res.success) {
          setIsOtpVerified(true);
        } else {
          alert("Incorrect OTP");
          setIsOtpVerified(false);
        }
      })
      .catch((err) => {
        console.error("Verification Error:", err);
        setIsOtpVerified(false);
      });
  };

  // --- FORM SUBMISSION ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "https://api.ecrop.co/api/contact/send",
        formData
      );
      if (response.status === 200) {
        setStatus({ success: true, error: null });
        setFormData({ name: "", email: "", phone: "", organization: "", message: "", domain: "MakhanaInstitute", inquiryType: "Agri-Tech Bulk Sourcing" });
        setOtpValue("");
        setIsOtpVerified(false);
        setIsOtpRequested(false);
      }
    } catch (error) {
      setStatus({ error: "Submission failed. Please try again.", success: false });
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#fcfcfc] text-black font-sans overflow-x-hidden selection:bg-[#ec4899] selection:text-white antialiased">
      
      {/* 1. HERO SECTION */}
      <div className="relative h-[45vh] md:h-[55vh] overflow-hidden flex items-center">
        <img 
          src="https://images.unsplash.com/photo-1589923188900-85dae523342b?q=80&w=2000" 
          alt="Infrastructure" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 w-full">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#1c8003]/30 bg-black/40 backdrop-blur-md mb-6 md:mb-8">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1c8003] animate-pulse"></span>
            <span className="text-[#1c8003] uppercase tracking-[0.25em] text-[9px] sm:text-[10px] font-black">Official Channel</span>
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white uppercase leading-[0.95] tracking-tighter">
            Makhana <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1c8003] via-[#ec4899] to-[#ec4899]">Institute.</span>
          </h1>
        </div>
      </div>

      {/* 2. CONTACT HUB */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 -mt-10 md:-mt-16 pb-24">
        <div className="flex flex-col lg:flex-row bg-white shadow-[0_40px_90px_-15px_rgba(0,0,0,0.12)] rounded-[2rem] sm:rounded-[3rem] overflow-hidden border border-gray-100">
          
          {/* LEFT PANEL */}
          <div className="w-full lg:w-[38%] bg-black p-8 sm:p-12 lg:p-14 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl font-black uppercase tracking-tighter leading-none mb-2">Makhana <br/><span className="text-[#ec4899]">Institute</span></h2>
              <div className="w-10 h-1 bg-[#1c8003] mb-12"></div>
              
              <div className="space-y-8 sm:space-y-10">
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center group-hover:bg-[#ec4899] transition-all duration-500">
                    <FaPhoneAlt size={16} className="text-[#ec4899] group-hover:text-white" />
                  </div>
                  <span className="font-bold text-base sm:text-lg tracking-tight">+91 80972 83444</span>
                </div>

                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center group-hover:bg-[#1c8003] transition-all duration-500">
                    <FaEnvelope size={16} className="text-[#1c8003] group-hover:text-white" />
                  </div>
                  <span className="font-bold text-base sm:text-lg tracking-tight truncate">info@makhanainstitute.com</span>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center shrink-0">
                    <FaMapMarkerAlt size={16} className="text-gray-400" />
                  </div>
                  <div className="pt-0.5">
                    <span className="text-xs font-black uppercase tracking-widest text-gray-500 block mb-0.5">Corporate Office</span>
                    <span className="text-sm font-bold text-gray-300 leading-snug">Unit No 22, Building No. 2(A3), MBP, Mahape, Navi Mumbai, 400710</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-4 gap-3 mt-16">
              {[FaLinkedinIn, FaTwitter, FaInstagram, FaGlobe].map((Icon, i) => (
                <a key={i} href="#" className="h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-all">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT PANEL: FORM */}
          <div className="w-full lg:w-[62%] p-6 sm:p-10 lg:p-16 bg-white">
            <div className="mb-10">
              <span className="text-[#1c8003] font-black uppercase text-[9px] tracking-[4px] block mb-2">Corporate Sourcing</span>
              <h3 className="text-3xl sm:text-4xl font-black text-black uppercase tracking-tighter">Inquiry <span className="text-[#ec4899]">Interface</span></h3>
            </div>

            <form className="space-y-10" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div className="relative">
                  <input name="name" value={formData.name} onChange={handleChange} type="text" required className="w-full bg-transparent border-b-2 border-gray-200 py-3 focus:outline-none focus:border-[#ec4899] peer transition-all font-bold text-sm relative z-10 text-black" placeholder=" " />
                  <label className="absolute left-0 top-3 text-gray-400 uppercase text-[9px] font-black tracking-widest transition-all duration-300 peer-focus:-top-4 peer-focus:text-[#ec4899] peer-valid:-top-4">Full Name</label>
                </div>

                <div className="relative">
                  <input name="email" value={formData.email} onChange={handleChange} type="email" required className="w-full bg-transparent border-b-2 border-gray-200 py-3 focus:outline-none focus:border-[#ec4899] peer transition-all font-bold text-sm relative z-10 text-black" placeholder=" " />
                  <label className="absolute left-0 top-3 text-gray-400 uppercase text-[9px] font-black tracking-widest transition-all duration-300 peer-focus:-top-4 peer-focus:text-[#ec4899] peer-valid:-top-4">Email Address</label>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                {/* Phone Field - Aligned in one line */}
                <div className="relative">
                  <div className="flex gap-2 items-center border-b-2 border-gray-200 focus-within:border-[#ec4899] transition-all">
                    <span className="text-sm font-bold text-black pb-0.5">+91</span>
                    <input name="phone" value={formData.phone} onChange={handleChange} type="tel" maxLength="10" required className="w-full bg-transparent py-3 focus:outline-none font-bold text-sm text-black" placeholder="Phone Number" />
                    {!isOtpVerified && (
                        <button type="button" onClick={phoneAuth} className="text-[10px] font-black bg-black text-white px-3 py-1.5 rounded-md whitespace-nowrap hover:bg-[#1c8003] transition-colors">
                            {isOtpRequested ? "RESEND OTP" : "REQUEST OTP"}
                        </button>
                    )}
                    {isOtpVerified && <span className="text-[#1c8003] font-black text-[10px] tracking-widest">VERIFIED</span>}
                  </div>
                </div>

                <div className="relative">
                  <input name="organization" value={formData.organization} onChange={handleChange} type="text" required className="w-full bg-transparent border-b-2 border-gray-200 py-3 focus:outline-none focus:border-[#ec4899] peer transition-all font-bold text-sm relative z-10 text-black" placeholder=" " />
                  <label className="absolute left-0 top-3 text-gray-400 uppercase text-[9px] font-black tracking-widest transition-all duration-300 peer-focus:-top-4 peer-focus:text-[#ec4899] peer-valid:-top-4">Organization</label>
                </div>
              </div>

              {/* OTP Verification - Only shows if requested and not yet verified */}
              {isOtpRequested && !isOtpVerified && (
                <div className="flex gap-4 items-center border-b-2 border-[#ec4899] animate-in fade-in slide-in-from-top-2 duration-500">
                  <input 
                    value={otpValue} 
                    onChange={(e) => setOtpValue(e.target.value)} 
                    type="text" 
                    className="w-full bg-transparent py-3 focus:outline-none font-bold text-sm text-black" 
                    placeholder="ENTER 6-DIGIT OTP" 
                  />
                  <button type="button" onClick={verifyOTP} className="bg-[#ec4899] text-white px-6 py-1.5 rounded-md font-black text-[10px] tracking-widest hover:shadow-lg transition-all">VERIFY</button>
                </div>
              )}

              <div className="relative">
                <select name="inquiryType" value={formData.inquiryType} onChange={handleChange} className="w-full bg-transparent border-b-2 border-gray-200 py-3 focus:outline-none focus:border-[#ec4899] font-bold text-sm appearance-none cursor-pointer relative z-10 text-black">
                  <option value="Agri-Tech Bulk Sourcing">Bulk Makhana Sourcing</option>
                  <option value="Distribution Network Query">Distribution Network</option>
                  <option value="Custom Enterprise Solutions">Enterprise Training</option>
                </select>
                <IoChevronDownOutline size={16} className="absolute right-0 bottom-3.5 text-gray-400 pointer-events-none" />
              </div>

              <div className="relative pt-4">
                <textarea name="message" value={formData.message} onChange={handleChange} rows="4" required className="w-full bg-gray-50 border border-gray-200 rounded-xl p-5 focus:outline-none focus:bg-white focus:border-[#ec4899] font-medium text-sm resize-none relative z-10 text-black" placeholder="Message Details"></textarea>
              </div>

              {/* Submit Button - Hidden until OTP is verified */}
              <div className="min-h-[60px]">
                {isOtpVerified ? (
                    <button 
                        type="submit" 
                        className="group relative w-full sm:w-auto flex items-center justify-center gap-4 px-10 py-5 rounded-xl overflow-hidden transition-all shadow-xl shadow-black/10 bg-black text-white cursor-pointer"
                    >
                        <div className="absolute inset-0 w-0 bg-[#1c8003] group-hover:w-full transition-all duration-500 ease-out"></div>
                        <span className="relative z-10 font-black uppercase text-xs tracking-[3px]">{status.success ? "MESSAGE SENT" : "DEPLOY MESSAGE"}</span>
                        <FaPaperPlane size={12} className="relative z-10 group-hover:translate-x-1.5 transition-transform duration-300" />
                    </button>
                ) : (
                    <div className="p-4 bg-gray-50 border border-dashed border-gray-200 rounded-xl text-center">
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Please verify OTP to enable message deployment</p>
                    </div>
                )}
              </div>
              
              {status.error && <p className="text-red-500 text-[10px] font-black uppercase tracking-widest">{status.error}</p>}
              {status.success && <p className="text-[#1c8003] text-[10px] font-black uppercase tracking-widest">Inquiry Successfully Transmitted</p>}
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;