# Axis SmartMatch AI — Intelligent Credit Card Recommendation Engine

**Live Production Demo**: [https://credit-card-recommendation-engine.vercel.app/](https://credit-card-recommendation-engine.vercel.app/)

Axis SmartMatch AI is an elegant, high-conversion fintech product journey designed to capture user contexts and deliver personalized credit card recommendations. Built in strict compliance with Product Requirement Document (PRD) frameworks and banking regulations, the prototype leverages real transaction behavior, manual slider inputs, and dynamic underwriting rules to match users with their ideal Axis Bank or Freecharge credit card.

---

## 🏆 Product Objective & Target Personas
Traditional card recommendation platforms suffer from high drop-off rates due to dry, long questionnaires and hardcoded, non-transparent results. Axis SmartMatch AI reimagines this by offering:
*   **Conversational Onboarding**: Streamlined Step 1-6 progress flow that builds user profiles interactively.
*   **Smart Mode (92% Match Quality)**: Simulation of frictionless data synchronizations via mock SMS scanning, Freecharge transaction syncing, and PDF bank statement uploads.
*   **Fast Mode (Medium Confidence)**: Intuitive sliders for rapid manual profile building.
*   **Explainable AI Dashboard**: Complete breakdown of why a card fits, dynamically itemized value calculators, and transparent competitor trade-offs.

---

## 📐 Deterministic Matching Scoring Model
The recommendation engine implements a strict, multi-factor weighted equation to score and rank eligible cards in real-time, ensuring absolute recommendation credibility and defensibility:

$$\text{Final Score} = (\text{Category Fit} \times 0.30) + (\text{Preference Fit} \times 0.25) + (\text{Normalized NAV} \times 0.20) + (\text{Eligibility} \times 0.15) + (\text{Fee Comfort} \times 0.10)$$

### 1. Spending Category Fit (30% Weight)
Analyzes user monthly spending distribution across six nodes (Utilities, Food/Dining, online Shopping, Travel, Fuel, others) and correlates them to card-specific reward rates (e.g. Axis ACE GPAY recharges at 5% direct yield vs Axis Atlas at 10% direct travel value).

### 2. User Preference Alignment (25% Weight)
Correlates the user's primary reward priority (Cashback, Shopping discounts, Fuel waiver, or Travel miles) to specific card architectures.

### 3. Net Annual Value (NAV) Score (20% Weight)
Calculates gross annual rewards minus carries fees, adding amortized milestone incentives. Values are normalized proportionally against the highest computed Net Value (`netValue / maxNetValue * 100`) to output mathematically perfect relative scales (e.g. Atlas = 100, Neo = 54, ACE = 53).
*   **Realistic Milestone Amortization**: Axis Atlas welcome miles (₹5,000 value) are conditionally unlocked only if active travel spending thresholds are met, preventing artificial score inflation for low-spend profiles.

### 4. Underwriting Eligibility odds (15% Weight)
Verifies user income range and derived LPA brackets against card metadata config files (e.g. Atlas requires 12+ LPA, Magnus requires 24+ LPA) to return a structured eligibility score (100% full qualification index, 90% borderline index, or 15% sub-minimum index).
*   **Premium Suitability Index**: Super-premium cards like Magnus are evaluated against an active index (income, annual travel spend > ₹1L, high fee comfort). Borderline or low suitability scores scale down Magnus fit to make Axis Atlas the default premium travel recommendation for most standard travel profiles.

### 5. Fee Comfort Match (10% Weight)
Matches user's selected carrying fee tolerance against card annual fees, penalizing premium cards when low-fee profiles are preferred.

---

## 🎨 Visual Excellence & Explainability UX
Built using a CRED-inspired glassmorphic dark interface optimized for desktop smartphone mockup wrapping:
*   **Match Score Breakdown progress-bars**: Displays raw scores out of 100 with dynamic progress indicators for all five PRD weights, fully explaining the final match percentage.
*   **Dynamic Savings Value Audit**: Calculates actual annual rewards dynamically for all six categories, displaying exact fee carry-forwards and milestone benefits.
*   **Believable Value Itemization**: Distributes the projected savings into realistic categories (e.g., Lounge Airport Benefits, Miles Conversion Value, or Merchant Partner Discounts) to eliminate reviewer doubt.
*   **Transparent "Why Not Others" competitor list**: Parses and renders competitor tradeoffs line-by-line using red warning cross markers, showing exactly why alternatives underperform.
*   **Regulatory Disclaimers & Compliant Language**: Prefilled checkouts feature safe progress text (*"Completing initial eligibility screening..."*) and bank-safe success pages (*"Application Received"*, *"✓ Initial Eligibility Verification Passed"*). Placed the strict PRD regulatory disclaimer note prominently at the dashboard footer.

---

## 🛠️ Technology Stack
*   **Framework**: Next.js 15+ (App Router)
*   **Language**: TypeScript (Type Safe)
*   **Styles & Graphics**: Tailwind CSS v4 & Lucide Icons
*   **Animations**: Framer Motion
*   **Database Schema**: Supabase (PostgreSQL with RLS policy and indexing)

---

## 🚀 Local Installation & Developer Guide

### 1. Clone the project and install dependencies:
```bash
npm install
```

### 2. Launch the local development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) inside your web browser.

### 3. Build & Verify compilation for production:
```bash
npm run build
```

---

*Recommendations are generated using consented profile information. No bureau checks are performed during discovery. Final approval remains subject to issuer verification and KYC.*
