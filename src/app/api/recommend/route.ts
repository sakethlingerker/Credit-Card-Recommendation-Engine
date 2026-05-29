// src/app/api/recommend/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { generateRecommendations, SpendingProfile } from '../../../engine/recommendation';

// Mock database storage if Supabase environment is absent
// We log incoming payloads locally to stdout for seamless developer visibility
export async function POST(req: NextRequest) {
  try {
    const profile: SpendingProfile = await req.json();

    // 1. Basic validation
    if (!profile || !profile.incomeRange || !profile.spends) {
      return NextResponse.json(
        { error: 'Missing spending profile parameters.' },
        { status: 400 }
      );
    }

    // 2. Generate deterministic recommendations on server
    const recommendations = generateRecommendations(profile);

    // 3. Supabase Integration Mock/Active Layer
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    let supabaseSaved = false;

    if (supabaseUrl && supabaseKey) {
      try {
        // Dynamic import to prevent client bundling exceptions
        const { createClient } = await import('@supabase/supabase-js');
        const supabase = createClient(supabaseUrl, supabaseKey);

        // A. Insert User Mock Demographic Record
        const { data: userData, error: userError } = await supabase
          .from('users')
          .insert([
            {
              full_name: 'Saketh Lingerker',
              email: 'saketh.l@freecharge.com',
              phone: '9876543210',
              current_step: 'RECOMMENDED'
            }
          ])
          .select();

        if (userError) throw userError;
        const userId = userData?.[0]?.id;

        if (userId) {
          // B. Insert Spending Profile
          const { error: profileError } = await supabase
            .from('spending_profiles')
            .insert([
              {
                user_id: userId,
                income_range: profile.incomeRange,
                annual_fee_tolerance: profile.feeComfort,
                has_existing_card: profile.hasExistingCard,
                utility_bills: profile.spends.utility_bills,
                food_delivery: profile.spends.food_delivery,
                shopping: profile.spends.shopping,
                travel: profile.spends.travel,
                fuel: profile.spends.fuel,
                others: profile.spends.others,
                collection_mode: profile.collectionMode
              }
            ]);

          if (profileError) throw profileError;

          // C. Insert Primary Recommendation Match
          const primary = recommendations[0];
          const { error: recError } = await supabase
            .from('recommendations')
            .insert([
              {
                user_id: userId,
                recommended_card: primary.card.name,
                match_score: primary.matchScore,
                confidence_level: primary.confidenceLevel,
                projected_annual_savings: primary.projectedSavings,
                why_fits: primary.whyFits,
                why_not_others: primary.whyNotOthers,
                application_status: 'RECOMMENDED'
              }
            ]);

          if (recError) throw recError;
          supabaseSaved = true;
          console.log(`[Supabase SUCCESS] Saved profile & recommendation for simulated user UUID: ${userId}`);
        }
      } catch (err: any) {
        console.error(`[Supabase Connection Skipped/Failed]: ${err.message || err}`);
      }
    } else {
      console.log("[Dev Log] Supabase coordinates not found. Executing recommendations locally in server sandbox.");
    }

    // 4. Return results payload
    return NextResponse.json({
      success: true,
      recommendations,
      supabaseSaved,
      timestamp: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('[API recommend error]:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server matching error.' },
      { status: 500 }
    );
  }
}
