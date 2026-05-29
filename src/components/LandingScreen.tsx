// src/components/LandingScreen.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Sparkles, CreditCard, ChevronRight } from 'lucide-react';

interface LandingScreenProps {
  onStart: () => void;
}

export default function LandingScreen({ onStart }: LandingScreenProps) {
  return (
    <div className="relative min-h-[85vh] flex flex-col justify-between items-center py-10 px-4 select-none">
      
      {/* Decorative background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-pink-900/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-60 h-60 rounded-full bg-blue-900/10 blur-[100px] pointer-events-none" />

      {/* Header section with brand name */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full flex justify-center items-center gap-2 mb-6"
      >
        <div className="w-10 h-10 rounded-xl bg-pink-700/20 border border-pink-500/30 flex items-center justify-center">
          <CreditCard className="w-5 h-5 text-pink-500" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white font-display">
          Axis <span className="text-pink-500">SmartMatch</span> AI
        </span>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col justify-center items-center text-center max-w-lg mt-4">
        
        {/* Animated tag */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="px-4 py-1.5 rounded-full bg-pink-950/40 border border-pink-700/30 text-xs font-semibold text-pink-400 flex items-center gap-1.5 mb-6"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Co-developed with FreechargeBiz
        </motion.div>

        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-3xl sm:text-4xl font-black text-white leading-tight tracking-tight font-display"
        >
          Find Your Ideal Credit Card <br />
          <span className="shimmer-text">Powered by AI and Your Real Spending Habits</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-gray-400 text-sm sm:text-base mt-4 leading-relaxed font-body"
        >
          Personalized recommendations based on your lifestyle, spending behavior, and financial goals. Let our engine evaluate your transaction footprints in real-time.
        </motion.p>

        {/* Micro-timing info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold tracking-wide uppercase mt-8"
        >
          <Zap className="w-4 h-4 fill-emerald-400 animate-pulse text-emerald-400" />
          Takes less than 3 minutes
        </motion.div>

        {/* Start Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="w-full mt-8"
        >
          <button
            onClick={onStart}
            className="w-full sm:w-80 group relative overflow-hidden px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-600 to-rose-700 hover:from-pink-500 hover:to-rose-600 text-white font-bold tracking-wide shadow-[0_4px_20px_rgba(174,18,69,0.3)] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(174,18,69,0.5)] transform active:scale-98"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Start SmartMatch
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </motion.div>
      </div>

      {/* Footer Trust Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="w-full max-w-md mt-12 pt-6 border-t border-white/5"
      >
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mb-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <span className="text-[10px] text-gray-400 font-semibold tracking-tight">No Bureau Check</span>
            <span className="text-[8px] text-gray-500 font-medium">No impact on score</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mb-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <span className="text-[10px] text-gray-400 font-semibold tracking-tight">RBI-Compliant</span>
            <span className="text-[8px] text-gray-500 font-medium">100% secure encryption</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mb-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <span className="text-[10px] text-gray-400 font-semibold tracking-tight">Trusted Partner</span>
            <span className="text-[8px] text-gray-500 font-medium">Official Axis Bank pipeline</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
