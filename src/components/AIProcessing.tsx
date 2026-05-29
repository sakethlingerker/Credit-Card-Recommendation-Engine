// src/components/AIProcessing.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Loader2, Sparkles, AlertCircle, ShieldCheck } from 'lucide-react';
import { SpendingProfile } from '../engine/recommendation';

interface AIProcessingProps {
  profile: SpendingProfile;
  onFinished: () => void;
}

export default function AIProcessing({ profile, onFinished }: AIProcessingProps) {
  const [stage, setStage] = useState(0);
  const [insightIndex, setInsightIndex] = useState(0);

  const stages = [
    'Parsing transaction footprints & inputs...',
    'Categorizing spend profiles into lifestyle nodes...',
    'Evaluating eligible card portfolio...',
    'Evaluating credit eligibility & underwriting fit...',
    'Projecting net annual savings & milestone bonuses...',
    'Finalizing explainable recommendations & trade-offs...'
  ];

  // Derive custom insights from the actual user profile spends
  const totalSpend = Object.values(profile.spends).reduce((a, b) => a + b, 0);
  const utilityRatio = totalSpend > 0 ? Math.round((profile.spends.utility_bills / totalSpend) * 100) : 0;
  const foodRatio = totalSpend > 0 ? Math.round((profile.spends.food_delivery / totalSpend) * 100) : 0;
  const travelRatio = totalSpend > 0 ? Math.round((profile.spends.travel / totalSpend) * 100) : 0;

  const derivedInsights: string[] = [];

  // Generate insights based on spends
  if (profile.spends.utility_bills > 6000) {
    derivedInsights.push(`Detected high utility payments (₹${profile.spends.utility_bills.toLocaleString('en-IN')}/mo).`);
    derivedInsights.push(`Utility bills account for ${utilityRatio}% of monthly spending.`);
  }
  if (profile.spends.food_delivery > 5000) {
    derivedInsights.push(`Zomato / Swiggy / Dining represents ${foodRatio}% of your footprint.`);
    derivedInsights.push("High dining frequency detected; rewards optimization prioritized.");
  }
  if (profile.spends.travel > 15000) {
    derivedInsights.push(`Flights & hotels account for ${travelRatio}% of your spending.`);
    derivedInsights.push("Travel booking patterns favor high-value EDGE Miles over cashback.");
  }
  if (profile.spends.shopping > 10000) {
    derivedInsights.push(`Shopping behaviors support lifestyle discounts & UPI linkages.`);
  }
  if (profile.preferredReward === 'cashback') {
    derivedInsights.push("Current spending curves strongly favor high-efficiency cashback cards.");
  } else if (profile.preferredReward === 'travel') {
    derivedInsights.push("Travel preference aligned; premium lounge access priority loaded.");
  }

  // Baseline fallbacks if profile is sparse
  if (derivedInsights.length === 0) {
    derivedInsights.push("Baseline spending profile generated successfully.");
    derivedInsights.push("Evaluating standard cashback & shopping rewards fits.");
  }

  // Progression of loading stages
  useEffect(() => {
    const stageInterval = setInterval(() => {
      setStage(prev => {
        if (prev >= stages.length - 1) {
          clearInterval(stageInterval);
          setTimeout(onFinished, 1200); // Complete and fire callback
          return prev;
        }
        return prev + 1;
      });
    }, 1800);

    return () => clearInterval(stageInterval);
  }, [onFinished, stages.length]);

  // Progression of insights
  useEffect(() => {
    const insightInterval = setInterval(() => {
      setInsightIndex(prev => (prev + 1) % derivedInsights.length);
    }, 2800);

    return () => clearInterval(insightInterval);
  }, [derivedInsights.length]);

  return (
    <div className="relative min-h-[85vh] flex flex-col justify-between items-center py-10 px-4 scanlines">
      {/* Laser scanning line */}
      <div className="scan-laser" />

      {/* Background neon elements */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-pink-900/10 blur-[90px] pointer-events-none" />

      <div className="w-full flex justify-center items-center gap-2 mb-6">
        <Loader2 className="w-4 h-4 text-pink-500 animate-spin" />
        <span className="text-[10px] text-pink-500 font-bold tracking-widest uppercase">Step 4 of 6: AI Underwriting Scanners</span>
      </div>

      {/* Core Loader Visualization */}
      <div className="flex-1 flex flex-col justify-center items-center text-center max-w-sm w-full mt-4">
        
        {/* Glowing Brain Circle */}
        <motion.div 
          animate={{ 
            scale: [1, 1.05, 1],
            boxShadow: [
              "0 0 30px 5px rgba(174, 18, 69, 0.15)",
              "0 0 50px 10px rgba(174, 18, 69, 0.3)",
              "0 0 30px 5px rgba(174, 18, 69, 0.15)"
            ]
          }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="w-20 h-20 rounded-full bg-pink-950/40 border border-pink-700/40 flex items-center justify-center mb-8"
        >
          <BrainCircuit className="w-10 h-10 text-pink-400" />
        </motion.div>

        {/* Dynamic Stage Title */}
        <div className="h-10 mb-4 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.h3
              key={stage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-sm font-bold text-white uppercase tracking-wider font-display"
            >
              {stages[stage]}
            </motion.h3>
          </AnimatePresence>
        </div>

        {/* Segmented Loading Indicators */}
        <div className="flex gap-1.5 w-40 mb-10 justify-center">
          {stages.map((_, idx) => (
            <div 
              key={idx}
              className={`h-1 rounded-full transition-all duration-500 ${
                idx === stage 
                  ? 'w-8 bg-pink-500' 
                  : idx < stage 
                    ? 'w-3 bg-emerald-500' 
                    : 'w-3 bg-white/10'
              }`}
            />
          ))}
        </div>

        {/* Dynamic Insights Panel */}
        <div className="w-full glass-panel rounded-2xl p-5 border border-white/5 bg-white/[0.01]">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-pink-400 uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            AI Extracted Insights
          </div>
          
          <div className="h-16 flex items-center justify-center text-center px-2">
            <AnimatePresence mode="wait">
              <motion.p
                key={insightIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="text-xs text-gray-300 font-medium font-body leading-relaxed"
              >
                “{derivedInsights[insightIndex]}”
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Safety Compliance Footer */}
      <div className="w-full max-w-xs text-center pt-4 border-t border-white/5 flex items-center justify-center gap-1.5 text-[9px] text-gray-600 font-medium">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
        Processing inside direct local pipeline. Aligned with RBI guidelines.
      </div>
    </div>
  );
}
