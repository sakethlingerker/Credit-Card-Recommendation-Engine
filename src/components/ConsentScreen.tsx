// src/components/ConsentScreen.tsx
'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ToggleLeft, ToggleRight, Lock, HelpCircle, Check, Eye } from 'lucide-react';

interface ConsentScreenProps {
  onAccept: (consents: {
    smsParsing: boolean;
    statementUpload: boolean;
    freechargeHistory: boolean;
  }) => void;
  onBack: () => void;
}

export default function ConsentScreen({ onAccept, onBack }: ConsentScreenProps) {
  const [smsParsing, setSmsParsing] = useState(true);
  const [statementUpload, setStatementUpload] = useState(true);
  const [freechargeHistory, setFreechargeHistory] = useState(true);

  return (
    <div className="relative min-h-[85vh] flex flex-col justify-between py-6 px-4 select-none">
      
      {/* Top Banner */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full flex justify-between items-center pb-4 border-b border-white/5"
      >
        <button onClick={onBack} className="text-gray-500 hover:text-white text-xs font-semibold">
          Back
        </button>
        <span className="text-xs font-bold text-pink-500 uppercase tracking-wide">Step 1 of 6: Data Privacy & Consent</span>
        <div className="w-8" /> {/* Spacer */}
      </motion.div>

      {/* Main Container */}
      <div className="flex-1 flex flex-col justify-center max-w-lg mx-auto w-full mt-6">
        
        {/* Shield Icon and Title */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center mb-6"
        >
          <div className="w-14 h-14 rounded-2xl bg-emerald-950/40 border border-emerald-500/20 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(16,185,129,0.1)]">
            <Lock className="w-6 h-6 text-emerald-400" />
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight font-display">
            You are in full control of your data
          </h2>
          <p className="text-gray-400 text-xs mt-2 leading-relaxed max-w-sm">
            Axis SmartMatch AI follows a strict consent-first architecture aligned with RBI digital data privacy regulations.
          </p>
        </motion.div>

        {/* Required Data Segment */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel rounded-2xl p-4 mb-4 border border-white/5 bg-white/[0.02]"
        >
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-pink-900/40 border border-pink-700/30 text-[9px] font-bold text-pink-400">REQUIRED</span>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display">Baseline Financial Context</h4>
              </div>
              <p className="text-[11px] text-gray-400 mt-1">
                Income range, basic lifestyle spends, and card preferences.
              </p>
            </div>
            <span className="w-5 h-5 rounded-full bg-emerald-900/40 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Check className="w-3 h-3" />
            </span>
          </div>
        </motion.div>

        {/* Optional Data Segment Title */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.18 }}
          className="flex justify-between items-center mb-2 px-1"
        >
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Smart Mode Permissions (Optional)</span>
          <span className="text-[10px] text-pink-400 font-medium">Improves accuracy by +42%</span>
        </motion.div>

        {/* Optional Integrations Toggles */}
        <div className="space-y-3">
          
          {/* SMS Parsing */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`glass-panel rounded-2xl p-4 transition-all duration-300 ${smsParsing ? 'border-pink-500/20 bg-pink-950/[0.05]' : 'border-white/5 bg-white/[0.01]'}`}
          >
            <div className="flex justify-between items-center">
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-white">Consented Transaction SMS Analysis</h4>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/20 text-emerald-400 font-semibold">Mocked</span>
                </div>
                <p className="text-[11px] text-gray-400 mt-0.5 leading-relaxed">
                  Analyzes utility recharges, food order alerts, and transaction notifications. No personal texts are accessed.
                </p>
              </div>
              <button 
                onClick={() => setSmsParsing(!smsParsing)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                {smsParsing ? (
                  <ToggleRight className="w-10 h-10 text-pink-500 fill-pink-500/10" />
                ) : (
                  <ToggleLeft className="w-10 h-10 text-gray-600" />
                )}
              </button>
            </div>
          </motion.div>

          {/* Statement Upload */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className={`glass-panel rounded-2xl p-4 transition-all duration-300 ${statementUpload ? 'border-pink-500/20 bg-pink-950/[0.05]' : 'border-white/5 bg-white/[0.01]'}`}
          >
            <div className="flex justify-between items-center">
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-white">Secure Bank Statement Processing</h4>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/20 text-emerald-400 font-semibold">Mocked</span>
                </div>
                <p className="text-[11px] text-gray-400 mt-0.5 leading-relaxed">
                  Extracts spending distributions and recurring subscriptions from standard PDF/CSV statement uploads.
                </p>
              </div>
              <button 
                onClick={() => setStatementUpload(!statementUpload)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                {statementUpload ? (
                  <ToggleRight className="w-10 h-10 text-pink-500 fill-pink-500/10" />
                ) : (
                  <ToggleLeft className="w-10 h-10 text-gray-600" />
                )}
              </button>
            </div>
          </motion.div>

          {/* Freecharge Ecosystem Integration */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={`glass-panel rounded-2xl p-4 transition-all duration-300 ${freechargeHistory ? 'border-pink-500/20 bg-pink-950/[0.05]' : 'border-white/5 bg-white/[0.01]'}`}
          >
            <div className="flex justify-between items-center">
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-white">Freecharge App Transaction Footprint</h4>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/20 text-emerald-400 font-semibold">Mocked</span>
                </div>
                <p className="text-[11px] text-gray-400 mt-0.5 leading-relaxed">
                  Maps bill recharges, payments history, and wallet usages to unlock ecosystem rewards (e.g. Freecharge Plus).
                </p>
              </div>
              <button 
                onClick={() => setFreechargeHistory(!freechargeHistory)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                {freechargeHistory ? (
                  <ToggleRight className="w-10 h-10 text-pink-500 fill-pink-500/10" />
                ) : (
                  <ToggleLeft className="w-10 h-10 text-gray-600" />
                )}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Dynamic Microcopy details */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="flex items-start gap-2 bg-white/[0.01] rounded-xl p-3 border border-white/5 mt-4"
        >
          <Eye className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" />
          <p className="text-[10px] text-gray-500 leading-relaxed">
            <strong>Privacy Policy Guarantee:</strong> We do NOT pull a hard credit check or bureau records. No spam, no unsolicited calls. Your selections are strictly confidential. Permissions can be revoked at any time.
          </p>
        </motion.div>
      </div>

      {/* Action Footer */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full max-w-lg mx-auto mt-6"
      >
        <button
          onClick={() => onAccept({ smsParsing, statementUpload, freechargeHistory })}
          className="w-full py-4 rounded-2xl bg-white text-black font-extrabold tracking-wide hover:bg-gray-200 transition-colors shadow-lg transform active:scale-98"
        >
          Accept & Continue
        </button>
      </motion.div>
    </div>
  );
}
