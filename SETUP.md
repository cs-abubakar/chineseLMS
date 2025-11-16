# Setup Guide - Chinese LMS

Complete step-by-step guide to set up and run the Chinese Learning Management System.

## Prerequisites

Before you begin, ensure you have:

1. **Node.js** (v16 or higher)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify: `node --version`

2. **npm or Yarn**
   - Comes with Node.js
   - Verify: `npm --version` or `yarn --version`

3. **Expo CLI**
   ```bash
   npm install -g expo-cli
   ```

4. **Expo Go App** (for testing on phone)
   - iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)
   - Android: [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

5. **Supabase Account**
   - Sign up at [supabase.com](https://supabase.com)
   - Free tier is sufficient for MVP

## Step 1: Project Setup

1. **Clone or download the project**
   ```bash
   cd chineseLMS
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

   This will install all required packages including:
   - React Native
   - Expo
   - Supabase client
   - Navigation libraries
   - YouTube player

## Step 2: Supabase Configuration

### Create a New Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Fill in project details:
   - **Name**: ChineseLMS (or your choice)
   - **Database Password**: Create a strong password (save it!)
   - **Region**: Choose closest to your users
4. Click "Create new project"
5. Wait for project to be ready (~2 minutes)

### Get Your API Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy the following:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon public key** (long string starting with `eyJ...`)

### Set Up Environment Variables

1. Create a `.env` file in the project root:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your credentials:
   ```env
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your-anon-key-here
   APP_ENV=development
   ```

### Create Database Schema

1. In Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy the entire contents of `supabase/schema.sql`
4. Paste into the SQL editor
5. Click **Run** (bottom right)
6. Wait for success message

### Add Sample Data (Optional but Recommended)

1. In SQL Editor, create another **New Query**
2. Copy contents of `supabase/seed-data.sql`
3. Paste and click **Run**
4. This adds sample HSK 3 vocabulary, exams, and videos

## Step 3: Run the Application

### Start Development Server

```bash
npm start
```

or

```bash
expo start
```

This will:
- Start the Metro bundler
- Show a QR code in terminal
- Open Expo DevTools in your browser

### Run on Your Phone (Recommended for Testing)

1. Open **Expo Go** app on your phone
2. Scan the QR code from terminal
3. Wait for app to load (~30 seconds first time)

### Run on Simulator/Emulator

**iOS (Mac only):**
```bash
npm run ios
```

**Android:**
```bash
npm run android
```

### Run on Web Browser

```bash
npm run web
```

Note: Some mobile-specific features may not work on web.

## Step 4: Test the Application

### Create a Test Account

1. When app loads, you'll see the Auth screen
2. Click "Sign Up"
3. Fill in:
   - **Full Name**: Test User
   - **Email**: test@example.com
   - **Password**: Test123456
4. Click "Sign Up"

### Verify Email (Supabase)

1. Go to Supabase dashboard → **Authentication** → **Users**
2. Find your test user
3. Click the `...` menu → **Send magic link** (to verify)
4. Or manually set `email_confirmed_at` to current time

### Test Core Features

1. **Home Screen**: Check if stats load
2. **Flashcards**: Study some cards
3. **Exams**: Take a mock exam
4. **Videos**: Watch a video
5. **Profile**: View your statistics

## Step 5: Configure Video Content

### Set Up YouTube Videos

The app uses YouTube for video hosting:

1. Create a YouTube account (or use existing)
2. Upload your video lectures
3. Set videos to **Unlisted** (not private)
4. Copy the video ID from URL:
   - URL: `https://youtube.com/watch?v=dQw4w9WgXcQ`
   - ID: `dQw4w9WgXcQ`

### Update Video Data

1. Go to Supabase dashboard → **Table Editor** → **video_lectures**
2. Edit each row and update `youtube_video_id` with your video IDs

## Troubleshooting

### "Cannot connect to Supabase"

1. Check your `.env` file has correct credentials
2. Verify Supabase project is running (dashboard should be accessible)
3. Check internet connection
4. Try restarting dev server: `npm start`

### "Database error: relation does not exist"

1. Schema wasn't created properly
2. Go back to **Step 2** and run `schema.sql` again
3. Make sure you ran the entire script

### "No cards available" in Flashcards

1. Seed data wasn't loaded
2. Run `seed-data.sql` in Supabase SQL Editor
3. Or manually add vocabulary through Table Editor

### "Expo Go app shows error"

1. Make sure phone and computer are on same WiFi
2. Try scanning QR code again
3. Restart Expo Go app
4. Clear Expo cache: `expo start -c`

### "Videos don't play"

1. Check YouTube video IDs are correct
2. Make sure videos are set to **Unlisted**, not Private
3. Test video ID in browser: `youtube.com/watch?v=VIDEO_ID`

## Development Tips

### Hot Reload

- Save any file to automatically reload
- Shake phone to open developer menu
- Press `r` in terminal to reload

### View Logs

- Terminal shows console.log output
- Shake phone → "Debug Remote JS" for Chrome DevTools
- Or use Expo DevTools in browser

### Reset Database

If you need to start fresh:

1. Supabase dashboard → **SQL Editor**
2. Run:
   ```sql
   DROP SCHEMA public CASCADE;
   CREATE SCHEMA public;
   ```
3. Re-run `schema.sql` and `seed-data.sql`

### Environment Switching

For production:
1. Create `.env.production`
2. Update `APP_ENV=production`
3. Use production Supabase credentials

## Next Steps

1. **Add Content**: Create HSK 3 vocabulary (target: 600 words)
2. **Create Videos**: Record Urdu explanations
3. **Design Exams**: Build 10 mock exams
4. **Test Thoroughly**: Try all features
5. **Deploy**: Follow `DEPLOYMENT.md` guide

## Need Help?

- Check README.md for overview
- Review code comments in source files
- Supabase docs: [supabase.com/docs](https://supabase.com/docs)
- Expo docs: [docs.expo.dev](https://docs.expo.dev)
- React Native docs: [reactnative.dev](https://reactnative.dev)

---

**You're all set!** The app should now be running with sample data. Time to customize it with real HSK content! 🚀
