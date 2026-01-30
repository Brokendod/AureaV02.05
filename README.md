# Aurea — PWA Astrology App

## 🚀 Quick Deploy (5 minutes)

### Step 1: Download this folder

### Step 2: Create a GitHub repository
1. Go to [github.com/new](https://github.com/new)
2. Name it `aurea-app`
3. Make it Public
4. Click "Create repository"

### Step 3: Upload the code
1. On your new repo page, click "uploading an existing file"
2. Drag and drop ALL files from this folder
3. Click "Commit changes"

### Step 4: Deploy on Vercel
1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Import" next to your `aurea-app` repo
3. Click "Deploy"
4. Wait 2-3 minutes ☕
5. Your app is LIVE! 🎉

---

## 🔧 Setup Supabase (Optional for MVP)

For the MVP demo, the app uses localStorage. To enable real user accounts:

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings → API
4. Copy your `URL` and `anon key`
5. In Vercel, go to Settings → Environment Variables
6. Add:
   - `NEXT_PUBLIC_SUPABASE_URL` = your URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your anon key

### Create database tables

In Supabase SQL Editor, run:

```sql
-- Users table
create table users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamp default now(),
  is_premium boolean default false,
  premium_until timestamp,
  streak_count integer default 0,
  streak_last date
);

-- Birth data table
create table birth_data (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  birth_date date not null,
  birth_time time not null,
  birth_place text not null,
  latitude decimal,
  longitude decimal,
  timezone text,
  created_at timestamp default now(),
  unique(user_id)
);

-- Journal entries table
create table journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  entry_date date not null,
  mood integer check (mood >= 1 and mood <= 5),
  note text,
  tags text[],
  transits jsonb,
  created_at timestamp default now()
);

-- Enable Row Level Security
alter table users enable row level security;
alter table birth_data enable row level security;
alter table journal_entries enable row level security;
```

---

## 📱 Install as App (PWA)

### iPhone/iPad:
1. Open your Vercel URL in Safari
2. Tap Share button (square with arrow)
3. Tap "Add to Home Screen"
4. Tap "Add"

### Android:
1. Open your Vercel URL in Chrome
2. Tap menu (3 dots)
3. Tap "Add to Home screen"
4. Tap "Add"

---

## 💳 Setup Stripe (for payments)

1. Create account at [stripe.com](https://stripe.com)
2. Get your API keys from Developers → API Keys
3. Add to Vercel Environment Variables:
   - `STRIPE_SECRET_KEY`
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`

---

## 🗂 Project Structure

```
aurea-app/
├── app/
│   ├── page.tsx          # Landing page
│   ├── login/page.tsx    # Login/Signup
│   ├── onboarding/page.tsx # Birth data input
│   ├── home/page.tsx     # Main dashboard
│   ├── journal/page.tsx  # Cosmic Journal
│   ├── chart/page.tsx    # Birth chart
│   └── settings/page.tsx # Settings & Premium
├── lib/
│   ├── supabase.ts       # Database functions
│   └── astro.ts          # Astrology calculations
├── public/
│   └── manifest.json     # PWA config
└── tailwind.config.js    # Aurea colors
```

---

## 🎨 Customization

### Colors (tailwind.config.js):
- Gold: `#D4AF37`
- Navy: `#1A1A2E`
- Cream: `#FAF9F7`

### Logo:
Replace files in `/public/icons/`

---

## 📈 Next Steps

After launch:

1. **Get first users** — Share on TikTok, Instagram
2. **Collect feedback** — What features do they want?
3. **Add Stripe** — Enable real payments
4. **Add Supabase** — Enable real user accounts
5. **Iterate** — Improve based on usage data

---

## 🆘 Need Help?

The app works out of the box. Just deploy and share!

For advanced features (AI insights, push notifications), you'll need to add the API keys.

---

Made with ✨ for Aurea
