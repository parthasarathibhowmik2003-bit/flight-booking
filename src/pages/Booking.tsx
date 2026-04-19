import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, IdCard, Globe, Info, CheckCircle, CreditCard, ChevronRight, Armchair, Shield, PlaneTakeoff, ShieldCheck } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export default function Booking() {
  const { flightId } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    passport: '',
    nationality: '',
    age: '',
    seat: ''
  });

  const seats = Array.from({ length: 24 }, (_, i) => ({ id: `${Math.floor(i/4)+1}${['A','B','C','D'][i%4]}`, taken: Math.random() > 0.8 }));

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Stepper */}
      <div className="flex justify-between mb-12 relative px-4">
        <div className="absolute top-5 left-8 right-8 h-[2px] bg-white/10 z-0"></div>
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="relative z-10 flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${step >= s ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20' : 'bg-[#142A4A] text-gray-500 border border-white/10'}`}>
              {step > s ? <CheckCircle className="h-5 w-5" /> : s}
            </div>
            <span className={`text-[10px] mt-2 font-bold uppercase tracking-widest ${step >= s ? 'text-sky-400' : 'text-gray-500'}`}>
              {['Details', 'Seat', 'Payment', 'Ticket'][s-1]}
            </span>
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="bg-white/5 border border-white/10 p-8 rounded-[2rem]">
            <h2 className="text-3xl font-bold mb-8">Passenger Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest pl-2">Full Name (as per passport)</label>
                <div className="flex items-center px-4 py-4 bg-white/5 border border-white/10 rounded-xl focus-within:border-sky-400">
                  <User className="h-5 w-5 text-sky-400 mr-3" />
                  <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="bg-transparent outline-none w-full" placeholder="John Doe" />
                </div>
              </div>
              <div className="space-y-4">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest pl-2">Passport Number</label>
                <div className="flex items-center px-4 py-4 bg-white/5 border border-white/10 rounded-xl focus-within:border-sky-400">
                  <IdCard className="h-5 w-5 text-sky-400 mr-3" />
                  <input type="text" value={formData.passport} onChange={e => setFormData({...formData, passport: e.target.value})} className="bg-transparent outline-none w-full" placeholder="A12345678" />
                </div>
              </div>
            </div>
            <button onClick={nextStep} className="mt-12 w-full bg-sky-500 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-sky-600 transition-all">
              Choose Your Seat <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="bg-white/5 border border-white/10 p-8 rounded-[2rem] text-center">
            <h2 className="text-3xl font-bold mb-4">Select Seat</h2>
            <p className="text-gray-400 font-light mb-12">Flight {flightId} - SkyBound Dreamliner</p>
            
            <div className="grid grid-cols-4 gap-4 max-w-sm mx-auto mb-12 p-8 bg-black/20 rounded-t-[4rem] border-x border-t border-white/10">
              {seats.map((seat) => (
                <button 
                  key={seat.id}
                  disabled={seat.taken}
                  onClick={() => setFormData({...formData, seat: seat.id})}
                  className={`aspect-square rounded-lg flex items-center justify-center border transition-all ${
                    seat.taken ? 'bg-white/5 border-white/5 text-transparent cursor-not-allowed' :
                    formData.seat === seat.id ? 'bg-sky-500 border-sky-400 text-white' : 'bg-transparent border-white/10 text-gray-400 hover:border-sky-400'
                  }`}
                >
                  <Armchair className="h-5 w-5" />
                </button>
              ))}
            </div>

            <div className="flex gap-4">
              <button onClick={prevStep} className="flex-1 border border-white/20 py-4 rounded-xl font-bold">Back</button>
              <button onClick={nextStep} disabled={!formData.seat} className="flex-[2] bg-sky-500 py-4 rounded-xl font-bold disabled:opacity-50">Proceed to Payment</button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="bg-white/5 border border-white/10 p-8 rounded-[2rem]">
            <h2 className="text-3xl font-bold mb-8 font-mono tracking-tight underline decoration-orbital-orange underline-offset-8">Checkout</h2>
            <div className="bg-orbital-orange/10 border border-orbital-orange/20 p-6 rounded-2xl mb-8 flex justify-between items-center">
              <div>
                <p className="text-orbital-orange text-xs font-bold uppercase tracking-widest mb-1">Total Payable</p>
                <p className="text-4xl font-bold">₹82,420.00</p>
              </div>
              <Shield className="h-10 w-10 text-orbital-orange/50" />
            </div>
            
            <div className="space-y-4">
              <button onClick={nextStep} className="w-full bg-white text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-100 transition-all">
                <ShieldCheck className="h-5 w-5 text-emerald-600" /> Pay via UPI / GPay
              </button>
              <button onClick={nextStep} className="w-full border border-white/20 py-4 rounded-xl font-bold hover:bg-white/5 transition-all">
                Net Banking / Cards
              </button>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white text-black p-1 rounded-[2rem] overflow-hidden">
            <div className="p-8 border-b-2 border-dashed border-gray-200">
               <div className="flex justify-between items-start mb-12">
                  <div>
                    <h3 className="text-2xl font-bold tracking-tighter text-orbital-blue">GARUDA <span className="text-orbital-cyan">INTL</span></h3>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Boarding Pass • Digital Copy</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Gate</p>
                    <p className="text-2xl font-bold text-orbital-blue">C22</p>
                  </div>
               </div>

               <div className="flex justify-between gap-12 mb-12">
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Passenger</p>
                    <p className="text-xl font-bold">{formData.name || 'John Wick'}</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Flight</p>
                    <p className="text-xl font-bold text-sky-600">{flightId}</p>
                  </div>
                  <div className="flex-1 text-right">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Seat</p>
                    <p className="text-xl font-bold">{formData.seat}</p>
                  </div>
               </div>

               <div className="flex items-center justify-between text-center py-8 rounded-2xl bg-gray-50 px-12">
                  <div className="flex-1">
                    <p className="text-xs font-bold text-gray-400 uppercase mb-1">DEL</p>
                    <p className="text-2xl font-[200]">06:30</p>
                  </div>
                  <div className="relative flex-1 px-4">
                    <div className="h-[1px] bg-gray-300 w-full"></div>
                    <PlaneTakeoff className="h-4 w-4 text-orbital-cyan absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-50" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-gray-400 uppercase mb-1">BOM</p>
                    <p className="text-2xl font-[200]">08:45</p>
                  </div>
               </div>
            </div>
            
            <div className="p-8 pb-12 flex flex-col items-center">
              <QRCodeSVG value={`BOOKING-${Math.random().toString(36).substr(2, 9)}`} size={128} />
              <p className="mt-4 font-mono text-xs text-gray-400">Scan at Security Checkpoint</p>
              <button onClick={() => navigate('/')} className="mt-12 w-full bg-black text-white py-4 rounded-xl font-bold">Done</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
