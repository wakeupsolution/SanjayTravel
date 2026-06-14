"use client"; // Required for scroll animations in Next.js

import React, { useState } from 'react';
import Header from './components/header'; 
import { useRouter } from "next/navigation";
import { 
  MapPin, CheckCircle2, ArrowRight, 
  Plane, Bus, Train, Map, BookOpen, FileCheck, Landmark,
  CalendarDays, Building2, Compass, Headphones, Globe,
  Phone, Mail, Send, User, Calendar, Briefcase, MessageSquare, Camera // Added Camera icon for the Gallery
} from 'lucide-react'; 
import { motion, AnimatePresence } from 'framer-motion'; 
import Footer from './components/footer'; // Importing the Footer component
export default function HeroPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('indian');
  
  // Reusable animation variant for smooth fade-up effects
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  // Services Data Array
  const services = [
    { icon: Plane, title: "Flight Tickets", desc: "International and domestic flight bookings at the best available prices." },
    { icon: Bus, title: "Bus Tickets", desc: "Comfortable and luxury bus ticket reservations for your local journeys." },
    { icon: Train, title: "Train Tickets", desc: "Hassle-free train ticket bookings and schedule management." },
    { icon: Map, title: "Tour Packages", desc: "Customized holiday and vacation packages for families and couples." },
    { icon: BookOpen, title: "Passport Services", desc: "Quick and easy assistance with new passport applications and renewals." },
    { icon: FileCheck, title: "Visa Processing", desc: "Expert guidance and processing for tourist and business visas." },
  ];

  // Destinations Data
  const destinations = {
    indian: [
      { title: "Taj Mahal, Agra", image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=800" },
      { title: "Munnar Hills, Kerala", image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&q=80&w=800" },
      { title: "Pink City, Jaipur", image: "https://static.toiimg.com/photo/115224744.cms" },
      { title: "Goa Beaches", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800" }
    ],
    international: [
      { title: "Eiffel Tower, Paris", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800" },
      { title: "Santorini, Greece", image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&q=80&w=800" },
      { title: "Mount Fuji, Japan", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800" },
      { title: "Bali Temples", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800" }
    ]
  };

  // Combine all images for the Gallery Section and duplicate them so the infinite scroll loops seamlessly
  const allImages = [...destinations.indian, ...destinations.international];
  const galleryRow1 = [...allImages, ...allImages]; // Scrolls Left
  const galleryRow2 = [...allImages.reverse(), ...allImages]; // Scrolls Right

  return (
    <div className="w-full font-sans bg-slate-50">
      
      {/* =========================================
          HERO SECTION 
      ========================================= */}
      <div className="relative w-full min-h-screen overflow-hidden bg-slate-900">
        <div className="absolute inset-0 w-full h-full select-none pointer-events-none z-0">
          <video src="/video.mp4" autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover"></video>
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <Header />
        <main className="relative z-10 flex flex-col justify-center items-start h-screen px-6 md:px-16 lg:px-28 pt-32 max-w-5xl text-white text-left">
          <motion.div initial="hidden" animate="visible" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2 } }}}>
            <motion.h3 variants={fadeUpVariant} className="text-xl md:text-2xl italic mb-4 font-serif font-light text-gray-200 tracking-wide">
              Beauty of Discover
            </motion.h3>
            <motion.h1 variants={fadeUpVariant} className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.2] tracking-tight mb-6">
              Let's Leave The Road,<br />
              And Take The <span className="underline decoration-white/30 decoration-wavy underline-offset-8">Sanjay Travels</span>
            </motion.h1>
            <motion.p variants={fadeUpVariant} className="text-sm sm:text-base md:text-lg text-gray-200 max-w-2xl leading-relaxed mb-10 font-light">
              Planning for a trip? We will organize your trip with the best places and within the best budget guaranteed.
            </motion.p>
            <motion.div variants={fadeUpVariant} className="flex flex-wrap gap-5">
              <button onClick={() => {router.push('./Contactus')}} className="px-8 py-3.5 bg-orange-500 text-white font-medium rounded-sm hover:bg-orange-600 hover:-translate-y-0.5 transition-all duration-300 shadow-lg shadow-black/20">
                Book A Trip
              </button>
              <button onClick={() => {router.push('./Packages')}} className="px-8 py-3.5 bg-transparent text-white font-medium border border-white/40 rounded-sm hover:bg-white/10 hover:border-white hover:-translate-y-0.5 transition-all duration-300">
                Explore Destinations
              </button>
            </motion.div>
          </motion.div>
        </main>
      </div>

      {/* =========================================
          ABOUT US SECTION
      ========================================= */}
      <section className="relative w-full bg-white py-24 px-6 md:px-16 lg:px-28 text-slate-800 overflow-hidden">
        <img src="/aboutbg.png" alt="Background Pattern" className="absolute bottom-0 left-0 w-full h-auto object-cover z-0 pointer-events-none opacity-100" />
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, ease: "easeOut" }} className="relative w-full max-w-md mx-auto lg:max-w-none lg:mx-0 aspect-[4/5] bg-white group rounded-3xl">
            <div className="absolute top-[5%] left-[5%] w-[60%] h-[70%] border-[8px] border-white rounded-[150px] overflow-hidden shadow-xl z-10 transition-transform duration-700 ease-out group-hover:scale-105">
              <img src="https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?auto=format&fit=crop&q=80&w=800" alt="Travel Yacht" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-[5%] right-[5%] w-[60%] aspect-square border-[8px] border-white rounded-full overflow-hidden shadow-2xl z-20 transition-transform duration-700 ease-out group-hover:scale-105 delay-75">
              <img src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800" alt="Eiffel Tower" className="w-full h-full object-cover" />
            </div>
            <div className="absolute top-[15%] right-[2%] bg-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-3 z-30 transition-transform duration-500 ease-out group-hover:-translate-y-3">
              <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white shadow-md">
                <MapPin size={20} className="fill-white/20" />
              </div>
              <span className="font-serif font-medium text-slate-900 text-lg tracking-tight">Paradise on Earth</span>
            </div>
            <div className="absolute inset-0 z-0">
               <div className="relative w-full h-full">
                  <div className="absolute top-[5%] left-[5%] w-[60%] h-[70%] bg-slate-50 rounded-[150px]" />
                  <div className="absolute bottom-[5%] right-[5%] w-[60%] aspect-square bg-slate-50 rounded-full" />
               </div>
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } }}} className="flex flex-col items-start text-left">
            <motion.h4 variants={fadeUpVariant} className="text-orange-500 font-serif italic text-2xl mb-4 tracking-wider">About Sanjay Travels</motion.h4>
            <motion.h2 variants={fadeUpVariant} className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-slate-900 leading-[1.15] mb-8 tracking-tighter">We are Professional<br />Planners For your Trip</motion.h2>
            <motion.div variants={fadeUpVariant} className="flex items-start gap-6 mb-12">
               <div className="w-16 h-1 bg-orange-500 mt-3 flex-shrink-0 rounded-full"></div>
               <p className="text-slate-600 leading-relaxed text-base md:text-lg font-light max-w-xl">
                 Welcome to Sanjay Travels. We specialize in organizing unforgettable journeys with the best destinations, carefully curated to fit perfectly within your budget. Let us handle the details while you enjoy the adventure.
               </p>
            </motion.div>
            <motion.p variants={fadeUpVariant} className="text-slate-800 font-medium mb-10 text-lg">
              Speak to our Destination Experts at <a href="tel:+1546378654" className="text-orange-500 hover:text-orange-600 hover:underline transition-colors ml-1 font-bold">+1 546 378 654</a>
            </motion.p>
            <motion.ul variants={fadeUpVariant} className="space-y-4 mb-12 w-full max-w-lg">
              {["All places and activities are carefully picked by us.", "98% Trip Completion Rates", "We are an award winning agency", "Trusted by more than 80,000 customers"].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 text-slate-700 font-medium text-base">
                  <CheckCircle2 className="text-orange-500 w-6 h-6 flex-shrink-0 fill-orange-50" />
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>
            <motion.button onClick={() => {router.push('./about')}} variants={fadeUpVariant} className="bg-orange-500 text-white font-medium px-8 py-3.5 rounded hover:bg-orange-600 transition-all flex items-center gap-2.5 shadow-lg shadow-orange-500/30 hover:-translate-y-1">
              Read More <ArrowRight size={20} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          SERVICES SECTION 
      ========================================= */}
      <section className="w-full bg-slate-50 py-24 px-6 md:px-16 lg:px-28 overflow-hidden">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <motion.div variants={fadeUpVariant} className="lg:col-span-2 flex flex-col justify-center items-start text-left p-4 md:pr-12 lg:mb-0 mb-8">
            <h4 className="text-orange-500 font-serif italic text-2xl mb-4 tracking-wider ">Our Services</h4>
            <h2 className="text-4xl md:text-5xl font-bold font-serif text-slate-900 leading-[1.2] mb-8">What We Offer For Our Great Packages</h2>
            <button onClick={() => {router.push('./Contactus')}} className="bg-orange-500 text-white font-medium px-8 py-3.5 rounded hover:bg-orange-600 transition-all flex items-center gap-2 shadow-lg shadow-orange-500/30 hover:-translate-y-1">
              Schedule a Visit <ArrowRight size={18} />
            </button>
          </motion.div>

          {services.map((item, idx) => (
            <motion.div key={idx} variants={fadeUpVariant} className="bg-white border border-slate-200 hover:border-orange-300 p-8 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
              <div className="w-16 h-16 mb-6 rounded-full bg-orange-50 flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300">
                <item.icon className="w-8 h-8 text-orange-500 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold font-serif text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* =========================================
          WHY CHOOSE US SECTION
      ========================================= */}
      <section className="w-full bg-white py-24 px-6 md:px-16 lg:px-28 overflow-hidden text-center">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } }}
          className="max-w-7xl mx-auto"
        >
          <motion.div variants={fadeUpVariant} className="mb-16">
            <h4 className="text-orange-500 font-serif italic text-xl md:text-2xl mb-4 tracking-wider">Why Choose Us</h4>
            <h2 className="text-4xl md:text-5xl font-bold font-serif text-slate-900 leading-[1.2]">Get The Best Travel Experience</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 items-center">
            <div className="flex flex-col gap-12 lg:pr-4">
              <motion.div variants={fadeUpVariant} className="text-left">
                <div className="w-16 h-16 rounded-full border border-orange-100 flex items-center justify-center mb-6 shadow-sm bg-orange-50/50">
                  <CalendarDays className="text-orange-500 w-7 h-7" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold font-serif text-slate-900 mb-3">Set Travel Plan</h3>
                <p className="text-slate-500 leading-relaxed text-sm md:text-base">Distinctively impact client-centered ideas via future-proof paradigms.</p>
              </motion.div>
              <motion.div variants={fadeUpVariant} className="text-left">
                <div className="w-16 h-16 rounded-full border border-orange-100 flex items-center justify-center mb-6 shadow-sm bg-orange-50/50">
                  <Building2 className="text-orange-500 w-7 h-7" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold font-serif text-slate-900 mb-3">Luxury Hotel</h3>
                <p className="text-slate-500 leading-relaxed text-sm md:text-base">Distinctively impact client-centered ideas via future-proof paradigms.</p>
              </motion.div>
            </div>

            <motion.div variants={fadeUpVariant} className="relative flex justify-center items-center py-10 lg:py-0">
              <motion.img 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                src="/about_4.png" 
                alt="Travel Experience" 
                className="w-full max-w-md lg:max-w-lg object-contain relative z-10 drop-shadow-2xl"
              />
            </motion.div>

            <div className="flex flex-col gap-12 lg:pl-4">
              <motion.div variants={fadeUpVariant} className="text-left">
                <div className="w-16 h-16 rounded-full border border-orange-100 flex items-center justify-center mb-6 shadow-sm bg-orange-50/50">
                  <Compass className="text-orange-500 w-7 h-7" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold font-serif text-slate-900 mb-3">Explore Around</h3>
                <p className="text-slate-500 leading-relaxed text-sm md:text-base">Distinctively impact client-centered ideas via future-proof paradigms.</p>
              </motion.div>
              <motion.div variants={fadeUpVariant} className="text-left">
                <div className="w-16 h-16 rounded-full border border-orange-100 flex items-center justify-center mb-6 shadow-sm bg-orange-50/50">
                  <Headphones className="text-orange-500 w-7 h-7" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold font-serif text-slate-900 mb-3">Support 24/7</h3>
                <p className="text-slate-500 leading-relaxed text-sm md:text-base">Distinctively impact client-centered ideas via future-proof paradigms.</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =========================================
          CREATIVE DESTINATIONS SECTION
      ========================================= */}
      <section className="relative w-full bg-orange-50/30 py-32 px-6 md:px-16 lg:px-28 overflow-hidden">
        <img src="/homwbg.png" alt="World Map Background" className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none z-0" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="text-left">
              <h4 className="text-orange-500 font-serif italic text-xl md:text-2xl mb-4 tracking-wider">Explore Destinations</h4>
              <h2 className="text-4xl md:text-5xl font-bold font-serif text-slate-900 leading-[1.2]">Find Your Next Adventure</h2>
            </div>
            <div className="flex bg-white p-1.5 rounded-full border border-slate-200 shadow-sm self-start md:self-auto">
              <button onClick={() => setActiveTab('indian')} className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 flex items-center gap-2 ${activeTab === 'indian' ? 'bg-orange-500 text-white shadow-md' : 'text-slate-500 hover:text-orange-600 hover:bg-orange-50'}`}>
                <MapPin size={16} /> Domestic Tour
              </button>
              <button onClick={() => setActiveTab('international')} className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 flex items-center gap-2 ${activeTab === 'international' ? 'bg-orange-500 text-white shadow-md' : 'text-slate-500 hover:text-orange-600 hover:bg-orange-50'}`}>
                <Globe size={16} /> International Tour
              </button>
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            <AnimatePresence mode="popLayout">
              {destinations[activeTab].map((dest, idx) => {
                const isEven = idx % 2 === 0;
                const shapeClass = isEven ? "rounded-[100px_20px_100px_20px] hover:rounded-[40px_100px_40px_100px]" : "rounded-[20px_100px_20px_100px] hover:rounded-[100px_40px_100px_40px]";
                const staggerClass = !isEven ? "lg:mt-16" : "";

                return (
                  <motion.div key={dest.title} layout initial={{ opacity: 0, scale: 0.8, y: 50 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }} transition={{ duration: 0.5, delay: idx * 0.1 }} className={`relative group ${staggerClass}`}>
                    <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4 + (idx % 2), repeat: Infinity, ease: "easeInOut", delay: idx * 0.5 }} className="w-full">
                      <div className={`relative aspect-[3/4] overflow-hidden transition-all duration-700 ease-in-out shadow-2xl shadow-black/20 ${shapeClass}`}>
                        <img src={dest.image} alt={dest.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-125" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
                        <div className="absolute bottom-8 left-8 right-8 text-left z-10 flex flex-col justify-end h-full">
                          <h3 className="text-2xl md:text-3xl font-bold font-serif text-white mb-4 group-hover:-translate-y-2 transition-transform duration-500">{dest.title}</h3>
                          <div className="w-12 h-1.5 bg-orange-500 rounded-full transform origin-left group-hover:scale-x-[2.5] transition-transform duration-500 ease-out"></div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
       {/* =========================================
          CONTACT US SECTION (Now 7th Section)
      ========================================= */}
      <section className="relative w-full bg-slate-950 py-24 px-6 md:px-16 lg:px-28 overflow-hidden text-white border-t border-white/5">
        
        {/* Animated Background Orbs */}
        <motion.div 
          animate={{ x: [0, 50, 0], y: [0, -50, 0] }} 
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-orange-500/15 rounded-full blur-[120px] pointer-events-none"
        />
        <motion.div 
          animate={{ x: [0, -50, 0], y: [0, 50, 0] }} 
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] left-[-5%] w-[700px] h-[700px] bg-sky-500/10 rounded-full blur-[150px] pointer-events-none"
        />

        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } }}
          className="relative z-10 max-w-7xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={fadeUpVariant} className="text-center mb-20">
            <h4 className="text-orange-500 font-serif italic text-xl md:text-2xl mb-4 tracking-wider flex items-center justify-center gap-3">
              <span className="w-12 h-0.5 bg-orange-500/50 rounded-full"></span>
              Get in Touch
              <span className="w-12 h-0.5 bg-orange-500/50 rounded-full"></span>
            </h4>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-white leading-[1.2]">
              Ready to Start Your Journey?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Contact Information Cards (Takes up 5 columns) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              {/* Address Card */}
              <motion.div variants={fadeUpVariant} whileHover={{ scale: 1.02 }} className="flex gap-6 items-center bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 hover:border-orange-500/50 transition-all duration-300 shadow-xl group">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500/20 to-orange-500/5 border border-orange-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500 transition-all duration-500">
                  <MapPin className="text-orange-500 group-hover:text-white w-7 h-7 transition-colors" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-serif mb-2 text-white">Visit Our Office</h4>
                  <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">
                    S4, Srinivasa Towers, Plot No.119,<br />
                    II Main Road, Kolathur.<br />
                    Chennai - 600 099.
                  </p>
                </div>
              </motion.div>

              {/* Phone Card */}
              <motion.div variants={fadeUpVariant} whileHover={{ scale: 1.02 }} className="flex gap-6 items-center bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 hover:border-orange-500/50 transition-all duration-300 shadow-xl group">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500/20 to-orange-500/5 border border-orange-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500 transition-all duration-500">
                  <Phone className="text-orange-500 group-hover:text-white w-7 h-7 transition-colors" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-serif mb-2 text-white">Call Us Directly</h4>
                  <div className="flex flex-col gap-1">
                    <a href="tel:7358635199" className="text-slate-400 text-sm hover:text-orange-500 transition-colors">7358635199</a>
                    <a href="tel:8838408119" className="text-slate-400 text-sm hover:text-orange-500 transition-colors">8838408119</a>
                    <a href="tel:8870459474" className="text-slate-400 text-sm hover:text-orange-500 transition-colors">8870459474</a>
                  </div>
                </div>
              </motion.div>

              {/* Email Card */}
              <motion.div variants={fadeUpVariant} whileHover={{ scale: 1.02 }} className="flex gap-6 items-center bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 hover:border-orange-500/50 transition-all duration-300 shadow-xl group">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500/20 to-orange-500/5 border border-orange-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500 transition-all duration-500">
                  <Mail className="text-orange-500 group-hover:text-white w-7 h-7 transition-colors" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-serif mb-2 text-white">Email Us</h4>
                  <a href="mailto:sanjitravels0310@gmail.com" className="text-slate-400 text-sm hover:text-orange-500 transition-colors break-all">
                    sanjitravels0310@gmail.com
                  </a>
                </div>
              </motion.div>

            </div>

            {/* Right Column: Premium Form Layout (Takes up 7 columns) */}
            <motion.div variants={fadeUpVariant} className="lg:col-span-7 relative group">
              
              {/* Outer Glow */}
              <div className="absolute -inset-0.5 bg-gradient-to-br from-orange-500 via-orange-400/20 to-transparent rounded-[2.5rem] blur opacity-30 group-hover:opacity-60 transition duration-1000"></div>
              
              <div className="relative bg-[#0f172a]/80 backdrop-blur-2xl border border-white/10 p-8 md:p-12 rounded-[2.5rem] shadow-2xl">
                <h3 className="text-3xl font-bold font-serif mb-8 text-white">Plan Your Next Trip</h3>
                
                <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
                  
                  {/* Name Input */}
                  <div className="relative col-span-1">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                      <User size={18} className="text-slate-500" />
                    </div>
                    <input 
                      type="text" 
                      placeholder="Your Full Name" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500 focus:bg-white/10 transition-all"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="relative col-span-1">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                      <Mail size={18} className="text-slate-500" />
                    </div>
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500 focus:bg-white/10 transition-all"
                    />
                  </div>

                  {/* Phone Input */}
                  <div className="relative col-span-1">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                      <Phone size={18} className="text-slate-500" />
                    </div>
                    <input 
                      type="tel" 
                      placeholder="Phone Number" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500 focus:bg-white/10 transition-all"
                    />
                  </div>

                  {/* Date Input */}
                  <div className="relative col-span-1">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                      <Calendar size={18} className="text-slate-500" />
                    </div>
                    <input 
                      type="date" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-4 text-slate-500 focus:text-white focus:outline-none focus:border-orange-500 focus:bg-white/10 transition-all cursor-pointer"
                    />
                  </div>

                  {/* Service Selection Dropdown */}
                  <div className="relative md:col-span-2">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                      <Briefcase size={18} className="text-slate-500" />
                    </div>
                    <select className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-4 text-slate-500 focus:text-white focus:outline-none focus:border-orange-500 focus:bg-white/10 transition-all appearance-none cursor-pointer">
                      <option value="" disabled selected>Select Service Required</option>
                      <option value="flight" className="bg-slate-900 text-white">Flight Tickets</option>
                      <option value="tour" className="bg-slate-900 text-white">Tour Packages</option>
                      <option value="visa" className="bg-slate-900 text-white">Visa Processing</option>
                      <option value="passport" className="bg-slate-900 text-white">Passport Services</option>
                      <option value="other" className="bg-slate-900 text-white">Other Inquiry</option>
                    </select>
                  </div>

                  {/* Message Textarea */}
                  <div className="relative md:col-span-2">
                    <div className="absolute top-5 left-0 pl-5 pointer-events-none">
                      <MessageSquare size={18} className="text-slate-500" />
                    </div>
                    <textarea 
                      rows="4"
                      placeholder="Tell us about your dream trip or specific requirements..." 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500 focus:bg-white/10 transition-all resize-none"
                    ></textarea>
                  </div>
                  
                  {/* Submit Button */}
                  <div className="md:col-span-2 mt-2">
                    <button className="w-full bg-gradient-to-r from-orange-500 to-orange-400 text-white font-bold text-lg rounded-2xl px-6 py-4 hover:shadow-lg hover:shadow-orange-500/40 transition-all flex items-center justify-center gap-3 group/btn">
                      Send Request
                      <Plane size={20} className="group-hover/btn:translate-x-2 group-hover/btn:-translate-y-2 transition-transform duration-300" />
                    </button>
                  </div>

                </form>
              </div>

            </motion.div>

          </div>
        </motion.div>
      </section>

      {/* =========================================
          GALLERY SECTION (New 6th Section - Infinite Auto-Scrolling)
      ========================================= */}
      <section className="w-full bg-white py-24 overflow-hidden">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
          variants={fadeUpVariant}
          className="max-w-7xl mx-auto px-6 md:px-16 lg:px-28 text-center mb-16"
        >
          <h4 className="text-orange-500 font-serif italic text-xl md:text-2xl mb-4 tracking-wider flex items-center justify-center gap-2">
            <Camera size={24} /> Travel Gallery
          </h4>
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-slate-900 leading-[1.2]">
            Capturing Perfect Moments
          </h2>
        </motion.div>

        {/* Infinite Slider Wrapper */}
        <div className="flex flex-col gap-6 relative w-full pb-10">
          
          {/* White Fade Overlays to blend edges smoothly */}
          <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none"></div>

          {/* Row 1: Left to Right Marquee */}
          <motion.div
            className="flex gap-6 w-max"
            animate={{ x: ["0%", "-50%"] }} // Scrolls perfectly by shifting exactly half its width
            transition={{ ease: "linear", duration: 40, repeat: Infinity }}
          >
            {galleryRow1.map((item, i) => (
              <div key={i} className="w-[280px] md:w-[400px] aspect-[4/3] rounded-3xl overflow-hidden shadow-md group relative flex-shrink-0 cursor-pointer">
                {/* Image */}
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                
                {/* Dark Hover Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                  <h3 className="text-white font-serif font-bold text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300 text-center px-4">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Row 2: Right to Left Marquee */}
          <motion.div
            className="flex gap-6 w-max"
            animate={{ x: ["-50%", "0%"] }} // Opposite scroll direction
            transition={{ ease: "linear", duration: 45, repeat: Infinity }}
          >
            {galleryRow2.map((item, i) => (
              <div key={i} className="w-[280px] md:w-[400px] aspect-[4/3] rounded-3xl overflow-hidden shadow-md group relative flex-shrink-0 cursor-pointer">
                {/* Image */}
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                
                {/* Dark Hover Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                  <h3 className="text-white font-serif font-bold text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300 text-center px-4">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </section>

     
<Footer />
  

    </div>
  );
}