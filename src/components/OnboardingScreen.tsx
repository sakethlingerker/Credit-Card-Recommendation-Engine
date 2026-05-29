// src/components/OnboardingScreen.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageSquare, Shield, Check, Wallet, CircleDollarSign } from 'lucide-react';
import { SpendingProfile } from '../engine/recommendation';

interface OnboardingScreenProps {
  initialProfile: Partial<SpendingProfile>;
  onCompleteStage1: (profileData: {
    preferredReward: SpendingProfile['preferredReward'];
    incomeRange: SpendingProfile['incomeRange'];
    hasExistingCard: SpendingProfile['hasExistingCard'];
  }) => void;
  onBack: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  options?: string[];
  type?: 'reward' | 'income' | 'card';
}

export default function OnboardingScreen({ initialProfile, onCompleteStage1, onBack }: OnboardingScreenProps) {
  const [step, setStep] = useState(0); // 0: preferredReward, 1: incomeRange, 2: hasExistingCard
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Store answers locally during the chat flow
  const [preferredReward, setPreferredReward] = useState<SpendingProfile['preferredReward'] | null>(null);
  const [incomeRange, setIncomeRange] = useState<SpendingProfile['incomeRange'] | null>(null);
  const [hasExistingCard, setHasExistingCard] = useState<boolean | null>(null);

  // Scroll to bottom whenever messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Initial bot message
  useEffect(() => {
    setIsTyping(true);
    const timer = setTimeout(() => {
      setIsTyping(false);
      setMessages([
        {
          id: 'welcome',
          sender: 'bot',
          text: "Hi! I am your Axis SmartMatch AI assistant. Let's find your perfect card match. To start, what matters most to you in your new credit card?",
          options: ['Cashback & Bills', 'Travel Perks', 'Shopping Discounts', 'Fuel Savings'],
          type: 'reward'
        }
      ]);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSelectOption = (option: string, type: 'reward' | 'income' | 'card') => {
    // Add user answer message
    const userMessageId = `user-${type}`;
    const newMessages = [...messages, { id: userMessageId, sender: 'user' as const, text: option }];
    setMessages(newMessages);

    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);

      if (type === 'reward') {
        const rewardMapping: Record<string, SpendingProfile['preferredReward']> = {
          'Cashback & Bills': 'cashback',
          'Travel Perks': 'travel',
          'Shopping Discounts': 'shopping',
          'Fuel Savings': 'fuel'
        };
        setPreferredReward(rewardMapping[option]);
        setStep(1);

        setMessages(prev => [
          ...prev,
          {
            id: 'income-question',
            sender: 'bot',
            text: "Got it! Cashback is a smart preference. Next, what is your annual income range? This helps us evaluate card eligibility in the background.",
            options: ['< 5 LPA', '5-12 LPA', '12-24 LPA', '24+ LPA'],
            type: 'income'
          }
        ]);
      } else if (type === 'income') {
        setIncomeRange(option as SpendingProfile['incomeRange']);
        setStep(2);

        setMessages(prev => [
          ...prev,
          {
            id: 'card-question',
            sender: 'bot',
            text: "Perfect. And lastly, do you currently own an active credit card from any bank? This helps tailor our rewards optimization logic.",
            options: ['Yes, I have one', 'No, this is my first card'],
            type: 'card'
          }
        ]);
      } else if (type === 'card') {
        const hasCard = option === 'Yes, I have one';
        setHasExistingCard(hasCard);
        
        // Finalize Stage 1
        setTimeout(() => {
          if (preferredReward && incomeRange) {
            onCompleteStage1({
              preferredReward,
              incomeRange,
              hasExistingCard: hasCard
            });
          }
        }, 800);
      }
    }, 1200);
  };

  const getProgressPercentage = () => {
    if (step === 0) return 33;
    if (step === 1) return 66;
    return 100;
  };

  return (
    <div className="relative min-h-[85vh] flex flex-col justify-between py-4 px-3 select-none">
      
      {/* Onboarding Header */}
      <div className="w-full flex justify-between items-center pb-3 border-b border-white/5">
        <button onClick={onBack} className="text-gray-500 hover:text-white text-xs font-semibold">
          Back
        </button>
        
        {/* Progress Bar Container */}
        <div className="flex-1 max-w-[150px] mx-4 bg-white/5 h-1.5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${getProgressPercentage()}%` }}
            className="h-full bg-gradient-to-r from-pink-500 to-rose-600 rounded-full"
          />
        </div>

        <span className="text-[10px] text-pink-400 font-bold tracking-wider uppercase">
          Step 2 of 6: Chat Onboarding
        </span>
      </div>

      {/* Dynamic Chat Area */}
      <div className="flex-1 overflow-y-auto py-4 px-2 space-y-4 max-h-[55vh]">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4 }}
              className={`flex items-start gap-2.5 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
            >
              {msg.sender === 'bot' && (
                <div className="w-8 h-8 rounded-full bg-pink-900/40 border border-pink-700/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Sparkles className="w-3.5 h-3.5 text-pink-400" />
                </div>
              )}
              
              <div 
                className={`p-3.5 rounded-2xl text-xs leading-relaxed font-body ${
                  msg.sender === 'user'
                    ? 'bg-pink-700 text-white rounded-tr-none shadow-[0_2px_10px_rgba(174,18,69,0.2)]'
                    : 'glass-panel text-gray-200 border border-white/5 rounded-tl-none bg-white/[0.02]'
                }`}
              >
                {msg.text}
              </div>
            </motion.div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-start gap-2.5 mr-auto"
            >
              <div className="w-8 h-8 rounded-full bg-pink-900/40 border border-pink-700/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Sparkles className="w-3.5 h-3.5 text-pink-400" />
              </div>
              <div className="glass-panel text-gray-400 text-xs px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1 bg-white/[0.02]">
                <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0 }} className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-pink-500" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Control Area for Option Chips */}
      <div className="w-full max-w-lg mx-auto py-2">
        <AnimatePresence mode="wait">
          {!isTyping && messages.length > 0 && messages[messages.length - 1].sender === 'bot' && (
            <motion.div
              key={messages[messages.length - 1].id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-2.5"
            >
              <div className="flex flex-wrap gap-2 justify-center">
                {messages[messages.length - 1].options?.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => handleSelectOption(opt, messages[messages.length - 1].type!)}
                    className="px-4 py-3 text-xs font-bold rounded-2xl border border-white/10 hover:border-pink-500/40 hover:bg-pink-950/20 text-gray-300 hover:text-white transition-all cursor-pointer transform active:scale-98 shadow-sm flex items-center gap-1.5 bg-white/[0.01]"
                  >
                    {messages[messages.length - 1].type === 'reward' && <Wallet className="w-3.5 h-3.5 text-pink-400" />}
                    {messages[messages.length - 1].type === 'income' && <CircleDollarSign className="w-3.5 h-3.5 text-emerald-400" />}
                    {opt}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Chat Footer Security Info */}
      <div className="w-full max-w-lg mx-auto pt-3 border-t border-white/5 flex items-center justify-center gap-2 text-[9px] text-gray-600 font-medium">
        <Shield className="w-3.5 h-3.5 text-emerald-600" />
        All conversational records are stored under bank-grade compliance & encrypted.
      </div>
    </div>
  );
}
