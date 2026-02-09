# Deployment Guide

## Step 1: Deploy to Vercel (shareable URL)

The game works fully without Supabase — friends can play immediately. The leaderboard just won't persist scores until Step 2.

```bash
npx vercel --prod
```

It will prompt you to log in (free, no credit card needed). After deploy you get a URL like `food-app-xxx.vercel.app`.

## Step 2: Set up Supabase (for the leaderboard)

1. Go to https://supabase.com → sign up with GitHub (free tier: 500MB DB, unlimited API calls)
2. Create a new project (name: "food-game", pick closest region)
3. Go to **SQL Editor** → paste the contents of `supabase/schema.sql` → click **Run**
4. Go to **Settings → API** → copy the **Project URL** and **anon public** key
5. Add them as environment variables in Vercel:

```bash
npx vercel env add VITE_SUPABASE_URL
# paste the Project URL when prompted

npx vercel env add VITE_SUPABASE_ANON_KEY
# paste the anon key when prompted
```

6. Redeploy so the new env vars take effect:

```bash
npx vercel --prod
```

## Local Development

```bash
npm run dev
```

Runs at http://localhost:5173

To use Supabase locally, create a `.env` file (see `.env.example`):

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## Updating After Changes

After making code changes, just redeploy:

```bash
npx vercel --prod
```

Or connect the GitHub repo to Vercel for automatic deploys on every push.
