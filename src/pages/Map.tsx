import React from 'react';
import { MapPin, Search, Navigation, Info, Terminal, Coffee, ShoppingBag, Wind, Droplets } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MapPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
        <div>
          <h1 className="text-5xl font-bold mb-2">Airport Map</h1>
          <p className="text-gray-400 font-light">Interactive Terminal & Gate Guide</p>
        </div>
        <div className="flex bg-white/5 border border-white/10 p-1 rounded-full">
           <button className="px-6 py-2 rounded-full bg-sky-500 text-white font-bold text-sm">Full Map</button>
           <button className="px-6 py-2 rounded-full hover:bg-white/5 text-gray-400 font-bold text-sm">Floor 1</button>
           <button className="px-6 py-2 rounded-full hover:bg-white/5 text-gray-400 font-bold text-sm">Floor 2</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
             <div className="flex items-center gap-2 mb-6">
                <Search className="h-4 w-4 text-sky-400" />
                <input type="text" placeholder="Search gates, shops..." className="bg-transparent outline-none text-xs w-full" />
             </div>
             
             <div className="space-y-4">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest pl-2">Filter By</p>
                {[
                  { name: 'Gates', icon: Terminal, count: '48' },
                  { name: 'Dining', icon: Coffee, count: '12' },
                  { name: 'Shops', icon: ShoppingBag, count: '30' },
                  { name: 'Restrooms', icon: Droplets, count: '10' },
                  { name: 'Security', icon: Wind, count: '4' }
                ].map(item => (
                   <button key={item.name} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 group transition-all">
                      <div className="flex items-center gap-3">
                         <item.icon className="h-4 w-4 text-gray-500 group-hover:text-sky-400" />
                         <span className="text-sm text-gray-300 group-hover:text-white">{item.name}</span>
                      </div>
                      <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-gray-500">{item.count}</span>
                   </button>
                ))}
             </div>
          </div>

          <div className="p-6 bg-sky-500/10 border border-sky-500/20 rounded-3xl">
             <Navigation className="h-6 w-6 text-sky-400 mb-4" />
             <h4 className="font-bold text-sm mb-1">Wayfinding Assistant</h4>
             <p className="text-xs text-gray-400 leading-relaxed font-light">Enter your gate number and we'll show you the fastest route from your current location.</p>
             <button className="mt-4 w-full bg-sky-500 py-3 rounded-xl text-xs font-bold">Start Navigation</button>
          </div>
        </div>

        {/* Map Display */}
        <div className="lg:col-span-3 relative h-[600px] bg-[#142A4A] rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl">
           <div className="absolute inset-0 z-0">
              <img 
                src="https://picsum.photos/seed/blueprint/1200/800" 
                className="w-full h-full object-cover opacity-20 grayscale scale-110" 
                referrerPolicy="no-referrer"
              />
           </div>
           
           {/* UI Simulation of Map Markers */}
           <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-10"
           >
              {[
                { top: '30%', left: '40%', name: 'Gate B12', type: 'gate' },
                { top: '60%', left: '70%', name: 'Duty Free', type: 'shop' },
                { top: '45%', left: '20%', name: 'Food Court', type: 'food' },
                { top: '80%', left: '30%', name: 'Terminal 3', type: 'terminal' }
              ].map((marker, i) => (
                <motion.div 
                  key={i}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 3, delay: i * 0.5 }}
                  style={{ top: marker.top, left: marker.left }}
                  className="absolute cursor-pointer group"
                >
                  <div className="relative">
                    <div className="w-4 h-4 bg-sky-500 rounded-full border-4 border-white shadow-lg animate-ping absolute inset-0"></div>
                    <div className="w-4 h-4 bg-sky-500 rounded-full border-4 border-white relative z-10"></div>
                    <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-white text-[#0B1F3A] px-3 py-1 rounded text-[10px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                       {marker.name}
                    </div>
                  </div>
                </motion.div>
              ))}
           </motion.div>

           {/* Controls overlay */}
           <div className="absolute bottom-10 right-10 flex flex-col gap-2 z-20">
              <button className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all text-xl">+</button>
              <button className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all text-xl">-</button>
           </div>
        </div>
      </div>
    </div>
  );
}
