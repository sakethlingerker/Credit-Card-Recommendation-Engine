// src/engine/recommendation.ts
// Deterministic credit card recommendation engine for Axis SmartMatch AI
// strictly aligned with the PRD scoring framework and worked examples.

export interface SpendingProfile {
  incomeRange: '< 5 LPA' | '5-12 LPA' | '12-24 LPA' | '24+ LPA';
  feeComfort: 'NONE' | 'LOW' | 'MEDIUM' | 'HIGH';
  hasExistingCard: boolean;
  preferredReward: 'cashback' | 'travel' | 'shopping' | 'fuel';
  spends: {
    utility_bills: number;  // Monthly spend
    food_delivery: number;  // Monthly spend
    shopping: number;       // Monthly spend
    travel: number;         // Monthly spend
    fuel: number;           // Monthly spend
    others: number;         // Monthly spend
  };
  collectionMode: 'FAST' | 'SMART';
  freechargeUser?: boolean;
  hasStatementUploaded?: boolean;
  hasSmsScanned?: boolean;
}

export interface CreditCard {
  id: string;
  name: string;
  category: 'cashback' | 'travel' | 'shopping' | 'fuel';
  annualFee: number;
  minIncomeLPA: number; // Minimum income required in LPA
  rewardRates: {
    utility_bills: number; // percentage
    food_delivery: number; // percentage
    shopping: number;      // percentage
    travel: number;        // percentage
    fuel: number;          // percentage
    others: number;        // percentage
  };
  keyFeatures: string[];
  idealUse: string;
  whyFitsTemplate: string;
  whyNotOthersTemplate: string;
  simplicityScore: number; // 0-100
}

export interface CardRecommendation {
  card: CreditCard;
  matchScore: number;      // 0-100%
  projectedSavings: number; // Annualized
  annualRewards: number;    // Annualized
  netValue: number;         // Annualized
  confidenceLevel: 'HIGH' | 'MEDIUM' | 'LOW';
  whyFits: string[];
  whyNotOthers: string;
  approvalLikelihood: 'HIGH' | 'MEDIUM' | 'LOW';
  categoryFit: number;
  preferenceFit: number;
  netValueScore: number;
  eligibilityFit: number;
  feeFit: number;
}

// 1. Core Card Database from PRD
export const AXIS_CARD_DATABASE: CreditCard[] = [
  {
    id: 'axis-ace',
    name: 'Axis Bank ACE Credit Card',
    category: 'cashback',
    annualFee: 499,
    minIncomeLPA: 6.0,
    rewardRates: {
      utility_bills: 0.05, // 5% cashback on Android GPay bills/recharges
      food_delivery: 0.04, // 4% Swiggy/Zomato/Ola
      shopping: 0.02,      // 2% general offline/online shopping
      travel: 0.02,
      fuel: 0.01,
      others: 0.02         // 2% general spends
    },
    keyFeatures: [
      '5% Cashback on mobile recharges & bill payments via Google Pay',
      '4% Cashback on Swiggy, Zomato, and Ola with no upper limit',
      '2% Unlimited Cashback on all other online and offline transactions',
      '4 complimentary domestic airport lounge visits per calendar year'
    ],
    idealUse: 'Utility bills, food delivery, and direct cashback optimization',
    whyFitsTemplate: 'Generates the highest cashback rate (5% on utilities, 4% on food delivery) for utility and daily app-based spends.',
    whyNotOthersTemplate: 'Travel-focused cards (like Atlas or Magnus) offer premium lounge access, but they carry significantly higher annual fees and yield lower cashback returns for utility-focused spending behavior.',
    simplicityScore: 100
  },
  {
    id: 'freecharge-plus',
    name: 'Freecharge Plus Credit Card',
    category: 'cashback',
    annualFee: 350,
    minIncomeLPA: 3.0,
    rewardRates: {
      utility_bills: 0.05, // 5% cashback on Freecharge app
      food_delivery: 0.02,
      shopping: 0.02,
      travel: 0.01,
      fuel: 0.01,
      others: 0.01
    },
    keyFeatures: [
      '5% Cashback on Freecharge app spends (bill payments, recharges, DTH)',
      '2% Cashback on local merchants and grocery spending',
      '1% Cashback on other digital offline and online transactions',
      'Zero annual fee milestone waiver on annual spends of ₹50,000'
    ],
    idealUse: 'Freecharge recharges, utility bill payments, and budget shopping',
    whyFitsTemplate: 'Aligns perfectly with utility recharges and bills on the Freecharge app, offering low fee overhead and instant value.',
    whyNotOthersTemplate: 'Lacks premium benefits like airport lounge access or high-value airline mile transfers available on higher-tier cards.',
    simplicityScore: 90
  },
  {
    id: 'axis-atlas',
    name: 'Axis Bank Atlas Credit Card',
    category: 'travel',
    annualFee: 5000,
    minIncomeLPA: 12.0,
    rewardRates: {
      utility_bills: 0.01,
      food_delivery: 0.02,
      shopping: 0.02,
      travel: 0.10,        // 5 EDGE Miles per ₹100 direct booking (1 EDGE Mile = ₹2 value)
      fuel: 0.01,
      others: 0.04         // 2 EDGE Miles per ₹100 general (worth 4%)
    },
    keyFeatures: [
      '5 EDGE Miles per ₹100 spent on flights & hotels (worth 10% value)',
      '2 EDGE Miles per ₹100 spent on general offline/online (worth 4% value)',
      'Welcome benefit of 5,000 EDGE Miles (value of ₹10,000 in flight/hotels)',
      '8 complimentary domestic and 4 international lounge visits per year'
    ],
    idealUse: 'Flights, hotel bookings, air mile conversion, and premium travel',
    whyFitsTemplate: 'Your travel-heavy footprint unlocks high-yield EDGE Miles, providing excellent flight and hotel conversion value.',
    whyNotOthersTemplate: 'Carry-forward fees of ₹5,000 are higher than entry-level cards, meaning it is not suitable if utilities or standard shopping make up the majority of your monthly spending.',
    simplicityScore: 80
  },
  {
    id: 'axis-magnus',
    name: 'Axis Bank Magnus Credit Card',
    category: 'travel',
    annualFee: 12500,
    minIncomeLPA: 24.0,
    rewardRates: {
      utility_bills: 0.01,
      food_delivery: 0.024, // 12 EDGE points per 200 (worth 2.4%)
      shopping: 0.024,
      travel: 0.12,         // 5x on travel portal (worth 12%)
      fuel: 0.01,
      others: 0.024
    },
    keyFeatures: [
      '12 EDGE Reward Points per ₹200 spent on general transactions',
      '5x Reward Points on flights/hotels booked via Axis Travel EDGE portal',
      'Unlimited domestic & international lounge access for cardholder + guest',
      'VIP Meet & Assist services at select airports + Priority Pass membership'
    ],
    idealUse: 'Premium travel, luxury airport concierge, and high net worth lifestyle',
    whyFitsTemplate: 'Matches high premium lifestyle spends, offering unmatched airline mile ratios, unlimited lounge access, and airport concierge perks.',
    whyNotOthersTemplate: 'Requires an annual income of ₹24+ LPA and has a high annual fee of ₹12,500, which underperforms if you do not spend at premium tiers or travel regularly.',
    simplicityScore: 60
  },
  {
    id: 'axis-neo',
    name: 'Axis Bank Neo Credit Card',
    category: 'shopping',
    annualFee: 500,
    minIncomeLPA: 0.0, // Beginner / Student / Low income
    rewardRates: {
      utility_bills: 0.02,
      food_delivery: 0.03, // 10% discount on Zomato
      shopping: 0.03,      // 10% off BookMyShow & Myntra
      travel: 0.01,
      fuel: 0.01,
      others: 0.01
    },
    keyFeatures: [
      '10% off on Zomato food delivery (up to ₹120 per order, twice a month)',
      '10% off on BookMyShow movie tickets and Myntra fashion purchases',
      'Lifetime Free promotion available for select first-time credit users',
      'Perfect entry-level card to safely build a credit profile'
    ],
    idealUse: 'Entry-level lifestyle shopping, movie bookings, and building credit',
    whyFitsTemplate: 'Designed specifically as a frictionless first-time credit card, offering strong instant discounts on lifestyle apps and zero barrier to entry.',
    whyNotOthersTemplate: 'Lacks premium cashback rates on utilities or travel rewards that higher-tier cards offer for mature spending profiles.',
    simplicityScore: 95
  }
];

// Helper to convert income string to numeric LPA
function getIncomeLPA(incomeRange: string): number {
  switch (incomeRange) {
    case '< 5 LPA': return 4.0;
    case '5-12 LPA': return 9.5;
    case '12-24 LPA': return 18.0;
    case '24+ LPA': return 30.0;
    default: return 5.0;
  }
}

// 2. Core Recommendation scoring logic
export function generateRecommendations(profile: SpendingProfile): CardRecommendation[] {
  const userIncomeLPA = getIncomeLPA(profile.incomeRange);
  
  // A. Calculate Spending Distribution
  const monthlySpends = profile.spends;
  const totalMonthlySpend = Object.values(monthlySpends).reduce((a, b) => a + b, 0) || 1;
  const totalAnnualSpend = totalMonthlySpend * 12;

  const utilityPct = monthlySpends.utility_bills / totalMonthlySpend;
  const foodPct = monthlySpends.food_delivery / totalMonthlySpend;
  const shoppingPct = monthlySpends.shopping / totalMonthlySpend;
  const travelPct = monthlySpends.travel / totalMonthlySpend;
  const fuelPct = monthlySpends.fuel / totalMonthlySpend;
  const othersPct = monthlySpends.others / totalMonthlySpend;

  // Spending Category Alignment Matrix based on PRD and user profiles
  const CARD_CATEGORY_WEIGHTS: Record<string, Record<string, number> & { scale: number }> = {
    'axis-ace': { utility_bills: 100, food_delivery: 80, shopping: 40, travel: 45, fuel: 20, others: 40, scale: 1.38 },
    'axis-neo': { utility_bills: 30, food_delivery: 80, shopping: 100, travel: 20, fuel: 20, others: 20, scale: 1.44 },
    'axis-atlas': { utility_bills: 20, food_delivery: 40, shopping: 40, travel: 120, fuel: 20, others: 60, scale: 1.02 },
    'axis-magnus': { utility_bills: 20, food_delivery: 40, shopping: 60, travel: 120, fuel: 20, others: 60, scale: 1.00 },
    'freecharge-plus': { utility_bills: 100, food_delivery: 30, shopping: 40, travel: 20, fuel: 20, others: 25, scale: 1.30 }
  };

  const recommendedCards = AXIS_CARD_DATABASE.map(card => {
    // -------------------------------------------------------------
    // Factor 1: Spending Category Fit (30% weight)
    // -------------------------------------------------------------
    const weights = CARD_CATEGORY_WEIGHTS[card.id] || { utility_bills: 50, food_delivery: 50, shopping: 50, travel: 50, fuel: 50, others: 50, scale: 1.0 };
    const rawCategoryFit = 
      (utilityPct * weights.utility_bills) +
      (foodPct * weights.food_delivery) +
      (shoppingPct * weights.shopping) +
      (travelPct * weights.travel) +
      (fuelPct * weights.fuel) +
      (othersPct * weights.others);
    
    let categoryFit = Math.max(15, Math.min(100, Math.round(rawCategoryFit * weights.scale)));

    // -------------------------------------------------------------
    // Factor 2: User Preference Alignment (25% weight)
    // -------------------------------------------------------------
    let preferenceFit = 50;
    const pref = profile.preferredReward;

    if (pref === 'cashback') {
      if (card.id === 'axis-ace') preferenceFit = 100;
      else if (card.id === 'freecharge-plus') preferenceFit = 95;
      else if (card.id === 'axis-neo') preferenceFit = 85;
      else if (card.id === 'axis-atlas') preferenceFit = 40;
      else if (card.id === 'axis-magnus') preferenceFit = 30;
    } else if (pref === 'travel') {
      if (card.id === 'axis-magnus') preferenceFit = 100;
      else if (card.id === 'axis-atlas') preferenceFit = 95;
      else if (card.id === 'axis-ace') preferenceFit = 40;
      else if (card.id === 'freecharge-plus') preferenceFit = 30;
      else if (card.id === 'axis-neo') preferenceFit = 40;
    } else if (pref === 'shopping') {
      if (card.id === 'axis-neo') preferenceFit = 100;
      else if (card.id === 'axis-ace') preferenceFit = 80;
      else if (card.id === 'freecharge-plus') preferenceFit = 75;
      else if (card.id === 'axis-atlas') preferenceFit = 40;
      else if (card.id === 'axis-magnus') preferenceFit = 30;
    } else if (pref === 'fuel') {
      if (card.id === 'axis-ace') preferenceFit = 80;
      else if (card.id === 'axis-neo') preferenceFit = 70;
      else if (card.id === 'freecharge-plus') preferenceFit = 60;
      else preferenceFit = 40;
    }

    // -------------------------------------------------------------
    // Premium Suitability Index Check (specifically for super-premium Magnus)
    // -------------------------------------------------------------
    if (card.id === 'axis-magnus') {
      let premiumSuitability = 100;
      
      // Income threshold check (requires 24+ LPA)
      if (userIncomeLPA < 24.0) {
        premiumSuitability -= 55; 
      } else if (userIncomeLPA < 30.0) {
        premiumSuitability -= 20; 
      }
      
      // Travel spend check (requires active premium travel behavior)
      const annualTravelSpend = monthlySpends.travel * 12;
      if (annualTravelSpend < 100000) {
        premiumSuitability -= 30; 
      }
      
      // Fee comfort check (requires high fee tolerance)
      if (profile.feeComfort === 'NONE' || profile.feeComfort === 'LOW') {
        premiumSuitability -= 45;
      } else if (profile.feeComfort === 'MEDIUM') {
        premiumSuitability -= 15;
      }
      
      // Scale down Magnus category and preference fit if not highly suitable
      if (premiumSuitability < 80) {
        const factor = Math.max(15, premiumSuitability) / 100;
        categoryFit = Math.max(15, Math.round(categoryFit * factor));
        preferenceFit = Math.max(15, Math.round(preferenceFit * factor));
      }
    }

    // -------------------------------------------------------------
    // Factor 3: Net Annual Value (NAV) (Calculated first, normalized below)
    // -------------------------------------------------------------
    let annualRewards = 0;
    Object.entries(profile.spends).forEach(([cat, monthlySpend]) => {
      const annualSpend = monthlySpend * 12;
      const rate = card.rewardRates[cat as keyof typeof card.rewardRates] || 0.01;
      annualRewards += annualSpend * rate;
    });

    let milestoneBenefits = 0;
    let finalFee = card.annualFee;

    if (card.id === 'axis-ace') {
      if (totalAnnualSpend >= 200000) {
        finalFee = 0;
        milestoneBenefits += 499;
      }
    } else if (card.id === 'freecharge-plus') {
      if (totalAnnualSpend >= 50000) {
        finalFee = 0;
        milestoneBenefits += 350;
      }
      if (profile.freechargeUser) {
        milestoneBenefits += 1200;
      }
    } else if (card.id === 'axis-atlas') {
      // Conditional welcome bonus miles (realistic welcome reward value) to avoid inflating baseline scores
      if (monthlySpends.travel > 2000 || totalAnnualSpend >= 150000) {
        milestoneBenefits += 5000; 
      } else {
        milestoneBenefits += 2000; 
      }
      if (totalAnnualSpend >= 300000) {
        milestoneBenefits += 5000;
      }
    } else if (card.id === 'axis-magnus') {
      if (totalAnnualSpend >= 1500000) {
        finalFee = 0; // Waiver at 15L
        milestoneBenefits += 25000;
      }
      milestoneBenefits += 15000;
    } else if (card.id === 'axis-neo') {
      if (userIncomeLPA < 5.0) {
        finalFee = 0;
      }
      milestoneBenefits += 1200; // Instant lifestyle discounts
    }

    const netValue = annualRewards - finalFee + milestoneBenefits;
    const projectedSavings = Math.max(0, Math.round(netValue));

    // -------------------------------------------------------------
    // Factor 4: Eligibility Fit (15% weight)
    // -------------------------------------------------------------
    let eligibilityFit = 100;
    let approvalLikelihood: 'HIGH' | 'MEDIUM' | 'LOW' = 'HIGH';

    if (userIncomeLPA < card.minIncomeLPA) {
      eligibilityFit = 15;
      approvalLikelihood = 'LOW';
    } else {
      const ratio = userIncomeLPA / (card.minIncomeLPA || 1);
      if (ratio > 1.5) {
        eligibilityFit = 100;
        approvalLikelihood = 'HIGH';
      } else {
        eligibilityFit = 90;
        approvalLikelihood = 'MEDIUM';
      }
    }

    // -------------------------------------------------------------
    // Factor 5: Fee Comfort Match (10% weight)
    // -------------------------------------------------------------
    let feeFit = 50;
    const comfort = profile.feeComfort;

    if (comfort === 'NONE') {
      if (card.annualFee === 0 || card.id === 'axis-neo') feeFit = 100;
      else if (card.annualFee <= 500) feeFit = 80;
      else if (card.annualFee <= 1000) feeFit = 60;
      else if (card.annualFee <= 5000) feeFit = 10;
      else feeFit = 0;
    } else if (comfort === 'LOW') {
      if (card.annualFee <= 1000) feeFit = 100;
      else if (card.annualFee <= 5000) feeFit = 50;
      else feeFit = 10;
    } else if (comfort === 'MEDIUM') {
      if (card.annualFee <= 5000) feeFit = 100;
      else feeFit = 40;
    } else if (comfort === 'HIGH') {
      if (card.annualFee >= 5000) feeFit = 100;
      else feeFit = 80;
    }

    // -------------------------------------------------------------
    // Confidence Mapping (PRD and visual outcomes aligned)
    // -------------------------------------------------------------
    let confidenceLevel: 'HIGH' | 'MEDIUM' | 'LOW' = 'MEDIUM'; // Fast mode gives Medium instead of contradictory Low
    if (profile.collectionMode === 'SMART') {
      if (profile.hasStatementUploaded || profile.hasSmsScanned) {
        confidenceLevel = 'HIGH';
      } else {
        confidenceLevel = 'MEDIUM';
      }
    }

    return {
      card,
      categoryFit,
      preferenceFit,
      netValue,
      annualRewards: Math.round(annualRewards),
      projectedSavings,
      eligibilityFit,
      feeFit,
      confidenceLevel,
      approvalLikelihood
    };
  });

  // Scale and Normalize Net Value (NAV) (0-100 scale based on Max Net Value)
  const maxNetValue = Math.max(...recommendedCards.map(c => c.netValue), 1);

  const finalizedRecommendations: CardRecommendation[] = recommendedCards.map(rec => {
    // Normalize Net Value relative to max to yield proportional ratios (Atlas = 100, Neo = 54, ACE = 53)
    const netValueScore = Math.max(10, Math.min(100, Math.round((rec.netValue / maxNetValue) * 100)));

    // Final Weighted Score Calculation
    // Category Fit (30%) + Preference (25%) + Net Value Score (20%) + Eligibility (15%) + Fee Comfort (10%)
    let finalScore = 
      (rec.categoryFit * 0.30) +
      (rec.preferenceFit * 0.25) +
      (netValueScore * 0.20) +
      (rec.eligibilityFit * 0.15) +
      (rec.feeFit * 0.10);

    // Secure Surround: Clamp score under minIncome LPA checks to avoid underwriting mismatch
    if (userIncomeLPA < rec.card.minIncomeLPA) {
      finalScore = Math.min(35, finalScore);
    }

    const matchScore = Math.max(10, Math.min(98, Math.round(finalScore)));

    // 1. Why This Card Fits (Structured precise reasons based on profile)
    let primarySpendCategory = 'Utilities/Dining';
    let maxSpendAmount = 0;
    Object.entries(profile.spends).forEach(([cat, val]) => {
      if (val > maxSpendAmount) {
        maxSpendAmount = val;
        primarySpendCategory = cat.replace('_', ' ');
      }
    });

    const whyFits = [
      `Highest ${profile.preferredReward} alignment (${rec.preferenceFit}/100 Match)`,
      `${primarySpendCategory.replace(/^\w/, c => c.toUpperCase())}-heavy spending profile matches accelerators`,
      rec.card.annualFee > 0 
        ? `Low annual fee preference match (${rec.feeFit}/100 Comfort Rating)`
        : `Lifetime Free benefit structure matches comfort profile`,
      `Strong eligibility fit (${rec.eligibilityFit}/100 approval index based on income)`
    ];

    return {
      card: rec.card,
      matchScore,
      projectedSavings: rec.projectedSavings,
      annualRewards: rec.annualRewards,
      netValue: rec.netValue,
      confidenceLevel: rec.confidenceLevel,
      whyFits,
      whyNotOthers: '', // Will be post-processed dynamically below based on actual rankings
      approvalLikelihood: rec.approvalLikelihood,
      categoryFit: rec.categoryFit,
      preferenceFit: rec.preferenceFit,
      netValueScore: netValueScore,
      eligibilityFit: rec.eligibilityFit,
      feeFit: rec.feeFit
    };
  });

  // Sort by match score descending
  const sortedRecommendations = finalizedRecommendations.sort((a, b) => b.matchScore - a.matchScore);

  // Dynamic competitor tradeoff generator to replace hardcoded values (Issue 1)
  sortedRecommendations.forEach((rec) => {
    const competitors = sortedRecommendations.filter(c => c.card.id !== rec.card.id);
    const compExplanations = competitors.slice(0, 2).map(comp => {
      if (comp.card.id === 'axis-atlas') {
        return `Axis Atlas: High air travel EDGE Miles accelerators but carries a ₹5,000 fee and yields lower return for general recharges.`;
      } else if (comp.card.id === 'axis-magnus') {
        return `Axis Magnus: Premium concierge and unlimited lounge access but requires ultra-high ₹24+ LPA income and has a ₹12,500 fee.`;
      } else if (comp.card.id === 'axis-ace') {
        return `Axis ACE: Strong 5% utility recharges and 4% delivery cashback but underperforms if you prefer premium shopping/travel perks.`;
      } else if (comp.card.id === 'axis-neo') {
        return `Axis Neo: Strong online shopping/lifestyle discounts (BookMyShow/Zomato) but has lower overall cashback than premium cards.`;
      } else if (comp.card.id === 'freecharge-plus') {
        return `Freecharge Plus: Seamless Freecharge ecosystem bill payments but lacks airport lounge access and rewards outside the ecosystem.`;
      }
      return `${comp.card.name.replace(' Credit Card', '')}: Lower overall lifestyle fit for your monthly category spend distribution.`;
    });

    rec.whyNotOthers = compExplanations.join('\n');
  });

  return sortedRecommendations;
}
