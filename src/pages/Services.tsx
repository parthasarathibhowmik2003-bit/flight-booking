import React from 'react';
import { motion } from 'framer-motion';
import { Map, Info, Compass, Shield, Wifi, Coffee, ShoppingBag, Car, Navigation } from 'lucide-react';

export default function Services() {
  const categories = [
    { name: 'Lounge', icon: Coffee, items: [
      { name: 'Sky Club Premier', location: 'Terminal 3, Level 2', desc: 'Complimentary buffet, showers, and nap pods.', img: 'https://picsum.photos/seed/lounge1/800/600' },
      { name: 'Royal Emirates Lounge', location: 'Terminal 1, Gate B', desc: 'World-class service for First & Business class.', img: 'https://picsum.photos/seed/lounge2/800/600' }
    ]},
    { name: 'Shopping', icon: ShoppingBag, items: [
      { name: 'Azure Duty Free', location: 'All Terminals', desc: 'Perfumes, spirits, and luxury apparel.', img: 'https://picsum.photos/seed/shop1/800/600' },
      { name: 'The Watch Gallery', location: 'Terminal 3', desc: 'Exclusive timepieces from Swiss masters.', img: 'https://picsum.photos/seed/shop2/800/600' }
    ]},
    { name: 'Logistics', icon: Car, items: [
      { name: 'Premium Parking', location: 'Entry P1/P5', desc: 'Valet services and electric charging.', img: 'https://picsum.photos/seed/parking/800/600' },
      { name: 'FastTrack Security', location: 'Check-in A', desc: 'Priority clearance for elite members.', img: 'https://picsum.photos/seed/security/800/600' }
    ]}
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4">Airport Services</h1>
        <p className="text-gray-400 text-lg font-light">Explore our world-class amenities designed for your comfort</p>
      </div>

      <div className="space-y-24">
        {categories.map((cat, idx) => (
          <section key={cat.name}>
            <div className="flex items-center gap-4 mb-8">
              <cat.icon className="h-8 w-8 text-sky-400" />
              <h2 className="text-3xl font-bold tracking-tight">{cat.name}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {cat.items.map((item, i) => (
                <motion.div 
                  key={item.name}
                  whileHover={{ y: -5 }}
                  className="group relative overflow-hidden rounded-3xl bg-white/5 border border-white/10"
                >
                  <img src={item.img} alt={item.name} className="w-full h-64 object-cover brightness-75 group-hover:brightness-100 transition-all duration-500" referrerPolicy="no-referrer" />
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold">{item.name}</h3>
                      <span className="text-xs bg-sky-500/20 text-sky-400 px-3 py-1 rounded-full font-bold uppercase tracking-wider">{item.location}</span>
                    </div>
                    <p className="text-gray-400 font-light leading-relaxed">{item.desc}</p>
                    <button className="mt-6 flex items-center gap-2 text-sky-400 font-bold hover:gap-4 transition-all">
                      Learn More <Navigation className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Connectivity Section */}
      <section className="mt-32 p-12 rounded-[3rem] bg-gradient-to-br from-sky-500/20 to-indigo-500/20 border border-white/10 text-center">
        <Wifi className="h-16 w-16 text-sky-400 mx-auto mb-8" />
        <h2 className="text-4xl font-bold mb-4">Ultra-Fast 5G Wi-Fi</h2>
        <p className="text-gray-300 max-w-2xl mx-auto font-light text-lg mb-8">
          SkyBound International is proud to offer complimentary 5G connectivity with speeds up to 1Gbps, 
          ensuring you stay connected with what matters most.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-sky-500 text-white px-8 py-3 rounded-full font-bold hover:bg-sky-600 transition-all">Connect Now</button>
          <button className="border border-white/20 text-white px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-all">Guide</button>
        </div>
      </section>
    </div>
  );
}
