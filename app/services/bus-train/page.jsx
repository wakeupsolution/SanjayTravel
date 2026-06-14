"use client";

import React from 'react';
import Header from '../../components/header';
import Footer from '../../components/footer';
import { ArrowRight, Train, Bus, Compass, Ticket, MapPin, CheckCircle, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

// Parent container animation variants (controls the stagger effect)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25, 
    },
  },
};

// Child item animation variants (individual fade/slide)
const itemVariants = (direction) => ({
  hidden: { 
    opacity: 0, 
    x: direction === 'left' ? -40 : (direction === 'right' ? 40 : 0),
    y: direction === 'up' ? 40 : 10
  },
  visible: { 
    opacity: 1, 
    x: 0, 
    y: 0,
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 18,
    },
  },
});

export default function BusAndTrainPage() {
  return (
    <div className="min-h-screen bg-[#fcfbf9] font-sans">
      <Header />

      {/* =========================================
          HERO BANNER
      ========================================= */}
      <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden">
        {/* Scenic Train Landscape Image */}
        <img 
          src="https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&q=80&w=2000" 
          alt="Scenic Railway Journey" 
          className="absolute inset-0 w-full h-full object-cover" 
        />                    
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-emerald-900/40" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1 }}
          className="relative z-10 text-center text-white px-4"
        >
          <div className="flex justify-center mb-4">
             <Ticket className="w-16 h-16 text-emerald-400 opacity-90 animate-pulse" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold font-serif mb-4 drop-shadow-lg">Bus & Train Bookings</h1>
          <p className="text-lg md:text-xl font-light tracking-widest uppercase opacity-90 drop-shadow-md">
            Comfortable Ground Travel Across India
          </p>
        </motion.div>
      </section>
       
      {/* =========================================
          MAIN CONTENT AREA
      ========================================= */}
      <motion.div 
        className="max-w-7xl mx-auto px-4 md:px-8 py-20 space-y-24"
        initial="hidden"
        whileInView="visible" 
        viewport={{ once: true, amount: 0.1 }} 
        variants={containerVariants}
      >
        
        {/* Intro Header */}
        <div className="text-center max-w-2xl mx-auto">
            <motion.h2 
                variants={itemVariants('up')}
                className="text-4xl md:text-5xl font-bold font-serif text-slate-900 mb-6"
            >
                Enjoy the Journey as Much as the Destination
            </motion.h2>
            <motion.p 
                variants={itemVariants('up')}
                className="text-lg text-slate-600 leading-relaxed"
            >
                Whether you prefer the rhythmic charm of a railway journey or the convenience of a premium luxury bus, we provide seamless ticket reservations for your overland adventures.
            </motion.p>
        </div>

        {/* =========================================
            SETUP 1: TRAIN BOOKINGS - IMAGE ON THE LEFT
        ========================================= */}
        <motion.div 
            className="grid lg:grid-cols-2 gap-0 bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 overflow-hidden"
            variants={itemVariants('left')}
        >
          {/* Image Half */}
          <div className="h-[400px] lg:h-[550px] w-full relative group">
            <img 
  src="https://images.unsplash.com/photo-1541427468627-a89a96e5ca1d?auto=format&fit=crop&q=80&w=1000" 
  alt="Train passing through a scenic route" 
  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent lg:hidden" />
            <div className="hidden lg:flex absolute top-6 right-6 p-4 bg-white/20 backdrop-blur-sm rounded-2xl text-white">
                <Compass className="w-8 h-8" />
            </div>
          </div>

          {/* Content Half */}
          <div className="p-10 md:p-14 lg:p-16 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
                <Train className="w-5 h-5 text-[#ff4a3b]" />
                <span className="text-[#ff4a3b] font-bold text-sm tracking-widest uppercase">
                    Railway Reservations
                </span>
            </div>
            
            <h3 className="text-4xl md:text-5xl font-bold font-serif text-slate-900 mb-8 leading-tight">
              Connect to every corner of the country
            </h3>
            
            <p className="text-slate-600 leading-relaxed mb-10 text-lg">
              Experience the vast beauty of India through its extensive railway network. From the premium Vande Bharat and Rajdhani expresses to scenic heritage routes, we handle all your IRCTC booking needs without the stress of waitlists.
            </p>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4 mb-12">
                {[
                    "Confirmed Ticket Assistance",
                    "Premium Class Bookings (1AC/2AC)",
                    "Tatkal & Emergency Travel",
                    "Senior Citizen Concession Help"
                ].map((highlight) => (
                    <div key={highlight} className="flex items-center gap-3 text-slate-700">
                        <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                        <span className="text-sm">{highlight}</span>
                    </div>
                ))}
            </div>

            <div>
              <button onClick={() => window.location.href='mailto:sanjitravels0310@gmail.com?subject=Train Ticket Inquiry'} className="inline-flex items-center gap-2.5 bg-[#ff4a3b] text-white px-9 py-4 rounded-full font-bold hover:bg-[#e03e2f] transition-all active:scale-95 shadow-lg shadow-orange-500/20 group">
                Inquire for Train Tickets <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* =========================================
            SETUP 2: BUS BOOKINGS - IMAGE ON THE RIGHT
        ========================================= */}
        <motion.div 
            className="grid lg:grid-cols-2 gap-0 bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 overflow-hidden"
            variants={itemVariants('right')}
        >
          {/* Content Half */}
          <div className="p-10 md:p-14 lg:p-16 flex flex-col justify-center order-2 lg:order-1">
            <div className="flex items-center gap-3 mb-4">
                <Bus className="w-5 h-5 text-emerald-600" />
                <span className="text-emerald-600 font-bold text-sm tracking-widest uppercase">
                    Intercity Bus Travel
                </span>
            </div>
            
            <h3 className="text-4xl md:text-5xl font-bold font-serif text-slate-900 mb-8 leading-tight">
              Premium road travel for ultimate comfort
            </h3>
            
            <p className="text-slate-600 leading-relaxed mb-10 text-lg">
              Skip the long queues and book luxurious AC Sleeper, Volvo, and Scania buses with India's most trusted operators. Enjoy flexible boarding points, ample luggage space, and overnight journeys that save you time and money.
            </p>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4 mb-12">
                {[
                    "Luxury AC & Sleeper Coaches",
                    "Verified Top-Rated Operators",
                    "Live Tracking & Updates",
                    "Flexible Boarding & Dropping"
                ].map((highlight) => (
                    <div key={highlight} className="flex items-center gap-3 text-slate-700">
                        <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0" />
                        <span className="text-sm">{highlight}</span>
                    </div>
                ))}
            </div>

            <div>
              <button onClick={() => window.location.href='mailto:sanjitravels0310@gmail.com?subject=Bus Ticket Inquiry'} className="inline-flex items-center gap-2.5 bg-slate-900 text-white px-9 py-4 rounded-full font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-950/20 group">
                Inquire for Bus Tickets <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Image Half */}
          <div className="h-[400px] lg:h-[550px] w-full relative group order-1 lg:order-2">
            <img 
              src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1000" 
              alt="Premium bus traveling on a scenic highway" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent lg:hidden" />
            <div className="hidden lg:flex absolute top-6 left-6 p-4 bg-white/20 backdrop-blur-sm rounded-2xl text-white">
                <Ticket className="w-8 h-8" />
            </div>
          </div>
        </motion.div>

        {/* Why Choose Us Callout */}
        <motion.div 
            className="bg-[#edf7f1] rounded-[2rem] p-12 text-center"
            variants={itemVariants('up')}
        >
            <div className="flex justify-center mb-6">
                 <ShieldCheck className="w-14 h-14 text-emerald-600" strokeWidth={1}/>
            </div>
            <h4 className="text-3xl font-bold font-serif text-emerald-950 mb-5">Reliable Ground Transportation</h4>
            <p className="text-emerald-800 max-w-2xl mx-auto leading-relaxed">
                No more navigating confusing booking portals or unreliable agents. We guarantee verified seat availability, transparent pricing, and instant support for cancellations or date modifications.
            </p>
        </motion.div>

      </motion.div>

      <Footer />
    </div>
  );
}