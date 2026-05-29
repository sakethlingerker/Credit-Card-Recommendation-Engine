// src/app/page.tsx
'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LandingScreen from '../components/LandingScreen';
import ConsentScreen from '../components/ConsentScreen';
import OnboardingScreen from '../components/OnboardingScreen';
import SmartCollection from '../components/SmartCollection';
import AIProcessing from '../components/AIProcessing';
import DashboardScreen from '../components/DashboardScreen';
import ComparisonScreen from '../components/ComparisonScreen';
import ApplicationScreen from '../components/ApplicationScreen';
import { 
  generateRecommendations, 
  SpendingProfile, 
  CardRecommendation, 
  AXIS_CARD_DATABASE 
} from '../engine/recommendation';
import { CreditCard } from 'lucide-react';

type FlowScreen = 
  | 'LANDING' 
  | 'CONSENT' 
  | 'ONBOARDING' 
  | 'COLLECTION_MODE' 
  | 'AI_PROCESSING' 
  | 'DASHBOARD' 
  | 'COMPARISON' 
  | 'APPLICATION';

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<FlowScreen>('LANDING');
  
  // Active User Profile Profile
  const [profile, setProfile] = useState<SpendingProfile>({
    incomeRange: '5-12 LPA',
    feeComfort: 'LOW',
    hasExistingCard: false,
    preferredReward: 'cashback',
    spends: {
      utility_bills: 5000,
      food_delivery: 3000,
      shopping: 8000,
      travel: 2000,
      fuel: 1500,
      others: 4000
    },
    collectionMode: 'FAST',
    freechargeUser: false
  });

  // Generated recommendations
  const [recommendations, setRecommendations] = useState<CardRecommendation[]>([]);
  const [applyingCardId, setApplyingCardId] = useState<string | null>(null);

  // Transition Helpers & PM Analytics Logger
  const logAnalyticsEvent = (eventName: string, data?: any) => {
    console.log(
      `%c[Analytics Trigger: ${eventName}]`,
      'color: #ffffff; font-weight: bold; background-color: #AE1245; padding: 3px 8px; border-radius: 4px; border: 1px solid rgba(255, 255, 255, 0.2); box-shadow: 0 0 10px rgba(174, 18, 69, 0.4);',
      data || ''
    );
  };

  const handleStart = () => {
    logAnalyticsEvent('onboarding_started', { timestamp: new Date().toISOString() });
    setCurrentScreen('CONSENT');
  };
  
  const handleAcceptConsent = (consents: { smsParsing: boolean; statementUpload: boolean; freechargeHistory: boolean }) => {
    logAnalyticsEvent('consent_granted', consents);
    // Basic initialization based on permission toggles
    setProfile(prev => ({
      ...prev,
      collectionMode: (consents.smsParsing || consents.statementUpload) ? 'SMART' : 'FAST'
    }));
    setCurrentScreen('ONBOARDING');
  };

  const handleCompleteStage1 = (data: {
    preferredReward: SpendingProfile['preferredReward'];
    incomeRange: SpendingProfile['incomeRange'];
    hasExistingCard: SpendingProfile['hasExistingCard'];
  }) => {
    setProfile(prev => ({
      ...prev,
      preferredReward: data.preferredReward,
      incomeRange: data.incomeRange,
      hasExistingCard: data.hasExistingCard
    }));
    setCurrentScreen('COLLECTION_MODE');
  };

  const handleCompleteCollection = async (data: {
    collectionMode: 'FAST' | 'SMART';
    spends: SpendingProfile['spends'];
    feeComfort: SpendingProfile['feeComfort'];
    freechargeUser: boolean;
    hasStatementUploaded?: boolean;
    hasSmsScanned?: boolean;
  }) => {
    logAnalyticsEvent('mode_selected', { 
      collectionMode: data.collectionMode,
      hasStatementUploaded: data.hasStatementUploaded,
      hasSmsScanned: data.hasSmsScanned,
      freechargeUser: data.freechargeUser
    });

    // Compile full profile
    const finalProfile: SpendingProfile = {
      ...profile,
      collectionMode: data.collectionMode,
      spends: data.spends,
      feeComfort: data.feeComfort,
      freechargeUser: data.freechargeUser,
      hasStatementUploaded: data.hasStatementUploaded,
      hasSmsScanned: data.hasSmsScanned
    };

    setProfile(finalProfile);
    setCurrentScreen('AI_PROCESSING');

    // Run API call or fall back to local generation to secure demo
    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(finalProfile)
      });
      
      const payload = await response.json();
      if (payload && payload.success && payload.recommendations) {
        setRecommendations(payload.recommendations);
        logAnalyticsEvent('recommendation_generated', { 
          cardId: payload.recommendations[0].card.id,
          matchScore: payload.recommendations[0].matchScore,
          confidence: payload.recommendations[0].confidenceLevel
        });
      } else {
        // Direct local engine execution as fallback
        const localRecs = generateRecommendations(finalProfile);
        setRecommendations(localRecs);
        logAnalyticsEvent('recommendation_generated', { 
          cardId: localRecs[0].card.id,
          matchScore: localRecs[0].matchScore,
          confidence: localRecs[0].confidenceLevel
        });
      }
    } catch (err) {
      console.warn('[Network/API Error] Falling back to local recommendation generator:', err);
      const localRecs = generateRecommendations(finalProfile);
      setRecommendations(localRecs);
      logAnalyticsEvent('recommendation_generated', { 
        cardId: localRecs[0].card.id,
        matchScore: localRecs[0].matchScore,
        confidence: localRecs[0].confidenceLevel
      });
    }
  };

  const handleFinishAIProcessing = () => {
    setCurrentScreen('DASHBOARD');
  };

  const handleApply = (cardId: string) => {
    logAnalyticsEvent('application_started', { cardId });
    setApplyingCardId(cardId);
    setCurrentScreen('APPLICATION');
  };

  const handleCompare = () => {
    logAnalyticsEvent('comparison_viewed', { 
      topMatchedCards: recommendations.slice(0, 3).map(r => r.card.id)
    });
    setCurrentScreen('COMPARISON');
  };

  const handleCloseComparison = () => {
    setCurrentScreen('DASHBOARD');
  };

  const handleRestart = () => {
    setRecommendations([]);
    setApplyingCardId(null);
    setCurrentScreen('LANDING');
  };

  const getApplyingCard = () => {
    if (!applyingCardId) return AXIS_CARD_DATABASE[0];
    return AXIS_CARD_DATABASE.find(c => c.id === applyingCardId) || AXIS_CARD_DATABASE[0];
  };

  return (
    <div className="min-h-screen bg-[#060608] bg-mesh-gradient flex flex-col items-center justify-center py-0 sm:py-10 px-0 sm:px-4">
      
      {/* Device wrapper to simulate mobile CRED application on desktop */}
      <div className="w-full sm:w-[420px] min-h-screen sm:min-h-[880px] sm:max-h-[920px] rounded-none sm:rounded-[36px] bg-[#0A0A0E] sm:border-[8px] sm:border-zinc-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] relative flex flex-col justify-between overflow-hidden">
        
        {/* Simulated Speaker / Camera Notch on Desktop */}
        <div className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-zinc-800 rounded-b-xl z-50">
          <div className="absolute top-1 left-1/2 -translate-x-1/2 w-12 h-1 bg-zinc-900 rounded-full" />
          <div className="absolute top-1 right-6 w-2.5 h-2.5 bg-zinc-900 rounded-full" />
        </div>

        {/* Content Layer */}
        <div className="flex-1 flex flex-col justify-between p-3 sm:p-5 mt-0 sm:mt-4 overflow-y-auto">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="flex-1 flex flex-col"
            >
              
              {/* LANDING SCREEN */}
              {currentScreen === 'LANDING' && (
                <LandingScreen onStart={handleStart} />
              )}

              {/* PRIVACY CONSENT SCREEN */}
              {currentScreen === 'CONSENT' && (
                <ConsentScreen 
                  onAccept={handleAcceptConsent} 
                  onBack={() => setCurrentScreen('LANDING')} 
                />
              )}

              {/* CONVERSATIONAL AI ONBOARDING */}
              {currentScreen === 'ONBOARDING' && (
                <OnboardingScreen 
                  initialProfile={profile} 
                  onCompleteStage1={handleCompleteStage1} 
                  onBack={() => setCurrentScreen('CONSENT')}
                />
              )}

              {/* SMART / FAST DATA COLLECTION MODE SELECT */}
              {currentScreen === 'COLLECTION_MODE' && (
                <SmartCollection 
                  onComplete={handleCompleteCollection}
                  onBack={() => setCurrentScreen('ONBOARDING')}
                />
              )}

              {/* DYNAMIC PROCESSING LOADER */}
              {currentScreen === 'AI_PROCESSING' && (
                <AIProcessing 
                  profile={profile} 
                  onFinished={handleFinishAIProcessing} 
                />
              )}

              {/* MATCH DISCOVERY DASHBOARD */}
              {currentScreen === 'DASHBOARD' && (
                <DashboardScreen 
                  recommendations={recommendations}
                  profile={profile}
                  onApply={handleApply}
                  onCompare={handleCompare}
                  onRestart={handleRestart}
                />
              )}

              {/* COMPARISON SLIDE DRAWER */}
              {currentScreen === 'COMPARISON' && (
                <ComparisonScreen 
                  recommendations={recommendations}
                  onBack={handleCloseComparison}
                  onApply={handleApply}
                />
              )}

              {/* APPLICATIONS CHECKOUT */}
              {currentScreen === 'APPLICATION' && (
                <ApplicationScreen 
                  card={getApplyingCard()}
                  userData={{
                    fullName: 'John Doe',
                    email: 'example@example.com',
                    phone: '1234567890',
                    incomeRange: profile.incomeRange
                  }}
                  onBack={() => setCurrentScreen('DASHBOARD')}
                  onComplete={handleRestart}
                />
              )}

            </motion.div>
          </AnimatePresence>

        </div>

        {/* Bottom simulated Home Indicator bar on Desktop */}
        <div className="hidden sm:block absolute bottom-1.5 left-1/2 -translate-x-1/2 w-28 h-1 bg-zinc-700 rounded-full z-50" />

      </div>
    </div>
  );
}
