import React from 'react';
import { Globe, Plane, Phone, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Airlines() {
  const airlines = [
    { name: 'Air India', region: 'India (Delhi)', desc: 'The iconic national carrier with global reach.', logo: 'AI' },
    { name: 'IndiGo', region: 'India (Gurgaon)', desc: 'India\'s leading 6E efficiency at scale.', logo: '6E' },
    { name: 'Vistara', region: 'India (Mumbai)', desc: 'Premium Full-Service experience in the sky.', logo: 'UK' },
    { name: 'Akasa Air', region: 'India (Mumbai)', desc: 'India\'s fastest growing greenest airline.', logo: 'QP' },
    { name: 'SpiceJet', region: 'India (Delhi)', desc: 'Connecting the heart of India with the world.', logo: 'SG' },
    { name: 'Air India Express', region: 'India (Kochi)', desc: 'Value-driven international connectivity.', logo: 'IX' },
    { name: 'Emirates', region: 'Middle East', desc: 'Premier partner for Middle East hub.', logo: 'EK' },
    { name: 'Singapore Airlines', region: 'East Asia', desc: 'Connecting India to the Far East.', logo: 'SQ' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-16 px-4">
        <h1 className="text-5xl font-bold mb-4 tracking-tighter">Our Airline <span className="text-sky-400">Partners</span></h1>
        <p className="text-gray-400 font-light text-lg">Connecting SkyBound International with the entire globe</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {airlines.map((airline, i) => (
          <motion.div 
            key={airline.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group p-8 bg-white/5 border border-white/10 rounded-[2.5rem] hover:border-sky-400 transition-all hover:bg-white/10"
          >
            <div className="w-20 h-20 bg-white shadow-xl rounded-3xl flex items-center justify-center mb-6 overflow-hidden group-hover:scale-110 transition-transform">
               <span className="text-sky-600 font-black text-2xl italic tracking-tighter">{airline.logo}</span>
            </div>
            <h3 className="text-2xl font-bold mb-2">{airline.name}</h3>
            <span className="text-[10px] bg-sky-500/10 text-sky-400 px-3 py-1 rounded-full font-bold uppercase tracking-widest">{airline.region}</span>
            <p className="mt-4 text-gray-400 text-sm font-light leading-relaxed">{airline.desc}</p>
            
            <div className="mt-8 pt-6 border-t border-white/5 space-y-3 opacity-0 group-hover:opacity-100 transition-opacity">
               <div className="flex items-center text-xs text-gray-500 gap-3">
                  <Phone className="h-3 w-3" /> +1 800-SBIA-{airline.logo}
               </div>
               <div className="flex items-center text-xs text-gray-500 gap-3">
                  <Globe className="h-3 w-3" /> www.{airline.name.toLowerCase().replace(/ /g, '')}.com
               </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-32 text-center p-16 bg-white/2 rounded-[3.5rem] border border-white/5 border-dashed">
         <h2 className="text-3xl font-bold mb-4">Want to land at SkyBound?</h2>
         <p className="text-gray-500 font-light mb-8 max-w-lg mx-auto">We are always expanding our network. If you are an airline operator interested in Slots at SBIA, contact our operations team.</p>
         <button className="bg-white text-black px-12 py-4 rounded-full font-bold hover:bg-gray-100 transition-all flex items-center justify-center gap-2 mx-auto">
            Contact Operations <Mail className="h-4 w-4" />
         </button>
      </div>
    </div>
  );
}
