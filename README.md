# TØBBY — Website starter

A responsive React + Vite starter for the TØBBY short-video social platform.

## Requirements
- Node.js 20 or newer
- A Supabase project (optional for local UI preview; needed for real authentication/data)

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open the local URL printed by Vite.

## Connect Supabase
1. Create a project at https://supabase.com.
2. In Project Settings → API, copy the Project URL and publishable/anon key.
3. Put them in `.env.local`:
   - `VITE_SUPABASE_URL=...`
   - `VITE_SUPABASE_ANON_KEY=...`
4. In the Supabase SQL Editor, review and run `supabase/schema.sql`.
5. Configure email authentication, profile creation, storage buckets and access policies before inviting users.

Never use a Supabase `service_role` key in frontend code. Only the publishable/anon key belongs in the browser, with Row Level Security enabled.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import that repository at https://vercel.com/new.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel Project Settings → Environment Variables.
5. Deploy. Add your custom domain later if desired.

## Current scope
The site is a working responsive UI prototype with navigation, theme toggle, feed cards, likes/follows and an auth form scaffold. The sample video cards are illustrative artwork, not actual playable user videos. Authentication calls Supabase only when credentials are configured.

Not yet implemented: secure signup/profile provisioning trigger, video upload and playback pipeline, real-time chat, push notifications, moderation/reporting tools, admin roles, subscription billing and payment webhooks. Do not advertise these as live until implemented and tested.

## Before public launch
- Configure and test Row Level Security.
- Add signup/profile trigger and email verification.
- Configure Storage buckets with upload limits and policies.
- Add reporting, blocking, moderation and age-appropriate safety controls.
- Implement server-side admin role checks.
- Implement subscription verification with a trusted payment provider webhook.
- Add privacy policy, terms, community guidelines and support contact.
- Test on mobile and desktop.
