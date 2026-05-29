// src/components/ApplicationScreen.tsx
'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, Loader2, Sparkles, ChevronLeft, 
  Check, Lock, AlertCircle, Save, Smartphone 
} from 'lucide-react';
import { CreditCard } from '../engine/recommendation';

interface ApplicationScreenProps {
  card: CreditCard;
  userData: {
    fullName?: string;
    email?: string;
    phone?: string;
    incomeRange: string;
  };
  onBack: () => void;
  onComplete: () => void;
}

export default function ApplicationScreen({ card, userData, onBack, onComplete }: ApplicationScreenProps) {
  // Mock form state prefilled with user details
  const [fullName, setFullName] = useState(userData.fullName || '');
  const [email, setEmail] = useState(userData.email || '');
  const [phone, setPhone] = useState(userData.phone || '');
  const [employmentType, setEmploymentType] = useState('Salaried');
  const [panNumber, setPanNumber] = useState('');
  const [consented, setConsented] = useState(true);

  // Flow states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStage, setSubmitStage] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [isSavedDraft, setIsSavedDraft] = useState(false);

  const stages = [
    'Encrypting secure application packet...',
    'Matching profile variables against Axis underwriting policies...',
    'Performing instant KYC mock assessment...',
    'Completing initial eligibility screening...'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!panNumber || panNumber.length < 10) return;

    setIsSubmitting(true);
    setSubmitStage(0);

    // Loop through submission stages to show premium underwriting intelligence
    const stageInterval = setInterval(() => {
      setSubmitStage(prev => {
        if (prev >= stages.length - 1) {
          clearInterval(stageInterval);
          setTimeout(() => {
            setIsSubmitting(false);
            setSubmitted(true);
            setReferenceId(`AXIS-FC-${Math.floor(100000 + Math.random() * 900000)}`);
          }, 800);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);
  };

  const handleSaveDraft = () => {
    setIsSavedDraft(true);
    setTimeout(() => {
      setIsSavedDraft(false);
    }, 1800);
  };

  return (
    <div className="relative min-h-[85vh] flex flex-col justify-between py-4 px-3 select-none">
      
      {/* Background glow meshes */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-pink-900/5 rounded-full blur-[90px] pointer-events-none" />

      {/* Header */}
      <div className="w-full flex justify-between items-center pb-3 border-b border-white/5 mb-4">
        {!submitted && !isSubmitting ? (
          <button onClick={onBack} className="text-gray-500 hover:text-white text-xs font-semibold flex items-center gap-1">
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>
        ) : (
          <div className="w-10" />
        )}
        
        <span className="text-xs font-bold text-gray-400">
          {submitted ? 'Application Completed' : 'Fast-Track Checkout'}
        </span>
        
        {!submitted && !isSubmitting ? (
          <button 
            onClick={handleSaveDraft}
            className="text-xs font-semibold text-pink-400 hover:text-pink-300 flex items-center gap-1 bg-pink-950/20 border border-pink-700/20 px-2.5 py-1 rounded-xl"
          >
            <Save className="w-3.5 h-3.5" />
            {isSavedDraft ? 'Saved!' : 'Save Draft'}
          </button>
        ) : (
          <div className="w-10" />
        )}
      </div>

      <AnimatePresence mode="wait">
        
        {/* SUBMISSION PENDING / FORM */}
        {!isSubmitting && !submitted && (
          <motion.form 
            key="form"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="flex-1 flex flex-col max-w-lg mx-auto w-full py-2 space-y-4 overflow-y-auto max-h-[66vh] pr-1"
          >
            {/* Brief review banner */}
            <div className="glass-panel rounded-2xl p-4 border border-white/5 bg-white/[0.01] flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-pink-950/40 border border-pink-700/30 flex items-center justify-center flex-shrink-0 text-pink-400">
                <Sparkles className="w-5 h-5 text-pink-500" />
              </div>
              <div>
                <span className="text-[8px] text-gray-500 font-bold block uppercase tracking-wider">Fast-track checkout</span>
                <span className="text-xs font-bold text-white leading-normal">
                  Applying for <span className="text-pink-400 font-extrabold">{card.name}</span>
                </span>
                <span className="text-[10px] text-gray-400 block mt-0.5 leading-none">
                  ⚡ Estimated completion time: Under 2 minutes
                </span>
              </div>
            </div>

            {/* Segment 1: Contact Details */}
            <div className="space-y-3 bg-white/[0.01] border border-white/5 rounded-2xl p-4">
              <span className="text-[9px] text-gray-500 font-bold block uppercase tracking-wider mb-1">Personal Context (Prefilled)</span>
              
              {/* Full Name */}
              <div>
                <label className="text-[10px] text-gray-400 font-semibold block mb-1">Full Name (Matching PAN)</label>
                <input 
                  type="text" required placeholder="John Doe" value={fullName} onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-white/5 rounded-xl border border-white/10 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-pink-500 transition-colors font-body"
                />
              </div>

              {/* Email Address */}
              <div>
                <label className="text-[10px] text-gray-400 font-semibold block mb-1">Email Address</label>
                <input 
                  type="email" required placeholder="example@example.com" value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 rounded-xl border border-white/10 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-pink-500 transition-colors font-body"
                />
              </div>

              {/* Mobile Phone */}
              <div>
                <label className="text-[10px] text-gray-400 font-semibold block mb-1">Mobile Number (Aadhaar Linked)</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3 text-xs text-gray-500 font-semibold font-mono">+91</span>
                  <input 
                    type="tel" required pattern="[6-9][0-9]{9}" placeholder="1234567890" value={phone} onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white/5 rounded-xl border border-white/10 pl-11 pr-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-pink-500 transition-colors font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Segment 2: Financial Details */}
            <div className="space-y-3 bg-white/[0.01] border border-white/5 rounded-2xl p-4">
              <span className="text-[9px] text-gray-500 font-bold block uppercase tracking-wider mb-1">Employment Context</span>

              {/* Employment Type */}
              <div className="grid grid-cols-2 gap-2">
                {['Salaried', 'Self-Employed'].map((type) => (
                  <button
                    key={type} type="button" onClick={() => setEmploymentType(type)}
                    className={`py-2.5 text-xs font-bold rounded-xl border transition-all cursor-pointer text-center ${
                      employmentType === type 
                        ? 'border-pink-500 bg-pink-950/20 text-white' 
                        : 'border-white/5 bg-white/[0.01] text-gray-500 hover:text-white'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              {/* PAN Number */}
              <div>
                <label className="text-[10px] text-gray-400 font-semibold block mb-1">PAN Card Number (For Identity Verification)</label>
                <input 
                  type="text" required placeholder="ABCDE1234F" maxLength={10} value={panNumber} onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                  className="w-full bg-white/5 rounded-xl border border-white/10 px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-pink-500 transition-colors font-mono tracking-widest"
                />
              </div>

              {/* Income Range (Prefilled, Read only/disabled) */}
              <div>
                <label className="text-[10px] text-gray-400 font-semibold block mb-1">Self-Declared Income (Derived)</label>
                <input 
                  type="text" disabled value={`${userData.incomeRange} (Matched & Locked)`}
                  className="w-full bg-white/5 rounded-xl border border-white/5 px-3.5 py-2.5 text-xs text-gray-500 font-bold cursor-not-allowed font-body"
                />
              </div>
            </div>

            {/* Terms and Consent */}
            <label className="flex items-start gap-2.5 px-1 cursor-pointer">
              <input 
                type="checkbox" required checked={consented} onChange={(e) => setConsented(e.target.checked)}
                className="mt-0.5 rounded border-white/10 bg-white/5 accent-pink-600 text-white w-4 h-4 cursor-pointer focus:ring-0 focus:ring-offset-0"
              />
              <span className="text-[10px] text-gray-500 leading-relaxed font-body">
                I hereby consent to Axis Bank / Freecharge to verify my identity via Aadhaar/PAN pipelines. I understand this action in sandbox does NOT execute real credit bureau checks.
              </span>
            </label>

            {/* Submit CTA */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-pink-600 to-rose-700 hover:from-pink-500 hover:to-rose-600 text-white font-extrabold tracking-wide shadow-lg transform active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4 text-white" />
                Submit Secure Application
              </button>
            </div>
          </motion.form>
        )}

        {/* SUBMISSION PROCESSING */}
        {isSubmitting && !submitted && (
          <motion.div 
            key="submitting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col justify-center items-center text-center max-w-sm mx-auto w-full py-10"
          >
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
              className="w-16 h-16 rounded-full border-t-2 border-pink-500 border-r-2 border-pink-500/20 flex items-center justify-center mb-8"
            />
            
            <AnimatePresence mode="wait">
              <motion.h3 
                key={submitStage}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.3 }}
                className="text-xs font-bold text-white uppercase tracking-wider h-12 flex items-center px-4 leading-normal font-display"
              >
                {stages[submitStage]}
              </motion.h3>
            </AnimatePresence>

            <span className="text-[9px] text-gray-600 font-bold uppercase mt-4">
              Securing Axis API Channel...
            </span>
          </motion.div>
        )}

        {/* APPLICATION SUBMITTED / SUCCESS */}
        {submitted && (
          <motion.div 
            key="submitted"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 flex flex-col justify-center items-center text-center max-w-sm mx-auto w-full py-6 space-y-6"
          >
            {/* Animated Success Badge */}
            <motion.div 
              initial={{ scale: 0.3 }}
              animate={{ scale: [1.2, 0.9, 1] }}
              transition={{ duration: 0.5 }}
              className="w-16 h-16 rounded-full bg-emerald-950/60 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.3)]"
            >
              <Check className="w-8 h-8 text-emerald-400 font-black" />
            </motion.div>

            <div>
              <h2 className="text-2xl font-black text-white leading-tight font-display tracking-tight">
                Application Received
              </h2>
              <span className="text-xs font-bold text-emerald-400 block tracking-wide uppercase mt-1.5 font-display">
                ✓ Initial Eligibility Verification Passed
              </span>
              <p className="text-gray-400 text-[11px] mt-2.5 leading-relaxed font-body">
                Congratulations, your digital application for <span className="text-pink-400 font-bold">{card.name}</span> has been securely logged and successfully routed.
              </p>
            </div>

            {/* Reference ID Card */}
            <div className="w-full bg-white/[0.01] border border-white/5 rounded-2xl p-4 text-center font-mono">
              <span className="text-[8px] text-gray-600 block font-semibold tracking-widest uppercase">Axis Secure Application ID</span>
              <span className="text-base font-black text-white block mt-1 tracking-wider">{referenceId}</span>
              <span className="text-[8px] text-emerald-400 block font-semibold uppercase tracking-wider mt-1.5 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Linked to Aadhaar Profile
              </span>
            </div>

            <p className="text-[10px] text-gray-500 leading-normal max-w-xs font-body">
              <strong>Next Steps:</strong> In a real deployment, a bank verification agent would call you to finalize your biometric KYC check, and the card would be dispatched to your Aadhaar address within 3-5 business days.
            </p>

            <button
              onClick={onComplete}
              className="w-full py-4 rounded-2xl bg-white text-black font-extrabold tracking-wide hover:bg-gray-200 transition-colors shadow-lg transform active:scale-98"
            >
              Return to Landing Page
            </button>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
