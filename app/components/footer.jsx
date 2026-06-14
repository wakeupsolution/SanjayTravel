import React from 'react';
import { Plane, MapPin, Phone, Mail, Send, ArrowRight } from 'lucide-react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

export default function Footer() {
  return (
    // Main dark navy background matching the design
    <footer className="w-full bg-[#0a1128] text-slate-300 py-16 px-6 md:px-16 lg:px-28 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* ==================== TOP ROW: 4 COLUMNS ==================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1: Brand Info */}
          <div className="flex flex-col items-start text-left">
            <div className="flex items-center gap-2 mb-6">
              <Plane className="w-8 h-8 text-orange-500" strokeWidth={1.5} />
              <h3 className="text-2xl font-bold text-white tracking-wide font-serif">Sanjay Travels</h3>
            </div>
            <p className="text-slate-400 leading-relaxed text-sm">
              Providing world-class travel planning with a focus on comfortable experiences and budget-friendly packages. Your journey is our priority.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Our Destinations', 'Tour Packages', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href="#" className="flex items-center gap-2 text-slate-400 hover:text-orange-500 transition-colors duration-300 group">
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Services</h4>
            <ul className="space-y-4">
              {['Flight Tickets', 'Bus & Train Tickets', 'Visa Processing', 'Passport Services', 'Temple Visits'].map((service) => (
                <li key={service}>
                  <a href="#" className="flex items-center gap-2 text-slate-400 hover:text-orange-500 transition-colors duration-300 group">
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

         {/* Column 4: Google Map Location */}
          <div className="flex flex-col items-start text-left">
            <h4 className="text-xl font-bold text-white mb-6">Find Our Office</h4>
            <div className="w-full h-48 rounded-xl overflow-hidden border border-slate-800 shadow-inner">
              <iframe
                src="https://maps.google.com/maps?q=S4,%20Srinivasa%20Towers,%20Plot%20No.119,%20II%20Main%20Road,%20Kolathur,%20Chennai%20-%20600099&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sanjay Travels Location"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Divider Line */}
        <div className="w-full h-px bg-slate-800 my-10"></div>

        {/* ==================== MIDDLE ROW: CONTACT INFO ==================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-center mb-10">
          
          {/* Location */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#111c3d] flex items-center justify-center flex-shrink-0">
              <MapPin className="text-orange-500 w-5 h-5" />
            </div>
            <div>
              <h5 className="text-white font-bold mb-1">Our Location</h5>
              <p className="text-slate-400 text-sm leading-relaxed">
                S4, Srinivasa Towers, Plot No.119,<br />
                II Main Road, Kolathur.<br />
                Chennai - 600 099
              </p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#111c3d] flex items-center justify-center flex-shrink-0">
              <Phone className="text-orange-500 w-5 h-5" />
            </div>
            <div>
              <h5 className="text-white font-bold mb-1">Phone Number</h5>
              <p className="text-slate-400 text-sm mb-0.5">+91 73586 35199</p>
              <p className="text-slate-400 text-sm">+91 88384 08119</p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#111c3d] flex items-center justify-center flex-shrink-0">
              <Mail className="text-orange-500 w-5 h-5" />
            </div>
            <div>
              <h5 className="text-white font-bold mb-1">Email Address</h5>
              <a href="mailto:sanjitravels0310@gmail.com" className="text-slate-400 text-sm hover:text-orange-500 transition-colors break-all">
                sanjitravels0310@gmail.com
              </a>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex justify-start lg:justify-end gap-3 mt-4 lg:mt-0">
            <a href="#" className="w-10 h-10 rounded-full bg-[#111c3d] hover:bg-orange-500 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300">
              <FaFacebookF size={16} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-[#111c3d] hover:bg-orange-500 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300">
              <FaTwitter size={16} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-[#111c3d] hover:bg-orange-500 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300">
              <FaInstagram size={16} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-[#111c3d] hover:bg-orange-500 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300">
              <FaLinkedinIn size={16} />
            </a>
          </div>

        </div>

        {/* ==================== BOTTOM ROW: COPYRIGHT ==================== */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-slate-800">
          <p className="text-slate-500 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Sanjay Travels. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <span className="text-slate-500 text-sm">Designed by</span>
            <img 
            onClick={() => (window.location.href = 'https://wakeupsolution.com/')}}
              src="/wakeup.png" 
              alt="WakeUp Solution Logo" 
              className="h-8 w-auto object-contain" 
            />
          </div>
        </div>

      </div>
    </footer>
  );
}