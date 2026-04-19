import React, { useState } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { Database, Plus, Trash2, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Admin() {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const seedFlights = async () => {
    setLoading(true);
    try {
      const flightsCol = collection(db, 'flights');
      const snapshot = await getDocs(flightsCol);
      
      // Clear existing first for clean seed
      const deletePromises = snapshot.docs.map(d => deleteDoc(doc(db, 'flights', d.id)));
      await Promise.all(deletePromises);

      const mockData = [
        { flightNumber: '6E 542', airline: 'IndiGo', origin: 'Delhi', destination: 'Mumbai', departureTime: '06:30', arrivalTime: '08:45', status: 'On Time', gate: 'G12', terminal: '1', price: 4500 },
        { flightNumber: 'UK 944', airline: 'Vistara', origin: 'Mumbai', destination: 'Singapore', departureTime: '23:45', arrivalTime: '07:30', status: 'Delayed', gate: 'T2A', terminal: '2', price: 28000 },
        { flightNumber: 'AI 101', airline: 'Air India', origin: 'Delhi', destination: 'New York', departureTime: '02:15', arrivalTime: '07:45', status: 'Boarding', gate: 'C22', terminal: '3', price: 85000 },
        { flightNumber: 'QP 1102', airline: 'Akasa Air', origin: 'Bangalore', destination: 'Delhi', departureTime: '14:20', arrivalTime: '17:10', status: 'On Time', gate: 'B08', terminal: '2', price: 5200 },
        { flightNumber: 'SG 8162', airline: 'SpiceJet', origin: 'Delhi', destination: 'Dubai', departureTime: '10:00', arrivalTime: '12:30', status: 'Landed', gate: 'D14', terminal: '3', price: 12500 },
      ];

      for (const f of mockData) {
        await addDoc(flightsCol, f);
      }
      setMsg('Database successfully seeded with mock flights.');
    } catch (err: any) {
      setMsg('Error: ' + err.message);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="bg-white/5 border border-white/10 p-12 rounded-[3.5rem] backdrop-blur-2xl text-center">
         <Database className="h-16 w-16 text-sky-400 mx-auto mb-8" />
         <h1 className="text-4xl font-bold mb-4">System Administration</h1>
         <p className="text-gray-400 font-light mb-12 max-w-lg mx-auto">
            Authorized personnel only. Use this dashboard to manage flight schedules, 
            system parameters, and emergency overrides.
         </p>

         <div className="flex justify-center gap-4">
            <button 
              onClick={seedFlights} 
              disabled={loading}
              className="bg-sky-500 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-sky-600 transition-all shadow-xl shadow-sky-500/20 disabled:opacity-50"
            >
              {loading ? <RefreshCw className="h-5 w-5 animate-spin" /> : <Plus className="h-5 w-5" />}
              Seed Initial Data
            </button>
         </div>

         {msg && (
           <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-10 p-4 rounded-xl text-sm font-bold ${msg.includes('Error') ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'}`}
           >
              {msg}
           </motion.div>
         )}
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 opacity-30 pointer-events-none">
         <div className="p-8 bg-white/5 border border-white/10 rounded-3xl">
            <h3 className="font-bold mb-2">Gate Management</h3>
            <p className="text-xs text-gray-500 uppercase tracking-tighter">Automatic Gate Assignment: ENABLED</p>
         </div>
         <div className="p-8 bg-white/5 border border-white/10 rounded-3xl">
            <h3 className="font-bold mb-2">Security Levels</h3>
            <p className="text-xs text-emerald-500 font-bold uppercase tracking-tighter">Level 1: STABLE</p>
         </div>
      </div>
    </div>
  );
}
