import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, CheckCircle, ShieldCheck, Star } from 'lucide-react';

interface HeroProps {
  onOpenBooking: (itemId?: string, date?: string, rentalType?: 'lepas' | 'sopir') => void;
  onExplorePackages: () => void;
}

export default function Hero({ onOpenBooking, onExplorePackages }: HeroProps) {
  return (
    <section id="hero-section" className="relative min-h-[800px] lg:min-h-screen w-full overflow-hidden bg-stone-950 flex items-center justify-center py-24 md:py-32">
      
      {/* Background Image - Toyota Avanza Bali background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/toyota_avanza_bali.jpg"
          alt="Toyota Avanza di Bali"
          className="w-full h-full object-cover object-center scale-105 animate-fade-in"
          referrerPolicy="no-referrer"
        />
        {/* Cinematic Gradients and Dark/Blur Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-stone-900/80 z-1" />
        <div className="absolute inset-0 bg-stone-950/20 backdrop-blur-[0.5px] z-1" />
      </div>

      {/* Floating Sparkles & Light Accents */}
      <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] left-[10%] w-72 h-72 rounded-full bg-amber-500/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 rounded-full bg-orange-500/5 blur-[150px]" />
      </div>

      {/* Hero Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full text-center">
        <div className="space-y-6 md:space-y-8 max-w-4xl mx-auto">
          
          {/* Tagline / Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-flex items-center space-x-2 bg-stone-900/90 backdrop-blur-md px-4 py-2 rounded-full border border-stone-800 text-amber-400 text-xs font-mono tracking-[0.2em]"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-amber-500" />
            <span>OFFICIAL SG TRANSPORT & RENTAL</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-serif text-3xl sm:text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight"
          >
            Jelajahi Bali dengan Nyaman Bersama <span className="text-amber-500 block">SG Transport & Rental</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-stone-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-sans"
          >
            Penyedia jasa sewa mobil premium lepas kunci dan dengan supir profesional di Bali. Armada prima, wangi, bersih, berasuransi lengkap, dan siap mengantar liburan impian Anda.
          </motion.p>

          {/* Bullet Highlight List */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3 text-stone-300 text-xs font-mono tracking-wider uppercase"
          >
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-amber-500" />
              <span>Unit Prima & Bersih</span>
            </div>
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              <span>Asuransi All-Risk</span>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>Layanan 24/7 Tanggap</span>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={onExplorePackages}
              className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-stone-950 px-10 py-4 rounded-full font-bold text-xs tracking-widest shadow-xl shadow-amber-500/10 cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center space-x-2"
            >
              <span>TEMUKAN ARMADA ANDA</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

        </div>
      </div>

      {/* Curved Bottom Mask SVG */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-20">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[40px] md:h-[80px] text-stone-50 fill-current"
        >
          <path d="M0,0 C300,90 900,90 1200,0 L1200,120 L0,120 Z" />
        </svg>
      </div>

    </section>
  );
}
