import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MENU_DATA } from '@/src/constants';
import { cn } from '@/src/lib/utils';
import { ShoppingBag } from 'lucide-react';

import { useCart } from '@/src/lib/CartContext';

export function Menu() {
  const categories = Array.from(new Set(MENU_DATA.map(item => item.category)));
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const { addToCart } = useCart();

  const playAddSound = () => {
    // Shorter, subtle "click/pop" sound for adding items
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3');
    audio.volume = 0.3;
    audio.play().catch(e => console.log("Audio play blocked", e));
  };

  const handleAddToCart = (item: any) => {
    addToCart({ id: item.id, name: item.name, price: item.price });
    playAddSound();
  };

  const filteredItems = MENU_DATA.filter(item => item.category === activeCategory);

  return (
    <div className="px-4 md:px-10 max-w-7xl mx-auto pb-24">
      {/* Brand Intro */}
      <section className="mb-12 py-12">
        <h2 className="font-serif text-4xl text-penthouse-gold mb-4 uppercase tracking-[0.2em]">Digital Menu</h2>
        <p className="font-sans text-penthouse-text-muted max-w-xl opacity-80 leading-relaxed">
          High-altitude Noir. A curated selection of sensory indulgences designed for the discerning palate.
        </p>
      </section>

      {/* Category Tabs */}
      <div className="sticky top-20 z-40 bg-penthouse-bg/90 backdrop-blur-md py-6 -mx-4 px-4 mb-8 overflow-x-auto no-scrollbar border-b border-white/5">
        <div className="flex space-x-4 min-w-max">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-6 py-2 border font-sans font-semibold uppercase tracking-widest text-[10px] transition-all",
                activeCategory === category
                  ? "border-penthouse-gold bg-penthouse-gold text-black"
                  : "border-white/20 text-penthouse-text-muted hover:border-penthouse-gold/50"
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Signature Section Teaser - if Drink category */}
      {activeCategory.toLowerCase().includes('drink') || activeCategory.toLowerCase().includes('tail') ? (
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-12">
            <span className="h-px bg-penthouse-gold/30 flex-grow"></span>
            <h3 className="font-serif text-2xl text-penthouse-gold uppercase tracking-[0.2em]">Signature Selection</h3>
            <span className="h-px bg-penthouse-gold/30 flex-grow"></span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {filteredItems.slice(0, 2).map((item) => (
               <FeaturedItem key={item.id} item={item} onAdd={() => handleAddToCart(item)} />
             ))}
          </div>
        </section>
      ) : null}

      {/* Item List */}
      <div className="space-y-12">
        <div className="flex items-center gap-4 mb-10">
          <h3 className="font-serif text-sm uppercase tracking-[4px] text-penthouse-gold whitespace-nowrap">{activeCategory}</h3>
          <div className="h-px bg-penthouse-gold/30 flex-grow"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
          {filteredItems.map((item) => (
            <MenuListItem key={item.id} item={item} onAdd={() => handleAddToCart(item)} />
          ))}
        </div>
      </div>
    </div>
  );
}

function FeaturedItem({ item, onAdd }: any) {
  return (
    <div className="bg-penthouse-surface-high/40 rounded-sm overflow-hidden group border border-white/5">
      <div className="aspect-[16/9] relative overflow-hidden">
        <img 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          src={item.image || 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80'} 
          alt={item.name}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        <div className="absolute bottom-4 left-6">
          <span className="bg-penthouse-gold text-black px-3 py-1 font-sans text-[10px] font-bold uppercase">House Favorite</span>
        </div>
      </div>
      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <h4 className="font-serif text-3xl text-white font-black tracking-tight">{item.name}</h4>
          <span className="font-serif text-penthouse-gold text-2xl font-bold">₹{item.price}</span>
        </div>
        <p className="font-sans text-penthouse-text-muted mb-8 leading-relaxed opacity-80 text-sm italic">{item.description}</p>
        <button 
          onClick={onAdd}
          className="w-full py-5 bg-penthouse-gold text-black font-sans font-black uppercase tracking-widest hover:brightness-110 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-5 h-5" />
          Add to Order
        </button>
      </div>
    </div>
  );
}

function MenuListItem({ item, onAdd }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="group pb-6 border-b border-white/5 cursor-pointer"
      onClick={onAdd}
    >
      <div className="flex gap-6 items-start">
        {item.image && (
          <div className="w-16 h-16 flex-shrink-0 overflow-hidden rounded-sm grayscale group-hover:grayscale-0 transition-all duration-500">
            <img 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              src={item.image} 
              alt={item.name}
            />
          </div>
        )}
        <div className="flex-grow">
          <div className="grid grid-cols-[1fr_auto] items-baseline gap-4 mb-1">
            <h5 className="font-sans font-medium text-lg text-white group-hover:text-penthouse-gold transition-colors">{item.name}</h5>
            <span className="text-penthouse-gold font-serif font-bold">₹{item.price}</span>
          </div>
          <p className="text-penthouse-text-muted text-xs font-sans leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity">
            {item.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
