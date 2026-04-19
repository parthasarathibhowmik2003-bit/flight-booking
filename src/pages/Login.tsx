import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, Github } from 'lucide-react';
import { auth, db } from '../lib/firebase';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Save user to Firestore
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        lastLogin: new Date().toISOString()
      }, { merge: true });

      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white/5 border border-white/10 p-10 rounded-[3rem] backdrop-blur-2xl shadow-2xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-2 tracking-tighter">Welcome Back</h1>
          <p className="text-gray-400 font-light">Access your premium SkyBound account</p>
        </div>

        {error && <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl">{error}</div>}

        <div className="space-y-4">
          <button 
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 bg-white text-black py-4 rounded-xl font-bold hover:bg-gray-100 transition-all shadow-xl"
          >
            <LogIn className="h-5 w-5" /> Continue with Google
          </button>
          
          <button className="w-full flex items-center justify-center gap-3 border border-white/10 py-4 rounded-xl font-bold hover:bg-white/5 transition-all text-gray-300">
             <Github className="h-5 w-5" /> Continue with GitHub
          </button>
        </div>

        <div className="mt-10 pt-8 border-t border-white/5 text-center">
          <p className="text-xs text-gray-500 flex items-center justify-center gap-2">
            <Lock className="h-3 w-3" /> Secure Banking-Grade Encryption
          </p>
        </div>
      </div>
    </div>
  );
}
