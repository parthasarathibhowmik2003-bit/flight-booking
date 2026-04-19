import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Clock, Plane, MapPin, AlertCircle, CheckCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FlightStatus() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('f') || '');
  const [status, setStatus] = useState<any>(null);

  const checkStatus = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulated status lookup
    setStatus({
      flight: query.toUpperCase() || 'EK202',
      airline: 'Emirates',
      from: 'Dubai (DXB)',
      to: 'New York (JFK)',
      status: 'On Time',
      departure: '10:30 AM',
      arrival: '04:45 PM',
      gate: 'B12',
      terminal: '3',
      progress: 65
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-[200] mb-4 tracking-[-0.02em]"
        >
          Flight <span className="text-orbital-cyan font-[700]">Live</span> Status
        </motion.h1>
        <p className="text-gray-400 font-light text-sm tracking-[1px] uppercase opacity-70">Minute-by-minute updates for Orbital International</p>
      </div>

      <form onSubmit={checkStatus} className="max-w-xl mx-auto mb-16 px-4">
        <div className="flex p-2 bg-white/5 border border-white/10 rounded-xl focus-within:border-orbital-cyan transition-all shadow-2xl">
           <Search className="h-6 w-6 text-gray-500 m-3" />
           <input 
            type="text" 
            placeholder="Enter flight number (e.g. EK 202)" 
            className="bg-transparent outline-none flex-1 text-white placeholder:text-gray-600 font-bold tracking-widest uppercase"
            value={query}
            onChange={e => setQuery(e.target.value)}
           />
           <button type="submit" className="btn-orbital-primary uppercase tracking-[1px] px-8">Track</button>
        </div>
      </form>

      <AnimatePresence>
        {status && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-black/30 border border-white/10 rounded-[16px] overflow-hidden backdrop-blur-xl shadow-2xl"
          >
            <div className="p-10 border-b border-white/10 flex flex-col md:flex-row justify-between items-start gap-8">
               <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-orbital-cyan/10 rounded-xl flex items-center justify-center border border-orbital-cyan/20">
                     <Plane className="h-8 w-8 text-orbital-cyan" />
                  </div>
                  <div>
                     <h2 className="text-4xl font-bold tracking-tighter text-orbital-cyan">{status.flight}</h2>
                     <p className="text-gray-400 font-[700] uppercase tracking-widest text-[10px]">{status.airline}</p>
                  </div>
               </div>
               <div className="text-right">
                  <span className={`px-4 py-2 rounded-full font-bold text-[10px] border uppercase tracking-widest ${
                    status.status === 'On Time' ? 'bg-orbital-mint/10 text-orbital-mint border-orbital-mint/20' : 'bg-orbital-red/10 text-orbital-red border-orbital-red/20'
                  }`}>
                     {status.status}
                  </span>
                  <p className="mt-4 text-[10px] text-gray-500 font-mono uppercase tracking-widest">Last updated: Just now</p>
               </div>
            </div>

            <div className="p-10">
               <div className="flex justify-between items-center mb-12">
                  <div className="text-center md:text-left">
                     <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2">Departure</p>
                     <p className="text-4xl font-[200] mb-1">{status.departure}</p>
                     <p className="font-bold text-orbital-cyan text-sm tracking-[1px] uppercase">{status.from}</p>
                  </div>
                  
                  <div className="flex-1 px-12 relative hidden md:block">
                     <div className="h-[1px] bg-white/10 w-full relative">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${status.progress}%` }}
                          className="h-full bg-orbital-cyan relative"
                        >
                           <Plane className="h-4 w-4 text-orbital-cyan absolute right-0 top-1/2 -translate-y-1/2 rotate-90" />
                        </motion.div>
                     </div>
                  </div>

                  <div className="text-center md:text-right">
                     <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2">Arrival</p>
                     <p className="text-4xl font-[200] mb-1">{status.arrival}</p>
                     <p className="font-bold text-orbital-cyan text-sm tracking-[1px] uppercase">{status.to}</p>
                  </div>
               </div>

               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-6 bg-white/[0.03] rounded-xl border border-white/5 text-center">
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1 opacity-50">Gate</p>
                    <p className="text-2xl font-[700] text-orbital-cyan">{status.gate}</p>
                  </div>
                  <div className="p-6 bg-white/[0.03] rounded-xl border border-white/5 text-center">
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1 opacity-50">Terminal</p>
                    <p className="text-2xl font-[700] text-orbital-cyan">{status.terminal}</p>
                  </div>
                  <div className="p-6 bg-white/[0.03] rounded-xl border border-white/5 text-center">
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1 opacity-50">Belt</p>
                    <p className="text-2xl font-[700] text-orbital-cyan">08</p>
                  </div>
                  <div className="p-6 bg-white/[0.03] rounded-xl border border-white/5 text-center">
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1 opacity-50">Aircraft</p>
                    <p className="text-xl font-[700] text-orbital-cyan">A380-800</p>
                  </div>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-16 bg-orbital-orange/10 border border-orbital-orange/20 p-6 rounded-xl flex gap-4 items-start">
         <AlertCircle className="h-5 w-5 text-orbital-orange shrink-0 mt-0.5" />
         <div>
            <h4 className="text-orbital-orange font-bold text-[10px] uppercase tracking-widest mb-1">Travel Advisory</h4>
            <p className="text-white/60 text-sm font-light leading-relaxed">Due to heavy fog in the North Atlantic, some UK-bound flights may experience delays. Check the Orbital app for mobile notifications.</p>
         </div>
      </div>
    </div>
  );
}
