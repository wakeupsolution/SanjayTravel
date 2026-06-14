import React from 'react';
import { X } from 'lucide-react';

export default function BookingModal({ isOpen, onClose, selectedPackage }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl w-full max-w-md p-8 relative shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-900"><X /></button>
        <h2 className="text-2xl font-bold font-serif mb-6">Book {selectedPackage.title}</h2>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="text" 
            placeholder="Your Name" 
            className="w-full p-4 border rounded-xl" 
            required
          />
          <input 
            type="tel" 
            placeholder="Mobile Number" 
            className="w-full p-4 border rounded-xl" 
            required
          />
          <input 
            type="text" 
            readOnly 
            value={`Service: ${selectedPackage.title}`} 
            className="w-full p-4 bg-slate-100 rounded-xl" 
          />
          <input 
            type="text" 
            readOnly 
            value={`Amount: ₹${selectedPackage.price}`} 
            className="w-full p-4 bg-slate-100 rounded-xl" 
          />
          <button className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold hover:bg-orange-600 transition-colors">
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
}