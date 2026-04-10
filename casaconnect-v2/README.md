# 🏠 CasaConnect v2.0 — Full Stack

**Plateforme immobilière complète pour le Cameroun**
React + Supabase (database) + MTN MoMo + Orange Money + Google Play Store

---

## 🗂️ What's included

```
casaconnect-v2/
├── src/
│   ├── App.jsx                    # Router + nav bar
│   ├── main.jsx                   # React entry with AuthProvider
│   ├── index.css                  # Global styles
│   ├── context/
│   │   └── AuthContext.jsx        # Auth state (login/logout/profile)
│   ├── lib/
│   │   ├── supabase.js            # Database + all API helpers
│   │   └── payments.js            # MTN MoMo + Orange Money + CinetPay
│   ├── components/
│   │   └── PaymentModal.jsx       # Full payment UI (3 methods)
│   └── pages/
│       ├── WebPlatform.jsx        # Full web app
│       └── MobileApp.jsx          # Mobile app (phone frame preview)
├── supabase/
│   └── migrations/001_schema.sql  # Complete DB schema — run once
├── android/
│   └── app/src/main/
│       └── AndroidManifest.xml   # Android app config + permissions
├── public/
│   ├── favicon.svg
│   └── manifest.json             # PWA manifest
├── capacitor.config.json          # Capacitor (web → Android bridge)
├── vercel.json                    # Vercel deployment config
├── netlify.toml                   # Netlify deployment config
├── .env.example                   # All environment variables (template)
├── PLAY_STORE.md                  # Google Play Store listing guide
└── package.json                   # All dependencies
```

---

## ⚡ Quick Start (5 steps)

### Step 1 — Install
```bash
npm install
```

### Step 2 — Set up Supabase (free)
1. Go to https://supabase.com → Create new project
2. Go to SQL Editor → paste the contents of `supabase/migrations/001_schema.sql` → Run
3. Go to Storage → Create two buckets: `listing-photos` and `avatars` (both public)
4. Go to Settings → API → copy your URL and anon key

### Step 3 — Configure environment
```bash
cp .env.example .env
# Edit .env with your Supabase URL + keys
```

### Step 4 — Run locally
```bash
npm run dev
# Opens at http://localhost:5173
```

### Step 5 — Deploy to Vercel
```bash
npm run build
# Then drag the dist/ folder to vercel.com/new
# Or connect your GitHub repo for auto-deploy
```

---

## 💳 Payment Setup

### MTN Mobile Money
1. Sign up at https://momodeveloper.mtn.com (free sandbox)
2. Create a Collections product
3. Add your subscription key + API user to `.env`
4. Test with sandbox phone numbers (provided in MTN dashboard)
5. For production: apply for live credentials (takes ~2 weeks)

### Orange Money
1. Sign up at https://developer.orange.com
2. Subscribe to "Orange Money Cameroun" API
3. Add client credentials to `.env`

### CinetPay (Card payments)
1. Sign up at https://cinetpay.com
2. Get your API key and site ID
3. Add to `.env`

> **Note:** All payments work in demo mode without backend keys — great for testing the UI

---

## 📱 Google Play Store (Android App)

### Prerequisites
- Install Android Studio: https://developer.android.com/studio
- Install Java 17+

### Build steps
```bash
# 1. Build web app
npm run build

# 2. Initialize Capacitor (first time only)
npm run cap:init

# 3. Add Android platform (first time only)
npm run cap:add:android

# 4. Sync web build to Android
npm run cap:sync

# 5. Open in Android Studio
npm run cap:open:android

# In Android Studio:
# Build → Generate Signed Bundle/APK → Android App Bundle
# → Create keystore → Build release → Upload to Play Console
```

### Play Store checklist
See `PLAY_STORE.md` for the complete listing, screenshots guide, and submission checklist.

---

## 🗄️ Database Tables

| Table | Purpose |
|-------|---------|
| `profiles` | User accounts (tenants, landlords, agents) |
| `listings` | Property listings with all details |
| `saved_listings` | User favourites |
| `conversations` | Messaging threads |
| `messages` | Individual messages (real-time) |
| `reviews` | Agent ratings & reviews |
| `payments` | Payment records (MoMo, Orange, Card) |
| `notifications` | Push notification records |

---

## 🔐 Auth Flow

- Users sign up with email + password via Supabase Auth
- A `profiles` row is auto-created via database trigger
- Role is set to `tenant` by default — upgradable to `landlord` or `agent`
- Agents on Pro/Agency plan get the verified badge after manual review

---

## 💰 Monetization

| Plan | Price | Listings | Features |
|------|-------|----------|----------|
| Basic | Free | 1 | Standard visibility |
| Pro | 5,000 FCFA/mo | 5 | Featured badge + top placement |
| Agency | 15,000 FCFA/mo | Unlimited | Full dashboard + analytics |

---

*Built with React 18 + Vite + Supabase + Capacitor · Cameroun 🇨🇲*
