# Forever Moments — New Project

A Next.js + React + Three.js starter for a personalized gift studio.

## Run locally

1. Install Node.js 20+.
2. Copy `.env.example` to `.env.local`.
3. `npm install`
4. `npm run dev`
5. Open http://localhost:3000

## Connect real persistence

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL editor.
3. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local`.
4. Set `NEXT_PUBLIC_APP_URL` to the deployed site URL.
5. Keep the service-role key server-only. Never expose it in browser code.

Gift publishing uses the `/api/gifts` route and returns a unique `/g/[token]` recipient link. It deliberately reports an error when Supabase is not configured; it does not fake a successful save.

## Current implementation notes

- The eight accordion sections share one typed React state object.
- Draft recovery/autosave currently uses browser local storage. Publishing writes to Supabase.
- Three.js city scene is a real navigable 3D scene with buildings, lights, stars, and floating wish objects.
- Photo selection previews images locally in the draft. For production, wire uploads to a private Supabase Storage bucket and store object paths in the gift payload.
- The sample soundtrack selector is a UI setting only until you add appropriately licensed audio assets in `public/audio` and connect an HTML audio player. No copyrighted tracks are bundled.
- The floating assistant currently provides local sample suggestions. To enable generated AI content, connect a server-side model endpoint and protect its API key.
- Cropping, voice recording, cinematic photo viewer/slideshow, detailed per-wish 3D hit targets, and full recipient scene transitions are planned extension points, not represented as finished production features.

## Before public launch

Add authentication and owner-scoped draft APIs, storage upload policies, rate limiting, privacy/retention controls, input validation, moderation, and automated tests. Review Supabase RLS policies for your deployment model.
