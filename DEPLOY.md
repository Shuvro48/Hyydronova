# HYDRONOVA — Complete Deployment Guide
# Everything is FREE. Step by step. No experience needed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
WHAT YOU NEED (all free, takes 30 min total)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Computer with internet
2. supabase.com account (free)
3. vercel.com account (free)
4. github.com account (free)
5. console.anthropic.com (optional, $5 free AI credits)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 1 — INSTALL NODE.JS (5 min)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Go to: https://nodejs.org
2. Click the big green button "20.x.x LTS"
3. Download and run the installer (click Next → Next → Install)
4. RESTART your computer
5. Open terminal (Windows: press Win+R, type cmd, press Enter)
6. Type: node --version
   You should see: v20.x.x  ← means it worked!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 2 — INSTALL DEPENDENCIES (2 min)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Open terminal, navigate to this folder:

  Windows: cd C:\Users\YourName\Downloads\hydronova
  Mac:     cd ~/Downloads/hydronova

Then run:
  npm install

Wait 1-2 minutes. You'll see lots of text — that's normal.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 3 — CREATE SUPABASE (8 min)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Go to: https://supabase.com
2. Click "Start your project" → Sign up (use GitHub or email)
3. Click "New project"
   - Name: hydronova
   - Password: click "Generate" (save this somewhere)
   - Region: Southeast Asia (Singapore)
4. Wait ~2 minutes for setup

5. SETUP DATABASE:
   - Click "SQL Editor" in left menu
   - Click "New query"
   - Open file: database/schema.sql (in this folder)
   - Select all text (Ctrl+A) → Copy (Ctrl+C)
   - Paste into SQL Editor (Ctrl+V)
   - Click green "Run" button
   - Should say: "Success. No rows returned"

6. GET YOUR KEYS:
   - Click "Settings" (gear icon, bottom left)
   - Click "API"
   - Copy "Project URL" → save it
   - Copy "anon public" key → save it

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 4 — CREATE .env.local FILE (3 min)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
In the hydronova folder, create a file called: .env.local
(include the dot at the start)

On Windows: Open Notepad → Save As → type ".env.local" → Save
On Mac: Open TextEdit → Format → Make Plain Text → Save As ".env.local"

Paste this inside and fill in YOUR values:

NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...your-anon-key...
NEXT_PUBLIC_APP_URL=http://localhost:3000
ANTHROPIC_API_KEY=sk-ant-...your-key...

NOTE: ANTHROPIC_API_KEY is optional. FloodGPT works without it.
Get free $5 credits at: https://console.anthropic.com

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 5 — TEST LOCALLY (2 min)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
In terminal (inside hydronova folder):
  npm run dev

Open browser: http://localhost:3000
You should see Hydronova! ✓

To stop: press Ctrl+C in terminal

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 6 — PUSH TO GITHUB (5 min)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Go to: https://github.com → Sign up
2. Click "+" (top right) → "New repository"
   - Name: hydronova
   - Visibility: Private (recommended)
   - Click "Create repository"

3. Download Git from: https://git-scm.com
   Install it (click Next through all steps)

4. In terminal (inside hydronova folder):
   git init
   git add .
   git commit -m "Hydronova initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/hydronova.git
   git push -u origin main

   (Replace YOUR_USERNAME with your GitHub username)
   When asked for password, use a GitHub Personal Access Token:
   → github.com → Settings → Developer settings → Personal access tokens → New token → check "repo" → Generate → use as password

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 7 — DEPLOY TO VERCEL (5 min)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Go to: https://vercel.com → Sign up with GitHub
2. Click "Add New..." → "Project"
3. Find your "hydronova" repo → click "Import"
4. Framework: Next.js (auto-detected ✓)
5. Click "Environment Variables" → Add these one by one:
   Name: NEXT_PUBLIC_SUPABASE_URL     Value: your supabase URL
   Name: NEXT_PUBLIC_SUPABASE_ANON_KEY Value: your anon key
   Name: NEXT_PUBLIC_APP_URL          Value: https://hydronova.vercel.app
   Name: ANTHROPIC_API_KEY            Value: your key (or skip)
6. Click "Deploy" → wait 2 minutes
7. YOUR APP IS LIVE! 🎉
   URL: https://hydronova.vercel.app

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 8 — CONFIGURE SUPABASE FOR PRODUCTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
In Supabase dashboard:
→ Authentication → URL Configuration
→ Site URL: https://hydronova.vercel.app
→ Redirect URLs: https://hydronova.vercel.app/**
→ Save

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 9 — INSTALL AS MOBILE APP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
iPhone:  Open Safari → go to URL → tap Share → "Add to Home Screen" → Add
Android: Open Chrome → go to URL → tap ⋮ menu → "Add to Home Screen" → Install
Desktop: Open Chrome → go to URL → click ➕ icon in address bar → Install

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TROUBLESHOOTING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
"npm install" fails:
→ Make sure Node.js is installed (node --version should work)
→ Try: npm install --legacy-peer-deps

Build fails on Vercel:
→ Check Environment Variables are all added
→ Make sure NEXT_PUBLIC_SUPABASE_URL has no trailing slash

Map doesn't load:
→ It uses OpenStreetMap (free, no key needed)
→ Check your internet connection

FloodGPT not smart enough:
→ Add ANTHROPIC_API_KEY to Vercel environment variables
→ Get free credits at console.anthropic.com

Login not working:
→ Check Supabase URL Configuration (Step 8 above)
→ In Supabase: Authentication → make sure Email is enabled

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
COST SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Vercel hosting:          FREE (100GB/month)
Supabase database+auth:  FREE (500MB, unlimited auth)
OpenStreetMap maps:      FREE forever
Open-Meteo weather:      FREE forever
Anthropic FloodGPT:      FREE $5 credits (~10,000 conversations)
GitHub:                  FREE

TOTAL COST TO LAUNCH: $0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
© 2025 Hydronova · Founded by Abuhena Shuvro
বন্যা প্রতিরোধে বাংলাদেশের নিজস্ব বুদ্ধিমত্তা
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
