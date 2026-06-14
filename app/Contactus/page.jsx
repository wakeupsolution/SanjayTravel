"use client";

import React from 'react';
import Header from '../components/header';
import Footer from '../components/footer';
import { MapPin, Phone, Mail, Clock, Compass, Globe, PlaneTakeoff } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans">
      <Header />

      {/* =========================================
          TOURIST-THEMED HERO SECTION
      ========================================= */}
      <section className="relative w-full h-[55vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=2000" 
          alt="Travel Hero - Airplane Wing" 
          className="absolute inset-0 w-full h-full object-cover" 
        />
        {/* Soft, warm gradient overlay instead of harsh black */}
        <div className="absolute inset-0 bg-gradient-to-r from-sky-900/60 to-orange-900/40" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1 }}
          className="relative z-10 text-center text-white mt-16 px-4"
        >
          <div className="flex justify-center mb-4">
            <Compass className="w-12 h-12 text-orange-400 opacity-90 animate-pulse" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold font-serif mb-4 drop-shadow-lg">Let's Plan Your Trip</h1>
          <p className="text-lg md:text-xl font-medium tracking-widest uppercase opacity-90 drop-shadow-md">
            Speak to our travel experts today
          </p>
        </motion.div>
      </section>

      {/* =========================================
          LIGHT THEME CONTACT DETAILS & FORM
      ========================================= */}
      <section className="py-20 px-6 md:px-16 lg:px-28 max-w-7xl mx-auto -mt-20 relative z-20">
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          
          {/* Left Column: Contact Information (Light Boarding Pass Style) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-white rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 relative overflow-hidden"
          >
            {/* Decorative Globe Watermark */}
            <Globe className="absolute -bottom-16 -right-16 w-80 h-80 text-slate-50 opacity-80" strokeWidth={0.5} />

            <h3 className="text-3xl font-bold font-serif mb-8 text-slate-900">Reach Us</h3>
            
            <div className="space-y-8 relative z-10">
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0 text-[#ff4a3b] group-hover:scale-110 transition-transform">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1 text-slate-800">Our Office</h4>
                  <p className="text-slate-500 leading-relaxed text-sm">
                    S4, Srinivasa Towers, Plot No.119,<br />
                    II Main Road, Kolathur.<br />
                    Chennai - 600 099
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0 text-[#ff4a3b] group-hover:scale-110 transition-transform">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1 text-slate-800">Call Us</h4>
                  <p className="text-slate-500 text-sm mb-1">+91 73586 35199</p>
                  <p className="text-slate-500 text-sm">+91 88384 08119</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0 text-[#ff4a3b] group-hover:scale-110 transition-transform">
                  <Mail size={22} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1 text-slate-800">Email Us</h4>
                  <a href="mailto:sanjitravels0310@gmail.com" className="text-slate-500 text-sm hover:text-[#ff4a3b] transition-colors">
                    sanjitravels0310@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0 text-[#ff4a3b] group-hover:scale-110 transition-transform">
                  <Clock size={22} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1 text-slate-800">Working Hours</h4>
                  <p className="text-slate-500 text-sm mb-1">Mon - Sat: 9:00 AM - 6:00 PM</p>
                  <p className="text-slate-500 text-sm">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form (Clean & Inviting) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-white p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100"
          >
            <h3 className="text-3xl font-bold font-serif mb-2 text-slate-900">Send an Inquiry</h3>
            <p className="text-slate-500 mb-8">Ready for your dream vacation? Fill out the details below and we will customize a package just for you.</p>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Your Name *</label>
                  <input type="text" placeholder="e.g. John Doe" className="w-full p-4 bg-[#f8fafc] border border-slate-200 rounded-xl focus:outline-none focus:border-orange-400 focus:bg-white transition-all" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Phone Number *</label>
                  <input type="tel" placeholder="+91 XXXXX XXXXX" className="w-full p-4 bg-[#f8fafc] border border-slate-200 rounded-xl focus:outline-none focus:border-orange-400 focus:bg-white transition-all" required />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Email Address *</label>
                <input type="email" placeholder="john@example.com" className="w-full p-4 bg-[#f8fafc] border border-slate-200 rounded-xl focus:outline-none focus:border-orange-400 focus:bg-white transition-all" required />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Destination / Subject</label>
                <input type="text" placeholder="e.g. 4-Day Trip to Bali" className="w-full p-4 bg-[#f8fafc] border border-slate-200 rounded-xl focus:outline-none focus:border-orange-400 focus:bg-white transition-all" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Tell us about your trip *</label>
                <textarea rows="4" placeholder="How many people? Any specific dates or preferences?" className="w-full p-4 bg-[#f8fafc] border border-slate-200 rounded-xl focus:outline-none focus:border-orange-400 focus:bg-white transition-all resize-none" required></textarea>
              </div>

              <button type="submit" className="w-full bg-[#ff4a3b] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#e03e2f] transition-all shadow-lg shadow-orange-500/20 active:scale-[0.98]">
                Book My Adventure <PlaneTakeoff size={20} />
              </button>
            </form>
          </motion.div>

        </div>
      </section>

      {/* =========================================
          VIBRANT GOOGLE MAP SECTION
      ========================================= */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 lg:px-28 mb-20">
        <div className="w-full h-[450px] rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] border-[6px] border-white relative">
          {/* Label Over Map */}
          <div className="absolute top-6 left-6 bg-white px-6 py-3 rounded-full shadow-lg z-10 flex items-center gap-2 font-bold text-slate-800">
            <MapPin size={18} className="text-[#ff4a3b]" /> Find us here
          </div>
          <iframe
            src="https://maps.google.com/maps?q=S4,%20Srinivasa%20Towers,%20Plot%20No.119,%20II%20Main%20Road,%20Kolathur,%20Chennai%20-%20600099&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Sanjay Travels Office Location"
            className="w-full h-full"
          ></iframe>
        </div>
      </section>

      <Footer />
    </div>
  );
}