import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { LogOut, User, Calendar, Clock, Users, Loader2, LogIn, ChevronRight, ShoppingBag, Receipt } from 'lucide-react';
import { auth } from '@/src/lib/firebase';
import { GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut, User as FirebaseUser } from 'firebase/auth';
import { supabase } from '@/src/lib/supabase';
import { cn } from '@/src/lib/utils';

export function Profile() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [reservations, setReservations] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [fetchingReservations, setFetchingReservations] = useState(false);
  const [fetchingOrders, setFetchingOrders] = useState(false);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setLoading(false);
      
      if (u) {
        // Fetch Reservations from Supabase
        setFetchingReservations(true);
        try {
          const { data, error } = await supabase
            .from('reservations')
            .select('*')
            .or(`user_email.eq.${u.email},user_id.eq.${u.uid}`)
            .order('created_at', { ascending: false });

          if (error) {
            console.error('Error fetching reservations:', error);
            throw error;
          }
          setReservations(data || []);
        } catch (err: any) {
          console.error('FETCH ERROR (RESERVATIONS):', err?.message || err);
          // Fallback
          try {
            const { data } = await supabase
              .from('reservations')
              .select('*')
              .eq('user_email', u.email)
              .order('created_at', { ascending: false });
            if (data) setReservations(data || []);
          } catch (e) {}
        } finally {
          setFetchingReservations(false);
        }

        // Fetch Orders from Supabase
        setFetchingOrders(true);
        try {
          const { data, error } = await supabase
            .from('orders')
            .select('*')
            .or(`customer_email.eq.${u.email},customer_id.eq.${u.uid}`)
            .order('created_at', { ascending: false });

          if (error) throw error;
          setOrders(data || []);
        } catch (err) {
          console.error('Error fetching orders:', err);
          // Fallback if 'or' query fails (some DBs don't support it without config)
          try {
            const { data } = await supabase
              .from('orders')
              .select('*')
              .eq('customer_email', u.email)
              .order('created_at', { ascending: false });
            if (data) setOrders(data);
          } catch (e) {}
        } finally {
          setFetchingOrders(false);
        }
      } else {
        setReservations([]);
        setOrders([]);
        setFetchingReservations(false);
        setFetchingOrders(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  const handleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Sign in failed:", error);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Sign out failed:", error);
    }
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
            <User className="w-16 h-16 text-penthouse-gold" />
          </div>
          <h2 className="font-serif text-3xl text-white mb-4 uppercase tracking-tighter">Unlock Your Dashboard</h2>
          <p className="text-penthouse-text-muted mb-8 italic">
            Sign in to view your reservation history and manage your Penthouse experience.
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

  return (
    <div className="px-6 py-12 max-w-5xl mx-auto pb-32">
      {/* Profile Header */}
      <section className="mb-16">
        <div className="flex flex-col md:flex-row items-center gap-8 bg-penthouse-surface-high/40 p-8 rounded-sm border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-penthouse-gold/40 to-transparent"></div>
          
          <div className="relative group">
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-penthouse-gold shadow-[0_0_20px_rgba(212,175,55,0.2)]">
              {user.photoURL ? (
                <img src={user.photoURL} alt={user.displayName || 'User'} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-penthouse-surface-high flex items-center justify-center">
                  <User className="text-penthouse-gold w-12 h-12" />
                </div>
              )}
            </div>
          </div>

          <div className="flex-grow text-center md:text-left">
            <h1 className="font-serif text-4xl text-white mb-2 uppercase tracking-tighter font-black">
              {user.displayName || 'Penthouse Guest'}
            </h1>
            <p className="text-penthouse-text-muted font-sans text-sm mb-6 opacity-70">
              {user.email}
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <span className="px-3 py-1 bg-penthouse-gold/10 border border-penthouse-gold/30 text-penthouse-gold font-sans text-[10px] font-bold uppercase tracking-widest">
                Elite Member
              </span>
              <span className="px-3 py-1 bg-white/5 border border-white/10 text-penthouse-text-muted font-sans text-[10px] font-bold uppercase tracking-widest">
                {reservations.length} Reservations
              </span>
            </div>
          </div>

          <button 
            onClick={handleSignOut}
            className="flex items-center gap-2 px-6 py-3 border border-red-500/30 text-red-400 font-sans text-xs font-bold uppercase tracking-widest hover:bg-red-500/10 transition-all rounded-sm"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </section>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        <StatCard label="Total Spent" value={`₹${orders.reduce((acc, o) => acc + o.total_amount, 0)}`} icon={<Receipt className="w-4 h-4" />} />
        <StatCard label="Total Orders" value={orders.length} icon={<ShoppingBag className="w-4 h-4" />} />
        <StatCard label="Reservations" value={reservations.length} icon={<Calendar className="w-4 h-4" />} />
        <StatCard label="Member Tier" value="Elite" icon={<User className="w-4 h-4" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Reservations Section */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="font-serif text-sm uppercase tracking-[4px] text-penthouse-gold whitespace-nowrap">Reservations</h2>
            <div className="h-px bg-penthouse-gold/30 flex-grow"></div>
          </div>

          {fetchingReservations ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 text-penthouse-gold/40 animate-spin" />
            </div>
          ) : reservations.length > 0 ? (
            <div className="space-y-4">
              {reservations.map((res) => (
                <ReservationCard key={res.id} reservation={res} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-penthouse-surface-high/20 border border-dashed border-white/10 rounded-sm">
              <Calendar className="w-10 h-10 text-penthouse-gold/20 mx-auto mb-4" />
              <p className="text-penthouse-text-muted italic text-xs mb-4">No bookings found.</p>
              <a href="/reservations" className="text-penthouse-gold font-sans text-[10px] font-black uppercase border-b border-penthouse-gold pb-1 hover:opacity-70">
                Book Table
              </a>
            </div>
          )}
        </section>

        {/* Orders Section */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="font-serif text-sm uppercase tracking-[4px] text-emerald-500 whitespace-nowrap">Order History</h2>
            <div className="h-px bg-emerald-500/30 flex-grow"></div>
          </div>

          {fetchingOrders ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 text-emerald-500/40 animate-spin" />
            </div>
          ) : orders.length > 0 ? (
            <div className="space-y-4">
              {orders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-penthouse-surface-high/20 border border-dashed border-white/10 rounded-sm">
              <ShoppingBag className="w-10 h-10 text-emerald-500/20 mx-auto mb-4" />
              <p className="text-penthouse-text-muted italic text-xs mb-4">No orders placed yet.</p>
              <a href="/menu" className="text-emerald-500 font-sans text-[10px] font-black uppercase border-b border-emerald-500 pb-1 hover:opacity-70">
                Order Online
              </a>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon }: { label: string; value: string | number; icon: React.ReactNode }) {
  return (
    <div className="bg-penthouse-surface-high/40 p-4 border border-white/5 rounded-sm">
      <div className="flex items-center gap-2 mb-2 text-penthouse-gold opacity-50">
        {icon}
        <span className="text-[10px] uppercase tracking-widest font-bold">{label}</span>
      </div>
      <div className="font-serif text-2xl text-white font-black tracking-tighter">{value}</div>
    </div>
  );
}

function OrderCard({ order }: any) {
  const dateStr = new Date(order.created_at).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white/5 border border-white/5 p-5 rounded-sm hover:border-white/20 transition-all group"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="block text-[8px] text-penthouse-text-muted uppercase tracking-widest mb-1 opacity-50">Ordered on {dateStr}</span>
          <span className="font-serif text-lg text-white">₹{order.total_amount}</span>
        </div>
        <span className="px-3 py-1 font-sans text-[8px] font-bold uppercase tracking-widest border border-emerald-500/30 text-emerald-400 bg-emerald-500/5 rounded-full">
          {order.status}
        </span>
      </div>

      <div className="mb-4">
        <div className="text-[10px] text-penthouse-text-muted uppercase tracking-widest font-black mb-2 opacity-50">Items</div>
        <div className="space-y-1">
          {order.items?.slice(0, 3).map((item: any, i: number) => (
            <div key={i} className="flex justify-between text-xs font-sans text-white/70">
              <span>{item.name} × {item.quantity}</span>
              <span className="text-white/40">₹{item.price * item.quantity}</span>
            </div>
          ))}
          {order.items?.length > 3 && (
            <div className="text-[10px] text-penthouse-gold italic">+ {order.items.length - 3} more items</div>
          )}
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-white/5">
        <span className="text-[9px] text-penthouse-text-muted uppercase tracking-widest">Via {order.payment_method}</span>
        <ChevronRight className="w-3 h-3 text-penthouse-gold transform group-hover:translate-x-1 transition-transform" />
      </div>
    </motion.div>
  );
}

function ReservationCard({ reservation }: any) {
  const statusColors = {
    pending: "text-amber-400 border-amber-400/30 bg-amber-400/5",
    confirmed: "text-emerald-400 border-emerald-400/30 bg-emerald-400/5",
    cancelled: "text-red-400 border-red-400/30 bg-red-400/5"
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-penthouse-surface-high/60 border border-white/5 p-6 rounded-sm group hover:border-penthouse-gold/20 transition-all"
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <span className="block text-[10px] text-penthouse-text-muted uppercase tracking-widest mb-1 opacity-50">Reservation ID</span>
          <span className="font-mono text-xs text-penthouse-gold opacity-80">{reservation.id}</span>
        </div>
        <span className={cn(
          "px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-widest border rounded-full",
          statusColors[reservation.status as keyof typeof statusColors] || statusColors.pending
        )}>
          {reservation.status}
        </span>
      </div>

      <div className="space-y-4 mb-8">
        <div className="flex items-center gap-4">
          <Calendar className="w-4 h-4 text-penthouse-gold/60" />
          <span className="font-serif text-lg text-white">{reservation.date}</span>
        </div>
        <div className="flex items-center gap-4">
          <Clock className="w-4 h-4 text-penthouse-gold/60" />
          <span className="font-sans text-sm text-penthouse-text-muted">{reservation.time}</span>
        </div>
        <div className="flex items-center gap-4">
          <Users className="w-4 h-4 text-penthouse-gold/60" />
          <span className="font-sans text-sm text-penthouse-text-muted">{reservation.guests} Guests</span>
        </div>
      </div>

      {reservation.requests && (
        <div className="mb-6 p-3 bg-black/40 rounded-sm border border-white/5">
          <span className="block text-[10px] text-penthouse-gold uppercase font-bold tracking-tighter mb-1">Notes</span>
          <p className="text-xs text-penthouse-text-muted italic line-clamp-2">"{reservation.requests}"</p>
        </div>
      )}

      <button className="w-full flex items-center justify-between group/btn text-penthouse-text-muted hover:text-penthouse-gold transition-colors pt-4 border-t border-white/5">
        <span className="font-sans text-[10px] font-bold uppercase tracking-widest">View Full Details</span>
        <ChevronRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
      </button>
    </motion.div>
  );
}
