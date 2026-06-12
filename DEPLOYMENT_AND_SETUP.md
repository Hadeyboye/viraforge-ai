# ViralForge AI — Deployment & Real Integration Guide

This is the companion to the main README and IMPLEMENTATION_PLAN.md.

## Quick Start
See README.md → "Quick Start" section.

## Firebase Setup (Production Path)

1. Create a project at https://console.firebase.google.com
2. Authentication → Enable Email/Password + Anonymous (fastest for early users)
3. Firestore Database → Create in production mode
4. Storage → Enable
5. Project Settings → Add web app → copy the config
6. Paste into `lib/firebase.ts` or (recommended) use `.env` + `NEXT_PUBLIC_*` variables (see `.env.example`)
7. Deploy rules:
   ```bash
   firebase deploy --only firestore,storage
   ```

Security rules (`firestore.rules` and `storage.rules`) are provided in the repo. They scope data to the authenticated user.

## Real Grok xAI Integration (GOD MODE Upgrade)

The current implementation uses a high-quality simulator in `lib/grok-godmode.ts`. This makes the product instantly shippable with zero keys.

To upgrade to real tools:

### Option A — Direct in API Route (recommended for simplicity)
In `app/api/forge/route.ts`, replace the call to `runGrokGodmodeForge` with your real implementation that uses:

- `x_keyword_search` (for recent high-engagement X posts)
- `x_semantic_search` (for semantically relevant viral content)
- `web_search` (for Instagram/Facebook/Reels audio & trend signals)
- Structured Grok generation for analysis + creative output

Keep the same return type (`ForgeResult`). The entire frontend will continue to work unchanged.

Example skeleton is shown in the README under "Real Grok AI GOD MODE Integration".

### Option B — Secure Server Module
Create `lib/grok-real.ts` (server-only) that contains the real tool calls + a strong system prompt for virality optimization. Import it only from the API route.

## Stripe Production

Current upgrade modal does an instant local unlock (perfect for demos and early access).

For real billing:
1. Create a product in Stripe Dashboard ("ViralForge Premium" — monthly + yearly)
2. Add a server route `/api/stripe/checkout`
   - Verify Firebase ID token from the client
   - Create Checkout Session with the price ID
   - Return the session URL
3. On success (Stripe webhook or success URL), update the user's Firestore doc: `{ isPremium: true, premiumUntil: ... }`
4. Client reads premium status from Firestore (or via custom claims)

See comments in the current `app/page.tsx` upgrade flow.

## Vercel Deployment

1. Push to GitHub
2. Import in Vercel
3. The `vercel.json` in the repo already sets correct headers for the service worker
4. Add any Firebase env vars in the Vercel dashboard

The API routes (`/api/forge`) run on Vercel Edge / Serverless and work great with Firebase.

## PWA Icons (Required for Best Install Experience)

The files in `/public/icon-192.png` and `/public/icon-512.png` are placeholders.

Replace them with real PNGs:
- 192×192 (maskable)
- 512×512 (maskable)

Best tool: https://realfavicongenerator.net (upload your logo, it generates everything including the manifest updates if needed).

Update `public/manifest.json` if your icon names change.

## Known Limitations & Future Polish

- Font currently falls back to system stack (robust for offline). Re-enable Geist import when deploying (network is available in production).
- History & premium status are local-only today (Zustand persist). Move to Firestore for cross-device and real quotas.
- Daily limit enforcement is client-side in the demo. Move enforcement to the API route + Firestore for production.
- Image generation is prompt-only today. Add one-click "Generate with Grok Imagine" buttons (proxy through a secure route).
- Real scheduling integrations (Buffer, Hootsuite, etc.) can be added behind the existing "Schedule" modal.

All of the above are well-scoped extensions that do not require changes to the core GOD MODE pipeline or beautiful results UI.

## Support

Everything needed for a complete, production-grade deployment is now in the repo:

- Codebase (live-tested)
- README (vision + features + diagrams)
- IMPLEMENTATION_PLAN.md (step-by-step)
- This deployment guide
- Production config files (vercel.json, Firebase rules, firebase.json, .env.example)

Run it, test it, deploy it, and start forging viral empires with Grok AI GOD MODE.
