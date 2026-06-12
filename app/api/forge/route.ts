import { NextRequest, NextResponse } from 'next/server';
import { runGrokGodmodeForge, regenerateWithTwist } from '@/lib/grok-godmode';
import type { UserInputs } from '@/lib/types';

// Production-grade secure backend route for the GOD MODE pipeline.
// This is where you would add real auth checks, rate limiting, Redis caching,
// and the actual calls to xAI Grok tools (x_keyword_search, x_semantic_search, web_search, image gen proxy).

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const inputs = body.inputs as UserInputs;

    if (!inputs?.niche) {
      return NextResponse.json({ error: 'Niche is required for GOD MODE analysis' }, { status: 400 });
    }

    // In production: 
    // - Validate Firebase Auth token
    // - Check daily quota from Firestore (or Stripe subscription)
    // - Rate limit per user/IP
    // - Cache similar niche results intelligently for 4-18h
    // - Call real Grok: const trends = await callGrokXSearch(inputs.niche)

    const result = await runGrokGodmodeForge(inputs);

    // TODO for full prod: persist result to Firestore under userId
    return NextResponse.json({ success: true, result });
  } catch (error: any) {
    console.error('[GODMODE FORGE API]', error);
    return NextResponse.json(
      { error: 'Grok GOD MODE pipeline encountered an issue. Please retry.' }, 
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  // Regenerate with twist
  try {
    const { previousResult, twist } = await req.json();
    if (!previousResult) {
      return NextResponse.json({ error: 'Previous result required' }, { status: 400 });
    }
    const result = await regenerateWithTwist(previousResult, twist || 'more bold and contrarian');
    return NextResponse.json({ success: true, result });
  } catch (error) {
    return NextResponse.json({ error: 'Regeneration failed' }, { status: 500 });
  }
}
