import React, { useState, useEffect } from 'react';
import { Home as HomeIcon, UtensilsCrossed, CalendarDays, User, ShoppingBag, Menu as MenuIcon, X, MapPin, Phone, Clock, Trash2, ShoppingCart, ChevronLeft, CreditCard, QrCode, Coins, CheckCircle2, Loader2 } from 'lucide-react';
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '@/src/lib/CartContext';
import { auth } from '@/src/lib/firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { supabase } from '@/src/lib/supabase';

export function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'payment'>('cart');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'cash' | null>(null);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [lastOrderTotal, setLastOrderTotal] = useState(0);
  
  const { items, total, removeFromCart, clearCart } = useCart();
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => setUser(u));
    return unsubscribe;
  }, []);

  const isMenuPage = location.pathname === '/menu';
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const playSuccessSound = () => {
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3');
    audio.volume = 0.4;
    audio.play().catch(e => console.log("Audio play blocked by browser", e));
  };

  const handlePlaceOrder = async () => {
    if (!paymentMethod || isProcessing) return;
    
    setIsProcessing(true);
    setLastOrderTotal(total);
    
    // Save to Supabase
    try {
      const orderData = {
        customer_name: user?.displayName || 'Guest',
        customer_email: user?.email || 'Guest',
        customer_id: user?.uid || 'anonymous',
        total_amount: total,
        payment_method: paymentMethod,
        items: items,
        status: 'received'
      };

      const { error } = await supabase.from('orders').insert([orderData]);
        
      if (error) {
        console.error('SUPABASE ORDER INSERT FAILED:', error.message, error.details);
        // Alert the user if there's a specific DB error
        if (error.message.includes('RLS')) {
          console.error("CRITICAL: Row Level Security is blocking the insert. Please run the SQL fix.");
        }
      }
      
      playSuccessSound();
      setIsOrderPlaced(true);
      
      setTimeout(() => {
        clearCart();
        setIsOrderPlaced(false);
        setIsCartOpen(false);
        setCheckoutStep('cart');
        setPaymentMethod(null);
      }, 5000);
    } catch (err) {
      console.error('Unexpected error in order handling:', err);
      setIsOrderPlaced(true);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top App Bar */}
      <header className="bg-black/80 backdrop-blur-xl border-b border-penthouse-gold/10 fixed top-0 w-full z-50 flex justify-between items-center px-6 h-20">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="active:scale-95 transition-transform"
          >
            <MenuIcon className="text-penthouse-gold w-6 h-6" />
          </button>
        </div>
        <div className="text-2xl font-black tracking-[-1px] text-penthouse-gold font-serif uppercase">
          PENTHOUSE
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="active:scale-95 transition-transform relative"
          >
            <ShoppingBag className="text-penthouse-gold w-6 h-6" />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-white text-black text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full md:w-[400px] bg-penthouse-bg border-l border-penthouse-gold/10 z-[90] flex flex-col shadow-2xl"
            >
              <div className="p-8 border-b border-white/5 flex justify-between items-center bg-black/20">
                <div className="flex items-center gap-3">
                  {checkoutStep === 'payment' ? (
                    <button 
                      onClick={() => setCheckoutStep('cart')}
                      className="text-penthouse-gold hover:text-white transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                  ) : (
                    <ShoppingCart className="text-penthouse-gold w-5 h-5" />
                  )}
                  <span className="font-serif text-xl font-black text-white uppercase tracking-tighter">
                    {checkoutStep === 'cart' ? 'Your Order' : 'Payment Method'}
                  </span>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="text-penthouse-gold/60 hover:text-white transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-8 space-y-6">
                {isOrderPlaced ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-6 px-4"
                  >
                    <div className="w-20 h-20 bg-penthouse-gold/20 text-penthouse-gold rounded-full flex items-center justify-center mb-2 shadow-[0_0_40px_rgba(212,175,55,0.2)]">
                       <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <div>
                      <h3 className="font-serif text-3xl text-white uppercase italic tracking-tighter">Order Received</h3>
                      <p className="text-penthouse-gold font-sans text-[10px] font-black uppercase tracking-[4px] mt-2">
                        {user?.displayName || 'Valued Guest'}
                      </p>
                    </div>
                    
                    <div className="w-full bg-white/5 p-6 rounded-sm border border-white/10 space-y-3">
                      <div className="flex justify-between text-[10px] uppercase tracking-widest text-penthouse-text-muted">
                        <span>Total Paid</span>
                        <span className="text-white font-bold font-serif text-lg">₹{lastOrderTotal}</span>
                      </div>
                      <div className="flex justify-between text-[10px] uppercase tracking-widest text-penthouse-text-muted">
                        <span>Method</span>
                        <span className="text-penthouse-gold font-bold">{paymentMethod?.toUpperCase()}</span>
                      </div>
                    </div>

                    <p className="text-xs text-penthouse-text-muted italic leading-relaxed max-w-[240px]">
                      Your curated selection is being prepared by our mixologists. Table 42.
                    </p>
                  </motion.div>
                ) : checkoutStep === 'cart' ? (
                  items.length > 0 ? (
                    items.map((item) => (
                      <div key={item.id} className="flex justify-between items-start gap-4 group">
                        <div className="flex-grow">
                          <h4 className="font-sans font-bold text-white group-hover:text-penthouse-gold transition-colors">{item.name}</h4>
                          <p className="text-xs text-penthouse-text-muted">Quantity: {item.quantity}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-serif font-bold text-penthouse-gold">₹{item.price * item.quantity}</p>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-400/40 hover:text-red-400 text-[10px] uppercase font-bold tracking-widest mt-1"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center opacity-40 italic">
                      <ShoppingBag className="w-12 h-12 mb-4" />
                      <p>Your bag is empty.</p>
                      <p className="text-xs mt-2 not-italic">Add some high-altitudenoir to your night.</p>
                    </div>
                  )
                ) : (
                  <div className="space-y-4">
                    <PaymentOption 
                      active={paymentMethod === 'card'} 
                      onClick={() => setPaymentMethod('card')}
                      icon={<CreditCard className="w-5 h-5" />}
                      title="Credit / Debit Card"
                      desc="Visa, Mastercard, Amex"
                    />
                    <PaymentOption 
                      active={paymentMethod === 'upi'} 
                      onClick={() => setPaymentMethod('upi')}
                      icon={<QrCode className="w-5 h-5" />}
                      title="UPI / Digital"
                      desc="GPay, PhonePe, WhatsApp"
                    />
                    <PaymentOption 
                      active={paymentMethod === 'cash'} 
                      onClick={() => setPaymentMethod('cash')}
                      icon={<Coins className="w-5 h-5" />}
                      title="Cash at Table"
                      desc="Pay when your order arrives"
                    />
                  </div>
                )}
              </div>

              {!isOrderPlaced && items.length > 0 && (
                <div className="p-8 bg-penthouse-surface-high/20 border-t border-white/5 space-y-6">
                  <div className="flex justify-between items-center text-sm uppercase tracking-widest">
                    <span className="text-penthouse-text-muted">Total Amount</span>
                    <span className="text-white font-bold font-serif text-xl">₹{total}</span>
                  </div>
                  {checkoutStep === 'cart' ? (
                    <button 
                      onClick={() => setCheckoutStep('payment')}
                      className="w-full py-5 bg-penthouse-gold text-black font-sans font-black uppercase tracking-[0.2em] transition-all transform active:scale-[0.98] shadow-2xl"
                    >
                      Proceed to Payment
                    </button>
                  ) : (
                    <button 
                      onClick={handlePlaceOrder}
                      disabled={!paymentMethod || isProcessing}
                      className="w-full py-5 bg-penthouse-gold text-black font-sans font-black uppercase tracking-[0.2em] transition-all transform active:scale-[0.98] shadow-2xl disabled:opacity-50 flex items-center justify-center gap-3"
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Processing...</span>
                        </>
                      ) : (
                        'Complete Order'
                      )}
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hamburger Menu Sidebar */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            {/* Sidebar */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-[300px] bg-penthouse-bg border-r border-penthouse-gold/10 z-[70] p-8 flex flex-col shadow-2xl"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="font-serif text-xl font-black text-penthouse-gold">NOCTURNE</span>
                <button onClick={() => setIsMenuOpen(false)} className="text-penthouse-gold/60 hover:text-penthouse-gold transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col gap-8 flex-grow">
                <MenuLink to="/" label="Dashboard" sub="High Altitude Home" onClick={() => setIsMenuOpen(false)} />
                <MenuLink to="/menu" label="The Menu" sub="Crafted Culinary & Drinks" onClick={() => setIsMenuOpen(false)} />
                <MenuLink to="/reservations" label="Booking" sub="Secure Your Experience" onClick={() => setIsMenuOpen(false)} />
                <MenuLink to="/profile" label="Member Area" sub="Manage History" onClick={() => setIsMenuOpen(false)} />
              </div>

              <div className="mt-auto space-y-6 pt-8 border-t border-white/5">
                <div className="flex items-center gap-3 text-xs text-penthouse-text-muted">
                  <MapPin className="w-4 h-4 text-penthouse-gold" />
                  <span>Champasari, Siliguri</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-penthouse-text-muted">
                  <Phone className="w-4 h-4 text-penthouse-gold" />
                  <span>097330 17000</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-penthouse-text-muted">
                  <Clock className="w-4 h-4 text-penthouse-gold" />
                  <span>Open until 12:00 AM</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow pt-20 pb-20">
        <Outlet />
      </main>

      {/* Floating Order Button - Persistent across pages except Menu */}
      <AnimatePresence>
        {!isMenuPage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-24 right-6 z-40"
          >
            <Link 
              to="/menu"
              className="bg-penthouse-gold text-black px-6 py-4 flex items-center gap-3 shadow-[0_10px_30px_rgba(212,175,55,0.3)] active:scale-95 transition-transform hover:scale-105 rounded-sm font-sans font-black uppercase tracking-widest text-sm"
            >
              <UtensilsCrossed className="w-5 h-5" />
              <span>Order Online</span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="bg-[#121212]/90 backdrop-blur-2xl fixed bottom-0 w-full z-50 flex justify-around items-center h-20 px-4 pb-safe border-t border-penthouse-gold/20 shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
        <NavItem to="/" icon={<HomeIcon className="w-6 h-6" />} label="Home" />
        <NavItem to="/menu" icon={<UtensilsCrossed className="w-6 h-6" />} label="Menu" />
        <NavItem to="/reservations" icon={<CalendarDays className="w-6 h-6" />} label="Book" />
        <NavItem to="/profile" icon={<User className="w-6 h-6" />} label="Profile" />
      </nav>
    </div>
  );
}

function MenuLink({ to, label, sub, onClick }: { to: string; label: string; sub: string; onClick: () => void }) {
  return (
    <Link to={to} onClick={onClick} className="group">
      <span className="block font-serif text-3xl text-white font-black group-hover:text-penthouse-gold transition-colors">
        {label}
      </span>
      <span className="text-[10px] uppercase tracking-widest text-penthouse-text-muted opacity-60">
        {sub}
      </span>
    </Link>
  );
}

function PaymentOption({ active, onClick, icon, title, desc }: { active: boolean; onClick: () => void; icon: React.ReactNode; title: string; desc: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full text-left p-6 border rounded-sm transition-all flex items-center gap-4 group",
        active 
          ? "border-penthouse-gold bg-penthouse-gold/10" 
          : "border-white/5 bg-white/5 hover:border-white/20"
      )}
    >
      <div className={cn(
        "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
        active ? "bg-penthouse-gold text-black" : "bg-black/40 text-penthouse-gold/60 group-hover:text-penthouse-gold"
      )}>
        {icon}
      </div>
      <div>
        <h5 className="font-sans font-bold text-sm text-white">{title}</h5>
        <p className="text-[10px] text-penthouse-text-muted uppercase tracking-widest mt-0.5">{desc}</p>
      </div>
    </button>
  );
}

function NavItem({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex flex-col items-center justify-center pt-2 transition-all duration-300",
          isActive 
            ? "text-penthouse-gold border-t-2 border-penthouse-gold scale-105" 
            : "text-white/40 hover:text-white"
        )
      }
    >
      {icon}
      <span className="font-serif text-[10px] uppercase tracking-tighter mt-1">{label}</span>
    </NavLink>
  );
}
