import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { Plane, Search, Calendar, User, LayoutDashboard, Map, Info, Menu, X, PlaneLanding, PlaneTakeoff, ShieldCheck, HelpCircle, LogOut, ChevronRight, Globe, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { auth } from './lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';

// Pages (to be implemented)
import Home from './pages/Home';
import FlightSearch from './pages/FlightSearch';
import FlightStatus from './pages/FlightStatus';
import Booking from './pages/Booking';
import CheckIn from './pages/CheckIn';
import Services from './pages/Services';
import MapPage from './pages/Map';
import Airlines from './pages/Airlines';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import Login from './pages/Login';
import AIAssistant from './components/AIAssistant';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => setUser(u));
  }, []);

  const navLinks = [
    { name: 'Flights', href: '/search', icon: Plane },
    { name: 'Status', href: '/status', icon: Info },
    { name: 'Services', href: '/services', icon: Globe },
    { name: 'Airport Map', href: '/map', icon: Map },
  ];

  return (
    <nav className="fixed w-full z-50 bg-orbital-blue/90 border-b border-white/10 h-[60px] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-[30px] w-full">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold text-orbital-cyan tracking-[1px] uppercase underline decoration-orbital-orange underline-offset-8">Garuda Intl</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-[25px]">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-[12px] font-medium tracking-[1px] uppercase transition-all hover:opacity-100 ${location.pathname === link.href ? 'opacity-100 border-b-2 border-orbital-cyan pb-1' : 'opacity-70'}`}
                >
                  {link.name}
                </Link>
              ))}
              {user ? (
                <Link to="/dashboard" className="text-[12px] font-bold tracking-[1px] uppercase opacity-70 hover:opacity-100 flex items-center gap-2">
                  <User className="h-4 w-4" /> Account
                </Link>
              ) : (
                <Link to="/login" className="text-[12px] font-bold tracking-[1px] uppercase opacity-70 hover:opacity-100 cursor-pointer">
                  Login
                </Link>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-[60px] left-0 w-full bg-orbital-blue border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-[12px] uppercase tracking-[1px] text-gray-300 hover:text-white"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="h-[30px] flex items-center px-[30px] border-t border-white/5 opacity-40 text-[10px] bg-orbital-blue">
    <div className="max-w-7xl mx-auto w-full flex justify-between">
      <p>&copy; 2026 Garuda International Airport Authority (GIAA). Security Level: High (Tier 4).</p>
      <div className="hidden md:flex gap-4">
        <span>DELHI IST</span>
        <span>34°C Hazy</span>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0B1F3A] text-white selection:bg-sky-500/30">
        <Navbar />
        <main className="pt-16 pb-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<FlightSearch />} />
            <Route path="/status" element={<FlightStatus />} />
            <Route path="/booking/:flightId" element={<Booking />} />
            <Route path="/check-in" element={<CheckIn />} />
            <Route path="/services" element={<Services />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/airlines" element={<Airlines />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
        <Footer />
        <AIAssistant />
        
        {/* Real-time Simulated Notifications (Floating) */}
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
          {/* Notifications will be injected here */}
        </div>
      </div>
    </BrowserRouter>
  );
}
