import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Eye, Sofa } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

export function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[calc(100vh-80px)] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover brightness-[0.3]" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmVYBIpgM9ZVTZj6ah6A1yImZINjpCExdW5zXDu3MveqboPhlzMp3qqM7Q-fF-LGh5w7eVDxtnwaxXN277zzaFDOcswzFaDNLYOo6o-Z6qKkladiZuAbo3-1_cr28CWV2F-nv8Ndcrwe7NvrtbUV9XZkba9gmaANVuIy_t9w1AIcNSEcCMpc8Z5T4kOXDf1171qtFY6y0zPkJf78GmWK14Y3OqMQNtObdlmYVL8JSm8zOk-ga1yv34zm4101gsvQ9JzTQMYTBvN0U"
            alt="Cinematic Penthouse Bar"
          />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-left md:text-center px-4 max-w-5xl mx-auto"
        >
          <div className="text-penthouse-gold font-sans text-xs font-bold uppercase tracking-[4px] mb-8">
            ★ 4.8 / 1,859 REVIEWS
          </div>
          <h1 className="text-white font-serif text-8xl md:text-[130px] leading-[0.85] mb-8 -tracking-[4px] font-black">
            PENT<br/>HOUSE
          </h1>
          <div className="subtitle font-serif italic text-2xl md:text-3xl text-penthouse-text-muted mb-6">
            Bar Kitchen & Cocktails
          </div>
          <div className="w-16 h-1 bg-penthouse-gold mb-8 md:mx-auto"></div>
          <p className="font-sans text-base md:text-lg text-penthouse-text-muted mb-12 max-w-sm md:mx-auto leading-relaxed">
            An elevated dining experience high above Siliguri. Where mixology meets culinary mastery.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Link 
              to="/reservations"
              className="bg-penthouse-gold text-black px-12 py-5 font-semibold uppercase tracking-widest hover:brightness-110 transition-all active:scale-95"
            >
              BOOK A TABLE
            </Link>
            <Link 
              to="/menu"
              className="border border-penthouse-gold/40 text-penthouse-gold px-12 py-5 font-semibold uppercase tracking-widest hover:bg-penthouse-gold/10 transition-all active:scale-95"
            >
              VIEW THE MENU
            </Link>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-[10px] tracking-widest font-sans font-semibold uppercase">SCROLL</span>
          <div className="w-px h-12 bg-gradient-to-b from-penthouse-gold to-transparent"></div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-5"
          >
            <span className="text-penthouse-gold text-xs font-semibold uppercase tracking-widest mb-4 block">THE AMBIANCE</span>
            <h2 className="font-serif text-5xl mb-8 leading-tight">Our Experience</h2>
            <p className="font-sans text-lg text-penthouse-text-muted mb-8 leading-relaxed">
              Designed for the discerning, Penthouse offers an atmosphere of "High-Altitude Noir." Every corner is curated to evoke twilight in a metropolitan skyline—mysterious, impeccably polished, and deeply sensory.
            </p>
            <ul className="space-y-6">
              <ExperienceItem icon={<Sparkles className="w-4 h-4" />} text="Live Jazz & Blues nightly" />
              <ExperienceItem icon={<Eye className="w-4 h-4" />} text="Panoramic Skyline Views" />
              <ExperienceItem icon={<Sofa className="w-4 h-4" />} text="Private Velvet Banquettes" />
            </ul>
          </motion.div>
          <div className="md:col-span-7 grid grid-cols-2 gap-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="pt-12"
            >
              <img 
                className="w-full h-[400px] object-cover grayscale hover:grayscale-0 transition-all duration-700 rounded-sm" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAv3uwc9S7juPtRuT-zP_NwT1a67aWi3L2rkvTy-foaafjRuotLEHkS73vCxNtNtF-ql_LKtFeFBj_RJfKedlsV3QwF2ExhQeBEaX1FnUOHUGMWWA0wl0ZO--QVrjERB0l1dG1EVAMfOd5kf-NhM0L_CEiaL_PGUXf28pWrYNVQ0saObaEz4VGxAvTJWr4LjjdSs_FxJ4DSr_BT71b-XaElEViNA_5HodBCzH-SYaVaoci78AfGO_Vz3W30C_LIE80YQ9bfhlGtWh8"
                alt="Luxury Lounge"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <img 
                className="w-full h-[500px] object-cover rounded-sm" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdsdr9OdY2Xrs6zfMRaZbZx5rjNETgYR2qzXVm8mhdRZD674aPuHecei1uEkJ9toNhG_u1eO3pFn2Zd34O1fGH-ibaFwk71Bw9poq7owSINtxUzQ5POr_5Ijx04iqn7-yEMchXYSQzG4zEJV0xHAshAfTCBjE7c8Qy5tPDOrkFIk7SGCuBaJcbYCWdgvkjr6PAzpypZY96jMNgEyXLQST0wEdUOO15Hb4HUIUkbjr0zx-ZQfZsMITwOUZuWkkVwR1p3SPQ135L7RI"
                alt="Mixology Craft"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Signature Cocktails Grid */}
      <section className="bg-penthouse-surface-high/20 py-24 px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-penthouse-gold text-xs font-semibold uppercase tracking-widest mb-4 block">CRAFTED POETRY</span>
              <h2 className="font-serif text-5xl">Signature Cocktails</h2>
            </div>
            <Link to="/menu" className="border-b border-penthouse-gold text-penthouse-gold font-sans text-xs uppercase font-semibold pb-2 hover:opacity-70 transition-opacity">
              FULL DRINKS LIST
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <CocktailCard 
              name="Midnight Solace"
              price="24"
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuCNLhwuAa4V71f-4WlsX_Cp0HUCq6h8P1oSRDjx9etNtni4E3By5dG5bT8pp5UD6MV_7ZYXi2XROTZRGK61gCkoxcYTDqL1KRWF9-3DcN7p_sDwy_cE_HIHy9S9Cr9_cdeh_9qAbQwZ2FJyfQJhr0_hqABSs9_93uYcGDS8q3KSDPZQNh_QMftXvNRKRomXnIc-o4wEVFJX5Z6E4X2LTTRwEfnj7_3uWsnFylA-TygGGDDpO6d7NffGQBIlgJGZlFg99jA3l_9qCdY"
              desc="Aged Bourbon, Smokey Islay Mist, House-made Clove Syrup, Bitters."
            />
            <CocktailCard 
              name="Velvet Orchid"
              price="22"
              className="md:translate-y-12"
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuCTihQWrkvWNLLvnsdABWlCJsgZOQ0YJ6xzHbbAqPkSUSVv71conAQOAuGIYqT2dSvJrmia5N3oKTaymCoN5TPguvgBXu5fTSK88HMmgUnwk8fcjf37LlA0rlkjRqi7q0uXlU4-WjC5Zy4B6JnOO1wwjM9zoK1pjd-QCeDtsYixjAGBDpe-MRziQ4whLQ7lV4ZqHVI6tcDqMUrvJwL06otoJjQeXYNuTY_r0DOj18VwmV3mti9CBAkcXO6XoKt9eorhpf8M9WQWxAQ"
              desc="Lychee Infused Vodka, Butterfly Pea Tea, Lime, Elderflower."
            />
            <CocktailCard 
              name="Golden Hour"
              price="26"
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuAHYk3eJ-qZwYJGIRmP1ANR_vxXCZFb--ecBCfiQuh1czh7E9h6YZwNQSlMuno9rhT65v5X_Mwjph8koFSUvI18uaNUOPX9MwNFwFoJ8JlnGel9zK_W5keb75HDIkYhHA2euP_48QRg-1tmkEX8zTeZUNH3TJ7qNMhn69wHi-sKTNhVZciYinLcEQONHKl3YV85SrI9dcGN1b9P0UUxJzuu8--iiRdNz1bPOFRdvMTmqu4wYj39GdoLb8-VTa9Ch5yBd9yRekd0H74"
              desc="Reposado Tequila, Agave, Saffron Tincture, Flamed Orange."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function ExperienceItem({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <li className="flex items-center gap-4 text-penthouse-gold font-sans text-xs uppercase font-semibold tracking-wider">
      {icon}
      {text}
    </li>
  );
}

function CocktailCard({ name, price, image, desc, className }: { name: string; price: string; image: string; desc: string; className?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className={cn("group relative overflow-hidden bg-penthouse-surface-high aspect-[3/4] rounded-sm", className)}
    >
      <img 
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70" 
        src={image} 
        alt={name}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-8 w-full">
        <h3 className="font-serif text-2xl text-white mb-2">{name}</h3>
        <p className="text-penthouse-text-muted text-sm font-sans mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          {desc}
        </p>
        <div className="text-penthouse-gold font-serif text-xl">{price}</div>
      </div>
    </motion.div>
  );
}
