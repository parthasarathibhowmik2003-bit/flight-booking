import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users, ArrowRight, PlaneTakeoff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function FlightSearch() {
  const navigate = useNavigate();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [classType, setClassType] = useState('Economy');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect to results (simulated)
    navigate(`/search?from=${from}&to=${to}`);
  };

  const results = [
    { id: '1', airline: 'IndiGo', flight: '6E 502', dep: '10:00 AM', arr: '02:30 PM', price: '₹6,420', duration: '4h 30m' },
    { id: '2', airline: 'Air India', flight: 'AI 121', dep: '01:15 PM', arr: '05:45 PM', price: '₹8,740', duration: '4h 30m' },
    { id: '3', airline: 'Vistara', flight: 'UK 944', dep: '03:45 PM', arr: '08:15 PM', price: '₹12,950', duration: '4h 30m' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-[200] mb-4 tracking-tighter">Find Your Next <span className="text-orbital-cyan font-[700]">Destination</span></h1>
        <p className="text-gray-400 font-light uppercase tracking-[1px] text-xs">Search across India's largest domestic & international network</p>
      </div>

      <motion.form 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSearch} 
        className="orbital-search-container mb-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase opacity-60 pl-2">From</label>
            <div className="flex items-center px-4 py-3 bg-white/10 border border-white/10 rounded-[6px] focus-within:border-orbital-cyan transition-colors">
              <MapPin className="h-4 w-4 text-orbital-cyan mr-3" />
              <input type="text" value={from} onChange={(e) => setFrom(e.target.value)} placeholder="Origin city" className="bg-transparent outline-none w-full text-white" required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase opacity-60 pl-2">To</label>
            <div className="flex items-center px-4 py-3 bg-white/10 border border-white/10 rounded-[6px] focus-within:border-orbital-cyan transition-colors">
              <MapPin className="h-4 w-4 text-orbital-cyan mr-3" />
              <input type="text" value={to} onChange={(e) => setTo(e.target.value)} placeholder="Destination city" className="bg-transparent outline-none w-full text-white" required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase opacity-60 pl-2">Departure Date</label>
            <div className="flex items-center px-4 py-3 bg-white/10 border border-white/10 rounded-[6px] focus-within:border-orbital-cyan transition-colors text-white">
              <Calendar className="h-4 w-4 text-orbital-cyan mr-3" />
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="bg-transparent outline-none w-full [color-scheme:dark]" required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase opacity-60 pl-2">Travel Class</label>
            <div className="flex items-center px-4 py-3 bg-white/10 border border-white/10 rounded-[6px] focus-within:border-orbital-cyan transition-colors">
              <Users className="h-4 w-4 text-orbital-cyan mr-3" />
              <select className="bg-transparent outline-none w-full appearance-none text-white" value={classType} onChange={(e) => setClassType(e.target.value)}>
                <option value="Economy" className="bg-orbital-blue">Economy</option>
                <option value="Business" className="bg-orbital-blue">Business</option>
                <option value="First" className="bg-orbital-blue">First Class</option>
              </select>
            </div>
          </div>
        </div>
        <button type="submit" className="btn-orbital-primary w-full tracking-[1px] uppercase py-4 flex items-center justify-center gap-2">
          Search Available Flights <ArrowRight className="h-5 w-5" />
        </button>
      </motion.form>

      {/* Results */}
      <h3 className="text-2xl font-bold mb-8 pl-2">Available Flights</h3>
      <div className="space-y-4">
        {results.map((flight) => (
          <motion.div 
            key={flight.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="group flex flex-col md:flex-row items-center justify-between p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all cursor-pointer"
            onClick={() => navigate(`/booking/${flight.flight}`)}
          >
            <div className="flex items-center gap-6 mb-6 md:mb-0">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-sky-400 transition-colors">
                <span className="font-bold text-sky-400 italic">LOGO</span>
              </div>
              <div>
                <h4 className="text-2xl font-bold">{flight.airline}</h4>
                <p className="text-sky-400 font-mono text-sm tracking-widest">{flight.flight}</p>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-12 text-center md:text-left">
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Departure</p>
                <p className="text-3xl font-light">{flight.dep}</p>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">{flight.duration}</span>
                <div className="w-32 h-[1px] bg-white/20 relative">
                   <PlaneTakeoff className="h-4 w-4 text-sky-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0B1F3A]" />
                </div>
                <span className="text-[10px] text-sky-400 mt-2 font-bold select-none tracking-widest">NON-STOP</span>
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Arrival</p>
                <p className="text-3xl font-light">{flight.arr}</p>
              </div>
            </div>

            <div className="mt-8 md:mt-0 text-right">
              <p className="text-3xl font-bold text-white mb-2">{flight.price}</p>
              <button className="bg-sky-500/10 text-sky-400 px-6 py-2 rounded-full font-bold border border-sky-500/20 group-hover:bg-sky-500 group-hover:text-white transition-all">Select</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
