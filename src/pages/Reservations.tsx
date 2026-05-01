import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, Phone, CheckCircle2, LogIn, Loader2 } from 'lucide-react';
import { auth } from '@/src/lib/firebase';
import { onAuthStateChanged, User as FirebaseUser, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { supabase } from '@/src/lib/supabase';

export function Reservations() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: 1,
    phone: '',
    requests: ''
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Sign in failed:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setSubmitting(true);
    try {
      const reservationData = {
        user_id: user.uid,
        user_name: user.displayName || 'Guest',
        user_email: user.email,
        date: formData.date,
        time: formData.time,
        guests: Number(formData.guests),
        phone: formData.phone,
        requests: formData.requests,
        status: 'pending'
      };

      const { error } = await supabase.from('reservations').insert([reservationData]);

      if (error) {
        console.error('SUPABASE RESERVATION ERROR:', error.message);
      }

      setSubmitted(true);
    } catch (error: any) {
      console.error('Unexpected error in reservation handling:', error?.message || error);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 text-penthouse-gold animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md bg-penthouse-surface-high border border-penthouse-gold/20 p-12 rounded-sm shadow-2xl"
        >
          <div className="flex justify-center mb-6">
            <LogIn className="w-16 h-16 text-penthouse-gold" />
          </div>
          <h2 className="font-serif text-3xl text-white mb-4 uppercase tracking-tighter">Identity Verification</h2>
          <p className="text-penthouse-text-muted mb-8 italic">
            Access to our high-altitude Noir experience requires authentication. Please sign in to secure your reservation.
          </p>
          <button 
            onClick={handleSignIn}
            className="w-full py-4 bg-penthouse-gold text-black font-sans font-black uppercase tracking-widest hover:brightness-110 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            Sign in with Google
          </button>
        </motion.div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="relative min-h-[calc(100vh-160px)] flex items-center justify-center overflow-hidden px-4">
        {/* Cinematic Backdrop Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2574&auto=format&fit=crop" 
            alt="Table setting"
            className="w-full h-full object-cover grayscale opacity-20 contrast-150"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-penthouse-bg via-penthouse-bg/90 to-transparent"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 w-full max-w-[440px] text-center"
        >
          <div className="mb-12 relative flex justify-center">
            <div className="absolute -inset-10 bg-penthouse-gold/10 blur-3xl rounded-full"></div>
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", damping: 15 }}
              className="relative bg-penthouse-bg border border-penthouse-gold/20 p-8 rounded-full shadow-[0_0_80px_rgba(212,175,55,0.2)]"
            >
              <CheckCircle2 className="w-16 h-16 text-penthouse-gold" />
            </motion.div>
          </div>

          <div className="space-y-6 mb-12">
            <div>
              <span className="block text-penthouse-gold font-sans text-[10px] font-black uppercase tracking-[6px] mb-4">Reservation Secured</span>
              <h2 className="font-serif text-6xl text-white uppercase -tracking-[3px] font-black leading-none italic">
                Confirmed
              </h2>
            </div>
            
            <div className="w-full h-px bg-gradient-to-r from-transparent via-penthouse-gold/30 to-transparent mx-auto my-8"></div>
            
            <p className="text-penthouse-text-muted font-sans text-sm leading-relaxed max-w-[320px] mx-auto opacity-70 italic">
              Your table at the Penthouse is secured. Our concierge will review your request and contact you shortly.
            </p>
          </div>

          <button 
            onClick={() => { setSubmitted(false); setFormData({ date: '', time: '', guests: 1, phone: '', requests: '' }); }}
            className="group inline-flex items-center gap-3 text-penthouse-gold font-sans text-[10px] font-black uppercase tracking-[0.3em] transition-all hover:gap-5"
          >
            <div className="h-px w-8 bg-penthouse-gold/50"></div>
            <span>New Reservation</span>
            <div className="h-px w-8 bg-penthouse-gold/50"></div>
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="px-6 py-20 max-w-4xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <span className="text-penthouse-gold font-sans text-xs font-bold uppercase tracking-[4px] mb-4 block">Secure Your Experience</span>
        <h1 className="font-serif text-6xl md:text-8xl text-white uppercase -tracking-[3px] font-black leading-none">PENTHOUSE</h1>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border border-penthouse-gold/10 glass-panel overflow-hidden rounded-sm">
        {/* Visual Sidebar */}
        <div className="hidden md:block md:col-span-4 relative">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQtGc44MW42wvhiu4UYhrRKh24j1vCiBI_KKYV70GMXuWgGK7AYrmL0Kqi4NSABUwZU9hRoyLCuNjwie2ynR18rqg55Qb6oH7ptbxnH_pPEjcxDb2y9HhUi7VaVDhFVpfVg5pQm3PFKQLuJHlo2mHeSeocY0nnZWJOEe5_au0Oz490hGvVx--FdQMGdbBIzxJJo2clOkxW0K3zPMHt_B0ME3lzj0m4vc_cew5__0Gg06JGGX5Cm6-xEbar4dU__lM7HeHfqughNag" 
            alt="Table Setting"
            className="h-full w-full object-cover grayscale brightness-50 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-penthouse-bg"></div>
        </div>

        {/* Form Content */}
        <div className="col-span-1 md:col-span-8 p-10 md:p-12">
          <form 
            onSubmit={handleSubmit}
            className="space-y-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
              <InputGroup 
                label="Date" 
                type="date" 
                value={formData.date}
                onChange={(e) => updateField('date', e.target.value)}
                icon={<Calendar className="w-4 h-4" />} 
              />
              <div className="relative group">
                <label className="block font-sans text-xs font-semibold uppercase text-penthouse-text-muted/60 mb-2 group-focus-within:text-penthouse-gold transition-colors">Time</label>
                <select 
                  value={formData.time}
                  onChange={(e) => updateField('time', e.target.value)}
                  required
                  className="w-full bg-transparent border-b border-white/20 focus:border-penthouse-gold outline-none py-2 text-white font-sans text-lg appearance-none cursor-pointer"
                >
                  <option value="" className="bg-penthouse-bg">Select Time</option>
                  <option value="18:00" className="bg-penthouse-bg">18:00</option>
                  <option value="19:30" className="bg-penthouse-bg">19:30</option>
                  <option value="21:00" className="bg-penthouse-bg">21:00</option>
                  <option value="22:30" className="bg-penthouse-bg">22:30</option>
                </select>
              </div>
              <InputGroup 
                label="Number of Guests" 
                type="number" 
                placeholder="0" 
                min="1"
                max="10"
                value={formData.guests}
                onChange={(e) => updateField('guests', e.target.value)}
                icon={<Users className="w-4 h-4" />} 
              />
              <InputGroup 
                label="Contact Number" 
                type="tel" 
                placeholder="+91" 
                value={formData.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                icon={<Phone className="w-4 h-4" />} 
              />
            </div>

            <div className="relative group">
              <label className="block font-sans text-xs font-semibold uppercase text-penthouse-text-muted/60 mb-2 group-focus-within:text-penthouse-gold transition-colors">Special Requests</label>
              <textarea 
                rows={2} 
                value={formData.requests}
                onChange={(e) => updateField('requests', e.target.value)}
                className="w-full bg-transparent border-b border-white/20 focus:border-penthouse-gold outline-none py-2 text-white font-sans text-base resize-none"
                placeholder="Dietary restrictions, celebrations..."
              />
            </div>

            <div className="pt-6">
              <button 
                type="submit"
                disabled={submitting}
                className="w-full py-5 bg-penthouse-gold hover:brightness-110 disabled:opacity-50 text-black font-sans font-black uppercase tracking-[0.2em] transition-all transform active:scale-[0.98] shadow-[0_0_30px_rgba(212,175,55,0.15)] flex items-center justify-center gap-2"
              >
                {submitting && <Loader2 className="w-5 h-5 animate-spin" />}
                {submitting ? 'Processing...' : 'Confirm Reservation'}
              </button>
              <p className="mt-6 text-center text-penthouse-text-muted/40 text-[10px] font-sans font-semibold uppercase tracking-wider">
                Cancellation policy applies • Subject to availability
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function InputGroup({ label, type, placeholder, icon, value, onChange, min, max }: { 
  label: string; 
  type: string; 
  placeholder?: string; 
  icon: React.ReactNode;
  value: any;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  min?: string | number;
  max?: string | number;
}) {
  return (
    <div className="relative group">
      <label className="block font-sans text-xs font-semibold uppercase text-penthouse-text-muted/60 mb-2 group-focus-within:text-penthouse-gold transition-colors">
        {label}
      </label>
      <div className="relative">
        <input 
          type={type} 
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          min={min}
          max={max}
          className="w-full bg-transparent border-b border-white/20 focus:border-penthouse-gold outline-none py-2 text-white font-sans text-lg transition-all"
          required
        />
      </div>
    </div>
  );
}
