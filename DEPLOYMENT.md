# Deployment Guide - Chinese LMS

Guide for deploying the Chinese Learning Management System to production.

## Deployment Options

### Option 1: Expo Application Services (Recommended for MVP)

**Pros:**
- Easiest deployment
- Automated builds
- Over-the-air updates
- Free tier available

**Cons:**
- Requires Expo account
- Limited to Expo ecosystem

### Option 2: Standalone Apps (For Production)

**Pros:**
- Full native control
- Can eject from Expo
- Submit to App Store/Play Store

**Cons:**
- More complex setup
- Requires Apple Developer account ($99/year)
- Requires Google Play Developer account ($25 one-time)

### Option 3: Web Deployment (PWA)

**Pros:**
- No app store required
- Instant updates
- Accessible via URL

**Cons:**
- Limited native features
- No offline mode (without service workers)

---

## Deployment Method 1: Expo (Recommended)

### Prerequisites

1. **Expo Account**
   ```bash
   expo register  # or expo login
   ```

2. **Update app.json**
   ```json
   {
     "expo": {
       "name": "HSK Chinese Learning",
       "slug": "chinese-lms",
       "version": "1.0.0",
       "owner": "your-expo-username"
     }
   }
   ```

### Build for iOS

1. **Start build**
   ```bash
   expo build:ios
   ```

2. **Choose build type**
   - Archive for App Store submission
   - Simulator build for testing

3. **Provide credentials**
   - Apple ID
   - App-specific password
   - Or let Expo manage credentials

4. **Wait for build** (~10-20 minutes)
   ```bash
   expo build:status
   ```

5. **Download IPA**
   - Go to expo.dev/builds
   - Download .ipa file

### Build for Android

1. **Start build**
   ```bash
   expo build:android
   ```

2. **Choose build type**
   - APK for direct install
   - App Bundle for Play Store

3. **Generate keystore** (first time)
   - Let Expo manage it (recommended)
   - Or provide your own

4. **Wait and download**
   ```bash
   expo build:status
   ```

### Deploy Over-the-Air Updates

```bash
expo publish
```

Users will automatically get updates when they restart the app!

---

## Deployment Method 2: App Stores

### iOS App Store

1. **Join Apple Developer Program**
   - Cost: $99/year
   - Go to developer.apple.com
   - Complete enrollment

2. **Create App in App Store Connect**
   - Go to appstoreconnect.apple.com
   - My Apps → + → New App
   - Fill in app details

3. **Build with Expo**
   ```bash
   expo build:ios -t archive
   ```

4. **Download and upload**
   - Download .ipa from Expo
   - Use Transporter app to upload
   - Or use Application Loader

5. **Submit for Review**
   - Add screenshots (6.5", 5.5")
   - Write description
   - Set pricing (Free)
   - Submit

6. **Wait for approval** (~2-7 days)

### Google Play Store

1. **Create Developer Account**
   - Cost: $25 one-time
   - Go to play.google.com/console
   - Complete registration

2. **Create App in Console**
   - Create app
   - Fill in store listing

3. **Build with Expo**
   ```bash
   expo build:android -t app-bundle
   ```

4. **Upload AAB**
   - Go to Release → Production
   - Create new release
   - Upload .aab file

5. **Complete Content Rating**
   - Fill out questionnaire
   - Get rating

6. **Set Pricing**
   - Free or Paid
   - Countries to distribute

7. **Submit for Review** (~1-3 days)

---

## Deployment Method 3: Web (PWA)

### Build for Web

```bash
expo build:web
```

This creates a `web-build` folder.

### Deploy to Netlify (Free)

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy**
   ```bash
   cd web-build
   netlify deploy --prod
   ```

3. **Follow prompts**
   - Create site or link existing
   - Publish directory: `./`

### Deploy to Vercel (Free)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

### Deploy to GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json**
   ```json
   {
     "scripts": {
       "deploy": "gh-pages -d web-build"
     },
     "homepage": "https://yourusername.github.io/chinese-lms"
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

---

## Production Configuration

### Environment Variables

Create `.env.production`:

```env
SUPABASE_URL=https://your-prod-project.supabase.co
SUPABASE_ANON_KEY=your-prod-anon-key
APP_ENV=production
```

### Supabase Production Setup

1. **Create Production Project**
   - Separate from development
   - Use production database
   - Enable backups

2. **Run Schema**
   - SQL Editor → Run `schema.sql`
   - Load real vocabulary data
   - Add production videos

3. **Configure Auth**
   - Settings → Authentication
   - Enable email confirmation
   - Set up password recovery
   - Add custom SMTP (optional)

4. **Set Up Storage**
   - For user avatars (future)
   - Configure policies

5. **Enable Row Level Security**
   - Already configured in schema
   - Test with different users

### Security Checklist

- [ ] Enable email verification
- [ ] Set up rate limiting (Supabase dashboard)
- [ ] Review RLS policies
- [ ] Use environment variables for secrets
- [ ] Enable HTTPS only
- [ ] Configure CORS properly
- [ ] Set up error tracking (Sentry)
- [ ] Add analytics (Google Analytics)

---

## Cost Estimates

### Infrastructure Costs

**Supabase (Production)**
- Free tier: 500MB database, 1GB bandwidth
- Pro tier: $25/month (2GB database, 8GB bandwidth)
- Recommended: Start free, upgrade at 500 users

**Video Hosting**
- YouTube Unlisted: Free
- Bunny.net Stream: $1/TB + $0.005/GB
- Recommended: YouTube initially, migrate at 500 paid users

**Expo EAS**
- Free tier: Limited builds
- Production: $29/month (unlimited builds)
- Recommended: Pay when building frequently

### Total Monthly Costs

**0-500 users:** $0-50
**500-1000 users:** $50-100
**1000-5000 users:** $100-300
**5000+ users:** $300-1000

### Revenue Projections

**Target:** 10% conversion to premium ($79/year)

- 100 users → 10 paid → $790/year → $66/month
- 500 users → 50 paid → $3,950/year → $329/month
- 1000 users → 100 paid → $7,900/year → $658/month

**Break-even:** ~200 paid users

---

## Monitoring & Analytics

### Add Sentry for Error Tracking

```bash
npm install @sentry/react-native
```

Configure in App.tsx:
```typescript
import * as Sentry from "@sentry/react-native";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: process.env.APP_ENV,
});
```

### Add Google Analytics

```bash
expo install expo-firebase-analytics
```

### Add Mixpanel

```bash
npm install mixpanel-react-native
```

---

## Marketing & Launch

### Pre-Launch Checklist

- [ ] Create landing page
- [ ] Set up social media accounts
- [ ] Create promo video
- [ ] Write blog post
- [ ] Prepare press kit
- [ ] Contact Chinese learning communities
- [ ] Reach out to Pakistani student groups

### Launch Platforms

1. **Product Hunt**
   - Submit on Thursday
   - Engage with comments
   - Offer launch discount

2. **Reddit**
   - r/ChineseLanguage
   - r/learnprogramming
   - r/Pakistan

3. **Facebook Groups**
   - Pakistani students in China
   - HSK preparation groups
   - Chinese learning communities

4. **University Partnerships**
   - Contact Pakistan-China student associations
   - Offer bulk discounts

---

## Post-Launch

### Week 1
- Monitor error logs
- Respond to user feedback
- Fix critical bugs
- Track user behavior

### Month 1
- Analyze user retention
- A/B test premium conversion
- Add missing content
- Improve based on feedback

### Month 3
- Evaluate expansion to HSK 4
- Consider live classes
- Build community features
- Optimize monetization

---

## Continuous Deployment

### Set Up GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: expo publish
        env:
          EXPO_TOKEN: ${{ secrets.EXPO_TOKEN }}
```

### Auto-Update Flow

1. Push to main branch
2. GitHub Actions runs
3. Expo builds and publishes
4. Users get OTA update
5. No app store resubmission needed!

---

## Support & Maintenance

### Set Up Support Channels

1. **Email**: support@chineselms.com
2. **Discord/Slack**: Community chat
3. **Help Center**: FAQ and guides
4. **Bug Tracker**: GitHub Issues

### Backup Strategy

1. **Supabase Backups**
   - Enable daily backups
   - Point-in-time recovery
   - Export critical data weekly

2. **Code Backups**
   - GitHub repository
   - Multiple contributors
   - Version tagging

---

**Ready to launch!** Remember to test thoroughly before going live. Good luck! 🚀
