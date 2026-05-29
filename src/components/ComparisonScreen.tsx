// src/components/ComparisonScreen.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, ShieldCheck, Scale, Award, Plane, AlertTriangle, ArrowLeft } from 'lucide-react';
import { CardRecommendation } from '../engine/recommendation';

interface ComparisonScreenProps {
  recommendations: CardRecommendation[];
  onBack: () => void;
  onApply: (cardId: string) => void;
}

export default function ComparisonScreen({ recommendations, onBack, onApply }: ComparisonScreenProps) {
  // Limit to top 3 cards as per PRD
  const topCards = recommendations.slice(0, 3);

  return (
    <div className="relative min-h-[85vh] flex flex-col justify-between py-4 px-3 select-none">
      
      {/* Background glow meshes */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-pink-900/5 blur-[90px] pointer-events-none" />

      {/* Header */}
      <div className="w-full flex justify-between items-center pb-3 border-b border-white/5 mb-4">
        <button onClick={onBack} className="text-gray-500 hover:text-white text-xs font-semibold flex items-center gap-1">
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Dashboard
        </button>
        <div className="flex items-center gap-1.5">
          <Scale className="w-4 h-4 text-pink-500" />
          <span className="text-xs font-bold text-pink-500 uppercase tracking-wide font-display">Step 6 of 6: Card Comparison</span>
        </div>
        <div className="w-16" /> {/* Spacer */}
      </div>

      {/* Comparison Grid Container */}
      <div className="flex-1 overflow-x-auto w-full py-2 pr-1 max-h-[66vh]">
        <div className="min-w-[480px] space-y-4">
          
          {/* Top Row: Cards Names */}
          <div className="grid grid-cols-4 gap-2 items-end">
            <div className="text-[10px] text-gray-500 font-bold uppercase pb-4">Comparison Matrix</div>
            
            {topCards.map((rec, index) => (
              <div 
                key={rec.card.id} 
                className={`glass-panel rounded-2xl p-3 text-center border relative overflow-hidden ${
                  index === 0 ? 'border-pink-500/40 bg-pink-950/[0.05]' : 'border-white/5 bg-white/[0.01]'
                }`}
              >
                {index === 0 && (
                  <div className="absolute top-0 left-0 right-0 py-0.5 bg-pink-600 text-[7px] text-white font-extrabold uppercase tracking-widest text-center">
                    Winner Match
                  </div>
                )}
                <span className="text-[8px] text-pink-400 font-extrabold uppercase tracking-wide block mt-1">
                  #{index + 1} Card Match
                </span>
                <h4 className="text-[10px] font-black text-white leading-tight font-display mt-1">
                  {rec.card.name.replace(' Credit Card', '')}
                </h4>
                <div className="text-[11px] font-bold text-white mt-1.5">
                  {rec.matchScore}% Fit
                </div>
              </div>
            ))}
          </div>

          {/* Row 2: Annual Fees */}
          <div className="grid grid-cols-4 gap-2 py-3 border-b border-white/5 text-xs">
            <div className="text-gray-400 font-semibold flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-pink-400" />
              Annual Fee
            </div>
            {topCards.map((rec) => (
              <div key={rec.card.id} className="text-center font-bold text-white">
                {rec.card.annualFee === 0 ? (
                  <span className="text-emerald-400">₹0 (Lifetime Free)</span>
                ) : (
                  `₹${rec.card.annualFee.toLocaleString('en-IN')}`
                )}
              </div>
            ))}
          </div>

          {/* Row 3: Net Annual Savings */}
          <div className="grid grid-cols-4 gap-2 py-3 border-b border-white/5 text-xs">
            <div className="text-gray-400 font-semibold flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              Est. Net Savings
            </div>
            {topCards.map((rec) => (
              <div key={rec.card.id} className="text-center text-white font-black font-body">
                ₹{rec.projectedSavings.toLocaleString('en-IN')}/yr
              </div>
            ))}
          </div>

          {/* Row 4: Core Rewards Rate */}
          <div className="grid grid-cols-4 gap-2 py-3 border-b border-white/5 text-xs">
            <div className="text-gray-400 font-semibold flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-pink-400" />
              Core Reward Math
            </div>
            {topCards.map((rec) => (
              <div key={rec.card.id} className="text-center text-gray-300 text-[10px] leading-tight px-1 font-body">
                {rec.card.id === 'axis-ace' && '5% Utility GPAY, 4% Swiggy/Zomato, 2% General'}
                {rec.card.id === 'freecharge-plus' && '5% Freecharge App bills, 2% local grocery, 1% other'}
                {rec.card.id === 'axis-atlas' && '10% on direct Flight/Hotel EDGE Miles bookings'}
                {rec.card.id === 'axis-magnus' && '12% on direct travel bookings, 2.4% other spends'}
                {rec.card.id === 'axis-neo' && '10% off Zomato, BookMyShow, Myntra discounts'}
              </div>
            ))}
          </div>

          {/* Row 5: Travel Perks */}
          <div className="grid grid-cols-4 gap-2 py-3 border-b border-white/5 text-xs">
            <div className="text-gray-400 font-semibold flex items-center gap-1">
              <Plane className="w-3.5 h-3.5 text-sky-400" />
              Lounge / Travel
            </div>
            {topCards.map((rec) => (
              <div key={rec.card.id} className="text-center text-gray-300 text-[10px] leading-tight px-1 font-body">
                {rec.card.id === 'axis-ace' && '4 complimentary domestic airport lounge visits / yr'}
                {rec.card.id === 'freecharge-plus' && 'No complimentary airport lounge access perks'}
                {rec.card.id === 'axis-atlas' && '8 domestic + 4 international lounge visits / yr'}
                {rec.card.id === 'axis-magnus' && 'Unlimited domestic/int lounge access for member+guest'}
                {rec.card.id === 'axis-neo' && 'Lacks airport lounge benefits, standard travel perks'}
              </div>
            ))}
          </div>

          {/* Row 6: Spending Fit */}
          <div className="grid grid-cols-4 gap-2 py-3 border-b border-white/5 text-xs">
            <div className="text-gray-400 font-semibold flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              Ideal Spending Fit
            </div>
            {topCards.map((rec) => (
              <div key={rec.card.id} className="text-center text-gray-300 text-[10px] font-semibold leading-snug px-1">
                {rec.card.idealUse}
              </div>
            ))}
          </div>

          {/* Row 7: Approval Odds */}
          <div className="grid grid-cols-4 gap-2 py-3 border-b border-white/5 text-xs">
            <div className="text-gray-400 font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Approval Likelihood
            </div>
            {topCards.map((rec) => (
              <div key={rec.card.id} className="text-center flex flex-col items-center">
                <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                  rec.approvalLikelihood === 'HIGH' 
                    ? 'bg-emerald-950/60 border border-emerald-500/20 text-emerald-400' 
                    : rec.approvalLikelihood === 'MEDIUM' 
                      ? 'bg-amber-950/60 border border-amber-500/20 text-amber-400' 
                      : 'bg-red-950/60 border border-red-500/20 text-red-400'
                }`}>
                  {rec.approvalLikelihood} ODDS
                </span>
              </div>
            ))}
          </div>

          {/* Row 8: Action CTAs */}
          <div className="grid grid-cols-4 gap-2 pt-4">
            <div />
            {topCards.map((rec) => (
              <button
                key={rec.card.id}
                onClick={() => onApply(rec.card.id)}
                className="py-2.5 rounded-xl bg-white hover:bg-gray-200 text-black font-extrabold text-[10px] tracking-wide transition-colors cursor-pointer text-center"
              >
                Apply Now
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Match Score Weight Breakdown & Safety Disclaimer */}
      <div className="w-full max-w-lg mx-auto bg-white/[0.01] border border-white/5 rounded-2xl p-4 mt-4 space-y-3">
        
        {/* Match Score Explanation */}
        <div className="border-b border-white/5 pb-2.5">
          <span className="text-[9px] text-pink-400 font-black uppercase tracking-wider block mb-1.5">Match Score Based On</span>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[9px] text-gray-300 font-semibold font-body">
            <div className="flex items-center gap-1 text-emerald-400">✓ Spending Fit (30% Weight)</div>
            <div className="flex items-center gap-1 text-emerald-400">✓ Reward Alignment (25% Weight)</div>
            <div className="flex items-center gap-1 text-emerald-400">✓ Net Annual Value (20% Weight)</div>
            <div className="flex items-center gap-1 text-emerald-400">✓ Fee Preference (10% Weight)</div>
            <div className="flex items-center gap-1 text-emerald-400">✓ Eligibility Profile (15% Weight)</div>
          </div>
        </div>

        <div className="flex items-start gap-2 text-[10px] text-gray-500 leading-relaxed font-body">
          <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
          <p>
            <strong>Disclaimer:</strong> {topCards[0].approvalLikelihood === 'HIGH' ? 'High' : topCards[0].approvalLikelihood === 'MEDIUM' ? 'Medium' : 'Low'} Approval Likelihood — Final approval is strictly subject to the issuer’s credit verification, KYC completion, and risk underwriting policies. Discovery yields represent advisory estimates.
          </p>
        </div>
      </div>
    </div>
  );
}
