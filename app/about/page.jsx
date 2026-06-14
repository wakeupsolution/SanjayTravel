"use client";
import Header from '../components/header';
import Footer from '../components/footer'; 
import React from 'react';
import { Target, Lightbulb, Heart, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="w-full bg-slate-50 font-sans">
       <Header />
    
      {/* =========================================
          NEW TOP HERO IMAGE SECTION
      ========================================= */}
      <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=2000" 
          alt="Travel Hero" 
          className="absolute inset-0 w-full h-full object-cover" 
        />                    
        <div className="absolute inset-0 bg-black/50" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1 }}
          className="relative z-10 text-center text-white"
        >
          <h1 className="text-5xl md:text-7xl font-bold font-serif mb-4">About Us</h1>
          <p className="text-lg md:text-xl font-light tracking-widest uppercase opacity-90">Discover the Sanjay Travels Difference</p>
        </motion.div>
      </section>

      {/* =========================================
          SECTION 1: ABOUT US STORY
      ========================================= */}
      <section className="relative py-24 px-6 md:px-16 lg:px-28 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h4 className="text-orange-500 font-serif italic text-2xl mb-4">Our Story</h4>
            <h2 className="text-4xl md:text-5xl font-bold font-serif text-slate-900 leading-tight mb-6">
              Crafting Unforgettable Journeys Since 2026
            </h2>
            <p className="text-slate-600 leading-relaxed mb-8">
              At Sanjay Travels, we believe travel is more than just reaching a destination—it's about the stories, the people, and the moments that stay with you forever. Based in the heart of Chennai, we have dedicated ourselves to turning travel dreams into seamless realities.
            </p>
            <div className="flex gap-4">
              <div className="p-4 border-l-4 border-orange-500 bg-orange-50">
                <h5 className="font-bold text-slate-900 text-lg">Reliable Service</h5>
                <p className="text-sm text-slate-600">Expertly planned itineraries.</p>
              </div>
              <div className="p-4 border-l-4 border-slate-900 bg-slate-100">
                <h5 className="font-bold text-slate-900 text-lg">Best Value</h5>
                <p className="text-sm text-slate-600">Luxury within your budget.</p>
              </div>
            </div>
          </motion.div>
          <div className="relative aspect-square">
            <img src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&q=80&w=800" alt="Travel" className="w-full h-full object-cover rounded-3xl shadow-2xl" />
            <div className="absolute -bottom-10 -left-10 bg-slate-900 text-white p-8 rounded-2xl shadow-xl w-64">
              <h3 className="text-4xl font-bold text-orange-500 mb-2">10+</h3>
              <p className="text-sm font-medium">Years of experience in creating smiles.</p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 2: VISION, MISSION & VALUES
      ========================================= */}
      <section className="py-24 px-6 md:px-16 lg:px-28 bg-slate-900 text-white">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-serif mb-4">Our Core Philosophy</h2>
            <p className="text-slate-400">Guiding principles that define our commitment to you.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: "Our Vision", desc: "To be the most trusted travel partner, connecting travelers to the world's most beautiful destinations with integrity." },
              { icon: Lightbulb, title: "Our Mission", desc: "To provide stress-free, personalized travel experiences that exceed expectations through innovation and excellence." },
              { icon: Heart, title: "Our Values", desc: "Customer-first approach, transparency, passion for discovery, and sustainable travel practices." }
            ].map((item, i) => (
              <motion.div key={i} variants={itemVariants} className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-orange-500 transition-colors">
                <item.icon className="w-12 h-12 text-orange-500 mb-6" />
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
{/* =========================================
    SECTION: TESTIMONIALS (Sliding 3-Card Groups)
========================================= */}
<section className="py-24 bg-white overflow-hidden">
  <div className="max-w-7xl mx-auto text-center mb-16 px-6">
    <h4 className="text-orange-500 font-serif italic text-xl mb-4">Client Feedback</h4>
    <h2 className="text-4xl font-bold font-serif text-slate-900">Loved by Our Travelers</h2>
  </div>

  <div className="relative w-full">
    <motion.div 
      className="flex gap-8 px-8"
      animate={{ x: ["0%", "-66.6%"] }} // Slides through the sets
      transition={{ ease: "linear", duration: 40, repeat: Infinity }}
    >
      {[
        // Group 1
        [
          { name: "Anitha Rajendran", role: "Chennai", quote: "Sanjay Travels transformed our dream vacation into reality. Absolutely unmatched service!" },
          { name: "Sundar Venkatesh", role: "USA Client", quote: "Managing our travel plans from abroad was so easy with their weekly updates. Outstanding!" },
          { name: "Padma Murugesh", role: "JV Partner", quote: "The travel itinerary was explained clearly and the terms were very fair. A great partnership." }
        ],
        // Group 2
        [
          { name: "Ramesh Chandran", role: "Business Traveler", quote: "Delivered our tour package exactly as promised — on time and within budget." },
          { name: "Meena Kumari", role: "Family Tour", quote: "Our family trip to North India was magical, all thanks to their expert planning." },
          { name: "Vijay Kumar", role: "Solo Backpacker", quote: "Best budget planning I have ever experienced. Highly recommended for solo travelers." }
        ],
        // Group 3
        [
          { name: "Suresh Babu", role: "Honeymoon Couple", quote: "They made our honeymoon so special and stress-free. Every detail was covered." },
          { name: "Lakshmi Priya", role: "Pilgrimage Tour", quote: "Well-organized temple visits. Very respectful and helpful staff throughout the journey." },
          { name: "Karthik Raja", role: "Corporate Client", quote: "Seamless visa processing and flight bookings. They are our go-to for all travel." }
        ]
      ].map((group, groupIndex) => (
        <div key={groupIndex} className="flex gap-8 min-w-[100%] md:min-w-[33.3%]">
          {group.map((review, i) => (
            <div 
              key={i} 
              className="bg-[#fcfbf9] p-8 rounded-lg border border-slate-200 shadow-sm flex-shrink-0 w-full flex flex-col items-start text-left"
            >
              <div className="text-orange-300 text-5xl font-serif mb-6">“</div>
              <p className="text-slate-600 italic leading-relaxed mb-8 flex-grow">"{review.quote}"</p>
              
              <div className="flex items-center gap-4 mt-auto border-t pt-6 w-full">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {review.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{review.name}</h4>
                  <p className="text-orange-500 text-xs uppercase tracking-wider">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </motion.div>
  </div>
</section>
      <Footer />
    </div>
  );
}