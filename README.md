# 🍽️ Dinner Booker PWA

A mobile-first Progressive Web App for auto-planning and booking dinner reservations.
Save it to your iPhone home screen for a native app experience.

## Quick Deploy (Vercel — 2 minutes)

### Option A: Vercel CLI
```bash
# Install dependencies
npm install

# Test locally
npm run dev
# → http://localhost:5173

# Deploy
npx vercel --prod
```

### Option B: GitHub → Vercel (auto-deploy)
1. Push this folder to a GitHub repo
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repo — Vercel auto-detects Vite
4. Click Deploy
5. Your app is live at `https://your-project.vercel.app`

### Option C: Netlify
```bash
npm install
npm run build
# Upload the `dist/` folder to netlify.com/drop
```

## Add to iPhone Home Screen

1. Open your deployed URL in Safari
2. Tap the Share button (box with arrow)
3. Scroll down → "Add to Home Screen"
4. Name it "Dinner" → tap Add
5. The app icon appears on your home screen

It runs fullscreen with no browser chrome, works offline once cached,
and all data persists in localStorage on your device.

## How It Works

| Step | What happens |
|------|-------------|
| 1 | Open the app → tap **Plan** tab |
| 2 | Mark which nights you and Molly are free (next 2 weeks) |
| 3 | Tap **Plan Dinners** → engine picks restaurants with variety logic |
| 4 | **Shuffle** any pick you don't love |
| 5 | **Confirm & Book** → triggers Browserflow (or saves for manual booking) |

### Without Browserflow
The app works standalone — it saves your dinner plan to history and you book
manually on Resy/OpenTable. The variety engine still tracks everything.

### With Browserflow Cloud
Add your API key and workflow IDs in the **Config** tab. On confirm, the app
fires Browserflow workflows that automate the actual reservation in a real browser.

## Restaurant Selection Engine

The selection algorithm balances favorites, variety, and cuisine preferences:

- **Favorites** get 2× weight (toggle ★ in the Spots tab)
- **Cuisine cooldown**: 10 days before repeating a cuisine type
- **Restaurant cooldown**: 14 days before repeating a specific restaurant
- **Frequency caps**: e.g., BBQ max 1×/month (adjust in Tastes tab)
- **Tier bonus**: Tier 1 restaurants score higher than Tier 2/3
- **Double dates**: 1×/month, weekends preferred, party of 4

## Data & Backup

All data lives in localStorage on your device. Use the **Config** tab to:
- **Export Backup** — downloads a JSON file with all restaurants, preferences, and history
- **Import Backup** — restore from a previously exported file
- **Reset All** — return to factory defaults

## Browserflow Setup

If you want automated booking:

1. Sign up at [browserflow.app](https://browserflow.app)
2. Create two workflows (or import templates):
   - **Resy booking**: navigates Resy, selects time slot, confirms reservation
   - **OpenTable booking**: same for OpenTable
3. Each workflow receives these input variables:
   - `restaurant_name`, `restaurant_id`, `date`, `preferred_times`, `party_size`, `prefer_bar_seating`
4. Each workflow should output:
   - `booking_success` (true/false), `confirmation_id`, `booked_time`, `error_message`
5. Use Browserflow's recorder to capture the exact DOM selectors by doing one manual booking
6. Copy your API key and workflow IDs into the Config tab

## Tech Stack

- **React 18** + **Vite 5** — fast dev/build
- **vite-plugin-pwa** — auto-generates service worker, manifest, offline caching
- **localStorage** — all data persisted on-device
- **Browserflow Cloud API** — optional, for automated booking
- Zero backend dependencies — runs entirely client-side
