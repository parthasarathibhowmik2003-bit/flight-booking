import React, { useState, useEffect } from 'react';
import { Search, PlaneTakeoff, PlaneLanding, MapPin, Calendar, ArrowRight, Shield, Coffee, ShoppingBag, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { collection, query, limit, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Flight } from '../types';

export default function Home() {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [activeTab, setActiveTab] = useState<'departure' | 'arrival'>('departure');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Simulated Flight Board Data (Fetch from Firestore)
    const q = query(collection(db, 'flights'), limit(10));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const flightData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Flight));
      setFlights(flightData);
    });
    return () => unsubscribe();
  }, []);

  // Mock data for initial fill if DB is empty
  const mockFlights: Flight[] = [
    { id: '1', flightNumber: 'EK202', airline: 'Emirates', origin: 'Dubai', destination: 'New York', departureTime: '10:30', arrivalTime: '16:45', status: 'On Time', gate: 'B12', terminal: '3', price: 850 },
    { id: '2', flightNumber: 'SQ308', airline: 'Singapore Airlines', origin: 'Singapore', destination: 'London', departureTime: '11:15', arrivalTime: '18:30', status: 'Delayed', gate: 'A05', terminal: '2', price: 920 },
    { id: '3', flightNumber: 'AI101', airline: 'Air India', origin: 'Delhi', destination: 'San Francisco', departureTime: '02:00', arrivalTime: '06:00', status: 'Boarding', gate: 'C22', terminal: '3', price: 780 },
    { id: '4', flightNumber: 'QR741', airline: 'Qatar Airways', origin: 'Doha', destination: 'Paris', departureTime: '09:45', arrivalTime: '14:20', status: 'On Time', gate: 'D08', terminal: '1', price: 650 },
    { id: '5', flightNumber: '6E502', airline: 'IndiGo', origin: 'Mumbai', destination: 'Bangkok', departureTime: '14:00', arrivalTime: '19:30', status: 'Landed', gate: 'E03', terminal: '2', price: 150 },
  ];

  const displayedFlights = flights.length > 0 ? flights : mockFlights;

  return (
    <div className="animate-in fade-in duration-700 min-h-[calc(100vh-90px)] flex flex-col">
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-[20px] p-[20px] bg-[radial-gradient(circle_at_10%_20%,rgba(0,209,255,0.05)_0%,transparent_50%)]">
        {/* Left Section: Hero & Search */}
        <div className="flex flex-col justify-center px-[20px]">
          <div className="hero-text">
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[48px] leading-[1.1] mb-[10px] font-[200]"
            >
              India's <b className="font-[700] text-orbital-cyan">Premier</b> Aviation <br />Experience.
            </motion.h1>
            <p className="opacity-60 text-[14px] mt-[10px]">T3 Terminal - Connected via DigiYatra Facial Recognition</p>
          </div>

          <div className="orbital-search-container mt-[30px]">
            <div className="flex gap-[20px] mb-[20px] text-[11px] uppercase tracking-[1px]">
              <span className="opacity-100 text-orbital-orange cursor-pointer">Track PNR</span>
              <span className="opacity-50 cursor-pointer hover:opacity-80 transition-opacity">Airport Metro</span>
              <span className="opacity-50 cursor-pointer hover:opacity-80 transition-opacity">Visa Info</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-[15px]">
              <div className="flex flex-col gap-[5px]">
                <label className="text-[10px] uppercase opacity-60">Flight Number</label>
                <input 
                  type="text" 
                  placeholder="e.g. EK 201" 
                  className="bg-white/10 border border-white/10 rounded-[6px] p-[12px] text-white outline-none focus:border-orbital-cyan transition-colors"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-[5px]">
                <label className="text-[10px] uppercase opacity-60">Destination</label>
                <input type="text" placeholder="City or Airport" className="bg-white/10 border border-white/10 rounded-[6px] p-[12px] text-white outline-none focus:border-orbital-cyan transition-colors" />
              </div>
              <button 
                onClick={() => navigate(`/search?q=${searchQuery}`)}
                className="btn-orbital-primary self-end h-[45px] flex items-center justify-center uppercase tracking-[1px]"
              >
                SEARCH
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-[15px] mt-[30px]">
            {[
              { icon: '✈', label: 'DigiYatra', href: '/check-in' },
              { icon: '🚕', label: 'Prepaid Taxi', href: '/services' },
              { icon: '🥘', label: 'Vistara Lounge', href: '/services' },
              { icon: '🚉', label: 'Delhi Metro', href: '/services' }
            ].map(service => (
              <Link 
                key={service.label}
                to={service.href} 
                className="bg-white/[0.03] border border-white/[0.05] rounded-[10px] p-[15px] text-center hover:bg-white/[0.08] transition-all group"
              >
                <i className="block text-[18px] mb-[8px] text-orbital-cyan not-italic group-hover:scale-110 transition-transform">{service.icon}</i>
                <span className="text-[11px] uppercase tracking-[1px] opacity-70 group-hover:opacity-100">{service.label}</span>
              </Link>
            ))}
          </div>

          <div className="flex gap-[40px] mt-[40px] border-t border-white/10 pt-[20px]">
            <div className="stat-item">
              <span className="block text-[24px] font-[700]">420+</span>
              <span className="text-[10px] uppercase opacity-50 block">Daily Flights</span>
            </div>
            <div className="stat-item">
              <span className="block text-[24px] font-[700]">2.5 Cr</span>
              <span className="text-[10px] uppercase opacity-50 block">Annual Footfall</span>
            </div>
            <div className="stat-item">
              <span className="block text-[24px] font-[700]">₹1.2K Cr</span>
              <span className="text-[10px] uppercase opacity-50 block">Duty Free Revenue</span>
            </div>
          </div>
        </div>

        {/* Right Section: Flight Board */}
        <aside className="bg-black/30 rounded-[16px] border border-white/[0.05] flex flex-col overflow-hidden max-h-[calc(100vh-140px)]">
          <div className="p-[20px] border-b border-white/10 flex justify-between items-center">
            <h2 className="text-[14px] uppercase tracking-[1px] font-bold">Live Departures</h2>
            <div className="text-[10px] opacity-50">Auto-refresh in 45s</div>
          </div>
          <div className="flex-1 overflow-y-auto overflow-x-hidden text-[12px]">
            <div className="grid grid-cols-[60px_80px_1fr_100px] p-[15px_20px] border-b border-white/[0.03] opacity-50 text-[10px] uppercase">
              <div>Time</div>
              <div>Flight</div>
              <div>Dest</div>
              <div>Status</div>
            </div>
            {displayedFlights.map((flight) => (
              <div 
                key={flight.id} 
                className="grid grid-cols-[60px_80px_1fr_100px] p-[15px_20px] border-b border-white/[0.03] hover:bg-white/[0.05] cursor-pointer transition-colors"
                onClick={() => navigate(`/status?f=${flight.flightNumber}`)}
              >
                <div className="font-mono text-gray-400">{flight.departureTime}</div>
                <div className="text-orbital-cyan font-bold">{flight.flightNumber}</div>
                <div className="truncate pr-2">{flight.destination}</div>
                <div className={`font-bold text-[10px] uppercase ${
                  flight.status === 'On Time' ? 'text-white' :
                  flight.status === 'Delayed' ? 'text-orbital-red' :
                  flight.status === 'Boarding' ? 'text-orbital-mint' :
                  'text-gray-500'
                }`}>
                  {flight.status}
                </div>
              </div>
            ))}
          </div>
          <Link 
            to="/status" 
            className="p-[15px] text-center border-t border-white/10 text-[11px] text-orbital-cyan hover:bg-white/5 transition-all"
          >
            View Full Schedule
          </Link>
        </aside>
      </div>
    </div>
  );
}
