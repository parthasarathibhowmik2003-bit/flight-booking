import React, { useState } from 'react';
import { Ticket, Search, CheckCircle, ChevronRight, QrCode, ShieldCheck, Plane } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CheckIn() {
  const [step, setStep] = useState(1);
  const [bookingId, setBookingId] = useState('');
  const [lastName, setLastName] = useState('');

  const handleNext = (e?: React.FormEvent) => {
    e?.preventDefault();
    setStep(s => s + 1);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4 tracking-tighter">Web <span className="text-sky-400">Check-in</span></h1>
        <p className="text-gray-400 font-light">Fast-track your journey. Check-in from anywhere up to 48h before flight.</p>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-xl mx-auto bg-white/5 border border-white/10 p-10 rounded-[3rem] shadow-2xl backdrop-blur-xl"
          >
            <form onSubmit={handleNext} className="space-y-8">
              <div className="space-y-4">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest pl-2">Booking Reference (PNR)</label>
                <div className="flex items-center px-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus-within:border-sky-400 transition-all">
                  <Ticket className="h-5 w-5 text-sky-400 mr-3" />
                  <input 
                    type="text" 
                    placeholder="e.g. SKY49X" 
                    className="bg-transparent outline-none w-full text-white font-mono tracking-widest placeholder:font-sans placeholder:tracking-normal"
                    value={bookingId}
                    onChange={e => setBookingId(e.target.value)}
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-4">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest pl-2">Passenger Last Name</label>
                <div className="flex items-center px-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus-within:border-sky-400 transition-all">
                  <Search className="h-5 w-5 text-sky-400 mr-3" />
                  <input 
                    type="text" 
                    placeholder="Enter your family name" 
                    className="bg-transparent outline-none w-full text-white"
                    value={lastName}
                    onChange={e => setLastName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="w-full bg-sky-500 text-white font-bold py-5 rounded-2xl hover:bg-sky-600 transition-all shadow-xl shadow-sky-500/20 flex items-center justify-center gap-2">
                Continue to Check-in <ChevronRight className="h-5 w-5" />
              </button>
            </form>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/5 border border-white/10 p-10 rounded-[3rem] text-center"
          >
            <ShieldCheck className="h-16 w-16 text-sky-400 mx-auto mb-8" />
            <h2 className="text-3xl font-bold mb-4">Security Clearance</h2>
            <p className="text-gray-400 font-light mb-12 max-w-lg mx-auto">
              Please confirm you are not carrying any restricted items in your cabin baggage. 
              Review the international safety guidelines.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
               <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-left flex items-center gap-4">
                  <CheckCircle className="h-5 w-5 text-emerald-400" />
                  <span className="text-sm">No flammable liquids</span>
               </div>
               <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-left flex items-center gap-4">
                  <CheckCircle className="h-5 w-5 text-emerald-400" />
                  <span className="text-sm">No sharp objects</span>
               </div>
            </div>
            <button onClick={handleNext} className="w-full bg-sky-500 py-4 rounded-xl font-bold">I Confirm & Finalize</button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-sm mx-auto bg-white p-8 rounded-[3rem] text-black shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-sky-500"></div>
            <div className="text-center mb-10">
               <h3 className="text-xl font-bold tracking-tighter">BOARDING PASS</h3>
               <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">SkyBound International</p>
            </div>

            <div className="flex justify-between items-center mb-10">
               <div>
                  <p className="text-[10px] text-gray-500 uppercase font-bold">From</p>
                  <p className="text-3xl font-bold">DXB</p>
                  <p className="text-xs text-gray-400">Dubai</p>
               </div>
               <Plane className="h-6 w-6 text-sky-500 rotate-90" />
               <div className="text-right">
                  <p className="text-[10px] text-gray-500 uppercase font-bold">To</p>
                  <p className="text-3xl font-bold">JFK</p>
                  <p className="text-xs text-gray-400">New York</p>
               </div>
            </div>

            <div className="space-y-6 mb-12">
               <div className="flex justify-between border-b pb-4 border-gray-100">
                  <span className="text-xs text-gray-400 uppercase font-bold">Passenger</span>
                  <span className="font-bold uppercase">{lastName || 'Guest'}</span>
               </div>
               <div className="flex justify-between border-b pb-4 border-gray-100">
                  <span className="text-xs text-gray-400 uppercase font-bold">Flight</span>
                  <span className="font-bold text-sky-600">EK202</span>
               </div>
               <div className="flex justify-between">
                  <span className="text-xs text-gray-400 uppercase font-bold">Seat</span>
                  <span className="font-bold">12A</span>
               </div>
            </div>

            <div className="flex flex-col items-center">
               <div className="p-4 border-2 border-gray-100 rounded-2xl mb-4">
                  <QrCode className="h-24 w-24 text-black" />
               </div>
               <p className="text-[10px] font-mono text-gray-400 uppercase">SB-9283-DXB-JFK</p>
            </div>

            <button onClick={() => setStep(1)} className="mt-12 w-full border border-gray-200 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-gray-50 transition-all">Download PDF</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
