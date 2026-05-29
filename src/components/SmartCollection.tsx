// src/components/SmartCollection.tsx
'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, BrainCircuit, ShieldCheck, Check, Upload, 
  MessageSquareCode, Radio, Info, ChevronRight, Sliders, AlertCircle
} from 'lucide-react';
import { SpendingProfile } from '../engine/recommendation';

interface SmartCollectionProps {
  onComplete: (data: {
    collectionMode: 'FAST' | 'SMART';
    spends: SpendingProfile['spends'];
    feeComfort: SpendingProfile['feeComfort'];
    freechargeUser: boolean;
    hasStatementUploaded?: boolean;
    hasSmsScanned?: boolean;
  }) => void;
  onBack: () => void;
}

export default function SmartCollection({ onComplete, onBack }: SmartCollectionProps) {
  const [mode, setMode] = useState<'SELECT' | 'FAST_FORM' | 'SMART_FORM'>('SELECT');
  
  // States for Fast Mode manual spends
  const [utilitySpend, setUtilitySpend] = useState(5000);
  const [foodSpend, setFoodSpend] = useState(3000);
  const [shoppingSpend, setShoppingSpend] = useState(8000);
  const [travelSpend, setTravelSpend] = useState(2000);
  const [fuelSpend, setFuelSpend] = useState(1500);
  const [othersSpend, setOthersSpend] = useState(4000);
  const [feeComfort, setFeeComfort] = useState<SpendingProfile['feeComfort']>('LOW');

  // States for Smart Mode simulators
  const [smsScanned, setSmsScanned] = useState(false);
  const [smsScanning, setSmsScanning] = useState(false);
  const [smsResults, setSmsResults] = useState<any>(null);

  const [fileUploaded, setFileUploaded] = useState(false);
  const [fileUploading, setFileUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [fileResults, setFileResults] = useState<any>(null);

  const [fcLinked, setFcLinked] = useState(false);
  const [fcLinking, setFcLinking] = useState(false);

  // Quick select presets to demonstrate standard user personas:
  const loadPersona = (personaType: 'RIYA' | 'RAHUL' | 'AMAN') => {
    if (personaType === 'RIYA') {
      // Cashback Optimizer
      setUtilitySpend(12000);
      setFoodSpend(8000);
      setShoppingSpend(10000);
      setTravelSpend(1500);
      setFuelSpend(1000);
      setOthersSpend(3000);
      setFeeComfort('LOW');
    } else if (personaType === 'RAHUL') {
      // Travel Enthusiast
      setUtilitySpend(4000);
      setFoodSpend(12000);
      setShoppingSpend(20000);
      setTravelSpend(40000);
      setFuelSpend(3000);
      setOthersSpend(10000);
      setFeeComfort('HIGH');
    } else if (personaType === 'AMAN') {
      // First Time Credit / UPI Budget User
      setUtilitySpend(2500);
      setFoodSpend(4000);
      setShoppingSpend(5000);
      setTravelSpend(500);
      setFuelSpend(1000);
      setOthersSpend(2000);
      setFeeComfort('NONE');
    }
  };

  // Trigger SMS scan simulation
  const handleSmsScan = () => {
    setSmsScanning(true);
    setTimeout(() => {
      setSmsScanning(false);
      setSmsScanned(true);
      setSmsResults({
        utility_bills: 12000,
        food_delivery: 8000,
        shopping: 10000,
        fuel: 1000,
        others: 4000
      });
      // Boost initial inputs
      setUtilitySpend(12000);
      setFoodSpend(8000);
      setShoppingSpend(10000);
      setFuelSpend(1000);
      setOthersSpend(4000);
    }, 2000);
  };

  // Trigger PDF Statement Upload simulation
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setFileUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setFileUploading(false);
            setFileUploaded(true);
            setFileResults({
              travel: 40000,
              shopping: 20000,
              food_delivery: 12000,
              others: 10000
            });
            // Update sliders
            setTravelSpend(40000);
            setShoppingSpend(20000);
            setFoodSpend(12000);
            setOthersSpend(10000);
            setFeeComfort('HIGH');
          }, 400);
          return 100;
        }
        return prev + 25;
      });
    }, 300);
  };

  // Trigger Freecharge Sync simulation
  const handleFcSync = () => {
    setFcLinking(true);
    setTimeout(() => {
      setFcLinking(false);
      setFcLinked(true);
      // Eco system boost
      setUtilitySpend(prev => Math.max(prev, 7000));
    }, 1500);
  };

  const handleFinish = () => {
    const finalSpends = {
      utility_bills: utilitySpend,
      food_delivery: foodSpend,
      shopping: shoppingSpend,
      travel: travelSpend,
      fuel: fuelSpend,
      others: othersSpend
    };

    onComplete({
      collectionMode: mode === 'SMART_FORM' ? 'SMART' : 'FAST',
      spends: finalSpends,
      feeComfort,
      freechargeUser: fcLinked,
      hasStatementUploaded: fileUploaded,
      hasSmsScanned: smsScanned
    });
  };

  return (
    <div className="relative min-h-[85vh] flex flex-col justify-between py-4 px-3 select-none">
      
      {/* Dynamic Header */}
      <div className="w-full flex justify-between items-center pb-3 border-b border-white/5">
        <button 
          onClick={() => {
            if (mode === 'SELECT') onBack();
            else setMode('SELECT');
          }} 
          className="text-gray-500 hover:text-white text-xs font-semibold"
        >
          Back
        </button>
        <span className="text-xs font-bold text-pink-500 uppercase tracking-wide">
          Step 3 of 6: Spending Profile Collection
        </span>
        <div className="w-8" />
      </div>

      {/* Mode Selection Screen */}
      <AnimatePresence mode="wait">
        {mode === 'SELECT' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col justify-center max-w-lg mx-auto w-full py-6 space-y-6"
          >
            <div className="text-center mb-2">
              <h2 className="text-2xl font-extrabold text-white tracking-tight font-display">
                How should we scan your habits?
              </h2>
              <p className="text-gray-400 text-xs mt-1.5 leading-relaxed">
                Choose the discovery method that best fits your preference. Smart Mode offers the highest accuracy confidence.
              </p>
            </div>

            {/* Fast Mode Selection Card */}
            <button
              onClick={() => setMode('FAST_FORM')}
              className="glass-panel text-left rounded-2xl p-5 hover:border-pink-500/30 hover:bg-pink-950/[0.03] transition-all transform active:scale-99 flex items-start gap-4 border border-white/5 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-950/40 border border-amber-500/20 flex items-center justify-center flex-shrink-0 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.1)]">
                <Zap className="w-5 h-5 fill-amber-400/20 text-amber-400" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold text-white font-display">Fast Mode</h3>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-950 text-amber-400 font-semibold border border-amber-500/20">Manual</span>
                </div>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                  Provide manual estimates of your spending. Fast, private, instant recommendation.
                </p>
                <div className="flex items-center gap-1.5 text-[10px] text-gray-500 mt-2 font-medium">
                  <Zap className="w-3.5 h-3.5" />
                  Takes 30 seconds
                </div>
              </div>
            </button>

            {/* Smart Mode Selection Card */}
            <button
              onClick={() => setMode('SMART_FORM')}
              className="glass-panel text-left rounded-2xl p-5 hover:border-pink-500/30 hover:bg-pink-950/[0.03] transition-all transform active:scale-99 flex items-start gap-4 border border-white/5 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-pink-950/40 border border-pink-700/30 flex items-center justify-center flex-shrink-0 text-pink-400 shadow-[0_0_15px_rgba(174,18,69,0.15)]">
                <BrainCircuit className="w-5 h-5 text-pink-400" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold text-white font-display">Smart Mode</h3>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-pink-950 text-pink-400 font-semibold border border-pink-700/20">AI Automated</span>
                </div>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                  Mock SMS parse or upload a bank statement PDF. The system automatically categorizes your exact spend curve.
                </p>
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/20 text-[9px] font-bold text-emerald-400 flex items-center gap-1">
                    Expected Match Quality: 92%
                  </span>
                  <span className="px-2 py-0.5 rounded bg-pink-950/60 border border-pink-500/20 text-[9px] font-bold text-pink-400 flex items-center gap-1">
                    Confidence Level: HIGH
                  </span>
                </div>
              </div>
            </button>

            {/* Trust disclaimer */}
            <div className="flex items-start gap-2 bg-white/[0.01] rounded-xl p-3 border border-white/5">
              <ShieldCheck className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
              <span className="text-[10px] text-gray-500 leading-normal">
                Regardless of your choice, all transaction analyses are local-sandbox mock representations. No financial documents or SMS contents are ever stored or shared outside of this session.
              </span>
            </div>
          </motion.div>
        )}

        {/* FAST MODE - MANUAL FORM */}
        {mode === 'FAST_FORM' && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col justify-start max-w-lg mx-auto w-full py-4 overflow-y-auto max-h-[60vh] space-y-4 pr-1"
          >
            <div className="mb-2">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-white font-display">Adjust Spend Footprint</h3>
                <span className="text-[10px] text-gray-500">Fast Mode</span>
              </div>
              <p className="text-gray-400 text-xs">
                Drag the sliders to represent your monthly spending.
              </p>
              
              {/* Persona quick buttons */}
              <div className="flex items-center gap-2 mt-3">
                <span className="text-[9px] text-gray-500 font-bold uppercase mr-1">Try Personas:</span>
                <button onClick={() => loadPersona('RIYA')} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 hover:border-pink-500/30 text-[10px] text-gray-300 font-medium">
                  Riya (Cashback)
                </button>
                <button onClick={() => loadPersona('RAHUL')} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 hover:border-pink-500/30 text-[10px] text-gray-300 font-medium">
                  Rahul (Travel)
                </button>
                <button onClick={() => loadPersona('AMAN')} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 hover:border-pink-500/30 text-[10px] text-gray-300 font-medium">
                  Aman (Beginner)
                </button>
              </div>
            </div>

            {/* Sliders Container */}
            <div className="space-y-3 bg-white/[0.01] border border-white/5 rounded-2xl p-4">
              
              {/* Utility spend */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-300 font-semibold font-body">Utility Bills & Recharges</span>
                  <span className="text-pink-400 font-bold">₹{utilitySpend.toLocaleString('en-IN')}/mo</span>
                </div>
                <input 
                  type="range" min="0" max="30000" step="500" value={utilitySpend}
                  onChange={(e) => setUtilitySpend(Number(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-pink-600"
                />
              </div>

              {/* Food delivery */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-300 font-semibold font-body">Zomato / Swiggy / Dining</span>
                  <span className="text-pink-400 font-bold">₹{foodSpend.toLocaleString('en-IN')}/mo</span>
                </div>
                <input 
                  type="range" min="0" max="25000" step="500" value={foodSpend}
                  onChange={(e) => setFoodSpend(Number(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-pink-600"
                />
              </div>

              {/* Shopping */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-300 font-semibold font-body">Online & Offline Shopping</span>
                  <span className="text-pink-400 font-bold">₹{shoppingSpend.toLocaleString('en-IN')}/mo</span>
                </div>
                <input 
                  type="range" min="0" max="50000" step="1000" value={shoppingSpend}
                  onChange={(e) => setShoppingSpend(Number(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-pink-600"
                />
              </div>

              {/* Travel */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-300 font-semibold font-body">Flights & Hotels Bookings</span>
                  <span className="text-pink-400 font-bold">₹{travelSpend.toLocaleString('en-IN')}/mo</span>
                </div>
                <input 
                  type="range" min="0" max="80000" step="1000" value={travelSpend}
                  onChange={(e) => setTravelSpend(Number(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-pink-600"
                />
              </div>

              {/* Fuel */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-300 font-semibold font-body">Fuel & Petrol Station</span>
                  <span className="text-pink-400 font-bold">₹{fuelSpend.toLocaleString('en-IN')}/mo</span>
                </div>
                <input 
                  type="range" min="0" max="15000" step="500" value={fuelSpend}
                  onChange={(e) => setFuelSpend(Number(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-pink-600"
                />
              </div>

              {/* Others */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-300 font-semibold font-body">Other Miscellaneous Spends</span>
                  <span className="text-pink-400 font-bold">₹{othersSpend.toLocaleString('en-IN')}/mo</span>
                </div>
                <input 
                  type="range" min="0" max="30000" step="500" value={othersSpend}
                  onChange={(e) => setOthersSpend(Number(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-pink-600"
                />
              </div>
            </div>

            {/* Q5 - Comfort paying annual fee */}
            <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white uppercase tracking-wider font-display">
                <Sliders className="w-4 h-4 text-pink-400" />
                COMFORTABLE WITH ANNUAL FEES?
              </div>
              <p className="text-[11px] text-gray-500">
                Choose the threshold of card fees you are willing to pay for credit rewards.
              </p>
              <div className="grid grid-cols-2 gap-2 text-center">
                {(['NONE', 'LOW', 'MEDIUM', 'HIGH'] as SpendingProfile['feeComfort'][]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFeeComfort(f)}
                    className={`py-3 text-[10px] font-bold rounded-xl border transition-all cursor-pointer ${
                      feeComfort === f 
                        ? 'border-pink-500 bg-pink-950/20 text-white' 
                        : 'border-white/5 bg-white/[0.01] text-gray-400 hover:text-white hover:border-white/20'
                    }`}
                  >
                    {f === 'NONE' && 'Lifetime Free Only (₹0)'}
                    {f === 'LOW' && 'Low Fee (Under ₹1,000)'}
                    {f === 'MEDIUM' && 'Medium Fee (Under ₹5,000)'}
                    {f === 'HIGH' && 'Premium Perks (Any Fee)'}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* SMART MODE - AUTOMATED SIMULATORS */}
        {mode === 'SMART_FORM' && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col justify-start max-w-lg mx-auto w-full py-4 overflow-y-auto max-h-[60vh] space-y-4 pr-1"
          >
            <div className="mb-1">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-white font-display">Automated Spend Scanner</h3>
                <span className="text-[10px] text-pink-400 font-semibold uppercase">Smart Mode</span>
              </div>
              <p className="text-gray-400 text-xs">
                Link or upload mock inputs to simulate real financial footprint extraction.
              </p>
            </div>

            {/* Smart Simulator Cards */}
            <div className="space-y-3">
              
              {/* Option 1: Consented SMS Scanning Mock */}
              <div className={`glass-panel rounded-2xl p-4 border transition-all duration-300 ${smsScanned ? 'border-emerald-500/20 bg-emerald-950/[0.03]' : 'border-white/5 bg-white/[0.01]'}`}>
                <div className="flex justify-between items-start">
                  <div className="flex-1 pr-4">
                    <div className="flex items-center gap-1.5">
                      <MessageSquareCode className="w-4 h-4 text-pink-400" />
                      <h4 className="text-xs font-bold text-white">Consented Transaction SMS Scan</h4>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1">
                      Simulates local NLP scanner analyzing Swiggy, Paytm, DMRC receipts.
                    </p>
                    
                    {smsScanned && smsResults && (
                      <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="mt-2.5 bg-black/40 border border-white/5 rounded-xl p-2.5 space-y-1 text-[10px] text-gray-400 font-body">
                        <div className="flex justify-between text-emerald-400 font-semibold mb-0.5">
                          <span>SMS Derived Data:</span>
                          <span>Auto-Filled</span>
                        </div>
                        <div className="flex justify-between"><span>Utilities (GPay/Paytm):</span><span className="text-white font-semibold">₹12,000/mo</span></div>
                        <div className="flex justify-between"><span>Zomato/Swiggy:</span><span className="text-white font-semibold">₹8,000/mo</span></div>
                        <div className="flex justify-between"><span>Online Shopping:</span><span className="text-white font-semibold">₹10,000/mo</span></div>
                      </motion.div>
                    )}
                  </div>
                  
                  <button
                    disabled={smsScanning}
                    onClick={handleSmsScan}
                    className={`px-3 py-2 text-[10px] font-bold rounded-xl border flex items-center gap-1 ${
                      smsScanned 
                        ? 'border-emerald-500 bg-emerald-950/20 text-emerald-400' 
                        : smsScanning 
                          ? 'border-white/10 bg-white/5 text-gray-500 cursor-not-allowed'
                          : 'border-pink-500/30 hover:border-pink-500 hover:bg-pink-950/10 text-pink-400 hover:text-white transition-colors cursor-pointer'
                    }`}
                  >
                    {smsScanning ? (
                      <span className="flex items-center gap-1">
                        <Radio className="w-3.5 h-3.5 animate-pulse text-pink-500" />
                        Scanning...
                      </span>
                    ) : smsScanned ? (
                      <span className="flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        Scanned
                      </span>
                    ) : (
                      'Simulate Scan'
                    )}
                  </button>
                </div>
              </div>

              {/* Option 2: Statement PDF Upload Mock */}
              <div className={`glass-panel rounded-2xl p-4 border transition-all duration-300 ${fileUploaded ? 'border-emerald-500/20 bg-emerald-950/[0.03]' : 'border-white/5 bg-white/[0.01]'}`}>
                <div className="flex justify-between items-start">
                  <div className="flex-1 pr-4">
                    <div className="flex items-center gap-1.5">
                      <Upload className="w-4 h-4 text-blue-400" />
                      <h4 className="text-xs font-bold text-white">Mock Statement PDF Upload</h4>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1">
                      Simulates parsing of recurring card spend sheets (flights, lodging).
                    </p>

                    {fileUploading && (
                      <div className="mt-3 w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-blue-500 h-full transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                      </div>
                    )}

                    {fileUploaded && fileResults && (
                      <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="mt-2.5 bg-black/40 border border-white/5 rounded-xl p-2.5 space-y-1 text-[10px] text-gray-400 font-body">
                        <div className="flex justify-between text-blue-400 font-semibold mb-0.5">
                          <span>Statement Derived Data:</span>
                          <span>Parsed</span>
                        </div>
                        <div className="flex justify-between"><span>Travel & Hotels:</span><span className="text-white font-semibold">₹40,000/mo</span></div>
                        <div className="flex justify-between"><span>Premium Dining:</span><span className="text-white font-semibold">₹12,000/mo</span></div>
                        <div className="flex justify-between"><span>Shopping Spends:</span><span className="text-white font-semibold">₹20,000/mo</span></div>
                      </motion.div>
                    )}
                  </div>

                  <div className="relative">
                    <input 
                      type="file" accept=".pdf,.csv" disabled={fileUploading || fileUploaded}
                      onChange={handleFileUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed"
                    />
                    <button
                      disabled={fileUploading || fileUploaded}
                      className={`px-3 py-2 text-[10px] font-bold rounded-xl border pointer-events-none ${
                        fileUploaded 
                          ? 'border-emerald-500 bg-emerald-950/20 text-emerald-400' 
                          : fileUploading 
                            ? 'border-blue-500 text-blue-400 bg-blue-950/10'
                            : 'border-blue-500/30 hover:border-blue-500 hover:bg-blue-950/10 text-blue-400 transition-colors'
                      }`}
                    >
                      {fileUploading ? (
                        `Uploading ${uploadProgress}%`
                      ) : fileUploaded ? (
                        <span className="flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" />
                          Parsed
                        </span>
                      ) : (
                        'Drop PDF Statement'
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Option 3: Freecharge APP signal Sync */}
              <div className={`glass-panel rounded-2xl p-4 border transition-all duration-300 ${fcLinked ? 'border-emerald-500/20 bg-emerald-950/[0.03]' : 'border-white/5 bg-white/[0.01]'}`}>
                <div className="flex justify-between items-start">
                  <div className="flex-1 pr-4">
                    <div className="flex items-center gap-1.5">
                      <Zap className="w-4 h-4 text-pink-500 fill-pink-500/10" />
                      <h4 className="text-xs font-bold text-white">Freecharge Ecosystem Sync</h4>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1">
                      Simulates mapping user utilities payments behavior on the Freecharge App.
                    </p>
                    
                    {fcLinked && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 text-[9px] text-pink-400 font-semibold flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 text-pink-400" />
                        Freecharge transaction history matched. Aligned with Freecharge Plus.
                      </motion.div>
                    )}
                  </div>
                  
                  <button
                    disabled={fcLinking || fcLinked}
                    onClick={handleFcSync}
                    className={`px-3 py-2 text-[10px] font-bold rounded-xl border flex items-center gap-1 ${
                      fcLinked 
                        ? 'border-emerald-500 bg-emerald-950/20 text-emerald-400' 
                        : fcLinking 
                          ? 'border-white/10 bg-white/5 text-gray-500 cursor-not-allowed'
                          : 'border-pink-500/30 hover:border-pink-500 hover:bg-pink-950/10 text-pink-400 hover:text-white transition-colors cursor-pointer'
                    }`}
                  >
                    {fcLinking ? (
                      'Syncing...'
                    ) : fcLinked ? (
                      <span className="flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        Linked
                      </span>
                    ) : (
                      'Simulate Sync'
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Smart Mode manual override slider check just to make sure they can see slider values */}
            <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-4 mt-2">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400 uppercase">
                <Sliders className="w-3.5 h-3.5 text-pink-400" />
                Derived Monthly Spends (Sum: ₹{(utilitySpend+foodSpend+shoppingSpend+travelSpend+fuelSpend+othersSpend).toLocaleString('en-IN')}/mo)
              </div>
              <p className="text-[9px] text-gray-500 mt-1">
                Data extracted from mocks is synced to active variables. You can adjust them in Fast Mode or override here.
              </p>
              
              {/* Grid representation */}
              <div className="grid grid-cols-3 gap-2 mt-2.5 text-center text-[10px] font-body">
                <div className="bg-white/5 rounded-lg p-1.5">
                  <div className="text-gray-500 text-[9px]">Utilities</div>
                  <div className="text-white font-bold">₹{utilitySpend}</div>
                </div>
                <div className="bg-white/5 rounded-lg p-1.5">
                  <div className="text-gray-500 text-[9px]">Food/Dining</div>
                  <div className="text-white font-bold">₹{foodSpend}</div>
                </div>
                <div className="bg-white/5 rounded-lg p-1.5">
                  <div className="text-gray-500 text-[9px]">Shopping</div>
                  <div className="text-white font-bold">₹{shoppingSpend}</div>
                </div>
                <div className="bg-white/5 rounded-lg p-1.5">
                  <div className="text-gray-500 text-[9px]">Travel</div>
                  <div className="text-white font-bold">₹{travelSpend}</div>
                </div>
                <div className="bg-white/5 rounded-lg p-1.5">
                  <div className="text-gray-500 text-[9px]">Fuel</div>
                  <div className="text-white font-bold">₹{fuelSpend}</div>
                </div>
                <div className="bg-white/5 rounded-lg p-1.5">
                  <div className="text-gray-500 text-[9px]">Others</div>
                  <div className="text-white font-bold">₹{othersSpend}</div>
                </div>
              </div>
            </div>

            {/* Q5 - Comfort paying annual fee */}
            <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white uppercase tracking-wider font-display">
                <Sliders className="w-4 h-4 text-pink-400" />
                ANNUAL FEE COMFORT LEVEL
              </div>
              <div className="grid grid-cols-4 gap-1.5 text-center">
                {(['NONE', 'LOW', 'MEDIUM', 'HIGH'] as SpendingProfile['feeComfort'][]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFeeComfort(f)}
                    className={`py-2 text-[9px] font-bold rounded-lg border transition-all cursor-pointer ${
                      feeComfort === f 
                        ? 'border-pink-500 bg-pink-950/20 text-white' 
                        : 'border-white/5 bg-white/[0.01] text-gray-500 hover:text-white hover:border-white/20'
                    }`}
                  >
                    {f === 'NONE' && '₹0'}
                    {f === 'LOW' && '< ₹1k'}
                    {f === 'MEDIUM' && '< ₹5k'}
                    {f === 'HIGH' && 'Any Fee'}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action Footer */}
      <div className="w-full max-w-lg mx-auto mt-4">
        {mode === 'SELECT' ? (
          <div className="text-[10px] text-gray-600 text-center font-medium">
            Select a discovery mode above to customize your credit parameters.
          </div>
        ) : (
          <button
            onClick={handleFinish}
            className="w-full py-4 rounded-2xl bg-white text-black font-extrabold tracking-wide hover:bg-gray-200 transition-colors shadow-lg transform active:scale-98 flex items-center justify-center gap-2"
          >
            {mode === 'SMART_FORM' ? 'Run AI Analysis' : 'Generate Recommendations'}
            <ChevronRight className="w-4 h-4 text-black" />
          </button>
        )}
      </div>
    </div>
  );
}
