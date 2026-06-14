"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  Clock,
  MapPin,
  Mail,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 w-full z-50 text-white">
      
      {/* TOP BAR */}
      <div className="hidden md:flex justify-between items-center px-16 py-3 bg-black/20 backdrop-blur-md border-b border-white/10 text-xs font-medium">
        <div className="flex space-x-6">
          <div className="flex items-center space-x-2">
            <Clock size={14} className="text-orange-500" />
            <span>Mon-Sat: 9am - 6pm</span>
          </div>

          <div className="flex items-center space-x-2">
            <MapPin size={14} className="text-orange-500" />
            <span>Chennai, India</span>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Mail size={14} className="text-orange-500" />
            <span>sanjitravels0310@gmail.com</span>
          </div>

          <div className="flex items-center space-x-4 border-l border-white/20 pl-4">
            <a href="#">
              <FaFacebook size={14} />
            </a>

            <a href="#">
              <FaInstagram size={14} />
            </a>

            <a href="#">
              <FaTwitter size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* MAIN NAVIGATION */}
      <nav className="flex justify-between items-center px-8 md:px-16 py-5">
        <Link href="/">
          <img
            src="/sanjaytravellogo.png"
            alt="Logo"
            className="h-16 w-auto object-contain cursor-pointer"
          />
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex space-x-10 font-bold uppercase tracking-wide text-sm items-center">
          
          <li>
            <Link
              href="/"
              className="hover:text-orange-500 transition-colors"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              href="/about"
              className="hover:text-orange-500 transition-colors"
            >
              About Us
            </Link>
          </li>

          <li>
            <Link
              href="/Packages"
              className="hover:text-orange-500 transition-colors"
            >
              Packages
            </Link>
          </li>

          {/* SERVICES DROPDOWN */}
          <li
            className="relative"
            onMouseEnter={() => setDesktopServicesOpen(true)}
            onMouseLeave={() => setDesktopServicesOpen(false)}
          >
            <div className="flex items-center cursor-pointer hover:text-orange-500">
              Services
              <ChevronDown size={16} className="ml-1" />
            </div>

            <AnimatePresence>
              {desktopServicesOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="absolute top-full left-0 mt-3 w-72 bg-white text-slate-900 rounded-lg shadow-xl py-3"
                >
                  <li className="px-5 py-3 hover:bg-orange-50">
                    <Link href="/services/flights">
                      International & Domestic Flights
                    </Link>
                  </li>

                  <li className="px-5 py-3 hover:bg-orange-50">
                    <Link href="/services/bus-train">
                      Bus and Train Booking
                    </Link>
                  </li>

                  <li className="px-5 py-3 hover:bg-orange-50">
                    <Link href="/services/passport-visa">
                      Passport & Visa consulting
                    </Link>
                  </li>
                </motion.ul>
              )}
            </AnimatePresence>
          </li>

          <li>
            <Link
              href="/Contactus"
              className="hover:text-orange-500 transition-colors"
            >
              Contact Us
            </Link>
          </li>
        </ul>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden z-50 p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 bg-slate-950 z-40 flex flex-col items-center justify-center space-y-8"
          >
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="text-3xl font-serif font-bold hover:text-orange-500"
            >
              Home
            </Link>

            <Link
              href="/about"
              onClick={() => setIsOpen(false)}
              className="text-3xl font-serif font-bold hover:text-orange-500"
            >
              About Us
            </Link>

            <Link
              href="/Packages"
              onClick={() => setIsOpen(false)}
              className="text-3xl font-serif font-bold hover:text-orange-500"
            >
              Packages
            </Link>

            <div className="flex flex-col items-center">
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="text-3xl font-serif font-bold flex items-center gap-2 hover:text-orange-500"
              >
                Services
                <ChevronDown
                  className={
                    servicesOpen ? "rotate-180 transition-transform" : ""
                  }
                />
              </button>

              {servicesOpen && (
                <div className="flex flex-col items-center text-sm mt-4 space-y-4 text-slate-400">
                  <Link href="/services/flights">
                    International & Domestic Flights
                  </Link>

                  <Link href="/services/bus-train">
                    Bus and Train Booking
                  </Link>

                  <Link href="/services/passport-visa">
                    Passport & Visa Services
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/Contactus"
              onClick={() => setIsOpen(false)}
              className="text-3xl font-serif font-bold hover:text-orange-500"
            >
              Contact Us
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}