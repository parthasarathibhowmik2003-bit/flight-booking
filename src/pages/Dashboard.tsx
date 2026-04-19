import React, { useState, useEffect } from 'react';
import { User, Plane, Ticket, History, LogOut, Settings, CreditCard, Bell } from 'lucide-react';
import { motion } from 'framer-motion';
import { auth, db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { Booking } from '../types';

export default function Dashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const user = auth.currentUser;
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchBookings = async () => {
      const q = query(collection(db, 'bookings'), where('userId', '==', user.uid));
      const snapshot = await getDocs(q);
      setBookings(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Booking)));
      setLoading(false);
    };

    fetchBookings();
  }, [user, navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full md:w-64 space-y-2">
          <div className="p-6 mb-4 bg-white/5 border border-white/10 rounded-3xl flex items-center gap-4">
             <div className="w-12 h-12 rounded-full bg-sky-500/20 flex items-center justify-center">
                <User className="h-6 w-6 text-sky-400" />
             </div>
             <div className="overflow-hidden">
                <p className="text-sm font-bold truncate">{user?.displayName}</p>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest">Premium Member</p>
             </div>
          </div>

          <button className="w-full text-left p-4 rounded-xl hover:bg-white/5 transition-all flex items-center gap-4 text-sky-400 bg-sky-500/5 border border-sky-500/10 font-bold">
            <LayoutDashboard /> Overview
          </button>
          <button className="w-full text-left p-4 rounded-xl hover:bg-white/5 transition-all flex items-center gap-4 text-gray-400">
            <Ticket /> My Bookings
          </button>
          <button className="w-full text-left p-4 rounded-xl hover:bg-white/5 transition-all flex items-center gap-4 text-gray-400">
            <Bell /> Notifications
          </button>
          <button className="w-full text-left p-4 rounded-xl hover:bg-white/5 transition-all flex items-center gap-4 text-gray-400">
            <CreditCard /> Billing
          </button>
          <button onClick={handleLogout} className="w-full text-left p-4 rounded-xl hover:bg-red-500/10 transition-all flex items-center gap-4 text-red-400">
            <LogOut /> Sign Out
          </button>
        </aside>

        {/* Content */}
        <div className="flex-1 space-y-8">
          <div className="bg-gradient-to-r from-sky-500/10 to-indigo-500/10 border border-white/10 p-10 rounded-[3rem]">
            <h1 className="text-3xl font-bold mb-2">Hello, {user?.displayName?.split(' ')[0]}!</h1>
            <p className="text-gray-400 font-light max-w-lg">Welcome to your personal travel dashboard. Manage your flights, view boarding passes, and enjoy premium SkyBound perks.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <section className="space-y-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                   <Plane className="h-5 w-5 text-sky-400" /> Upcoming Flights
                </h2>
                {bookings.length > 0 ? (
                  bookings.map(booking => (
                    <div key={booking.id} className="p-6 bg-white/5 border border-white/10 rounded-3xl hover:border-sky-400 transition-all">
                       <div className="flex justify-between mb-4">
                          <span className="text-xs bg-sky-500/20 text-sky-400 px-3 py-1 rounded-full font-bold uppercase tracking-widest">{booking.flightId}</span>
                          <span className="text-xs text-gray-500 font-mono">PNR: {booking.bookingId.substr(0, 6)}</span>
                       </div>
                       <p className="text-xl font-bold mb-4">Singapore to London</p>
                       <div className="flex justify-between items-center text-sm font-light text-gray-400">
                          <span>Gate B12</span>
                          <span>Seat {booking.seatNumber}</span>
                          <span className="text-sky-400 font-bold">Confirmed</span>
                       </div>
                    </div>
                  ))
                ) : (
                  <div className="p-12 text-center bg-white/2 border border-dashed border-white/10 rounded-3xl">
                     <p className="text-gray-500 text-sm italic">No upcoming flights found.</p>
                     <button onClick={() => navigate('/search')} className="mt-4 text-sky-400 font-bold hover:underline">Book a flight now</button>
                  </div>
                )}
             </section>

             <section className="space-y-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                   <History className="h-5 w-5 text-sky-400" /> Travel History
                </h2>
                <div className="space-y-4">
                  {[1, 2].map(i => (
                    <div key={i} className="p-6 bg-white/2 border border-white/5 rounded-3xl opacity-50 flex items-center justify-between">
                       <div>
                          <p className="font-bold">New Delhi to Dubai</p>
                          <p className="text-xs text-gray-500">March 12, 2026 • Economy</p>
                       </div>
                       <span className="text-xs font-bold text-gray-500">PAST</span>
                    </div>
                  ))}
                </div>
             </section>
          </div>
        </div>
      </div>
    </div>
  );
}

const LayoutDashboard = () => <Plane className="h-5 w-5" />;
