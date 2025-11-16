# Chinese LMS - HSK Learning App MVP

A comprehensive mobile learning management system for Pakistani students preparing for HSK (Hanyu Shuiping Kaoshi) Chinese proficiency exams. Built with React Native and Supabase.

## 🎯 Features

### Core Features (MVP)
- ✅ **Spaced Repetition Flashcards** - SM-2 algorithm for optimal memory retention
- ✅ **Character Decomposition** - Learn radicals and stroke order
- ✅ **Mock Exams** - HSK 3 practice tests with Urdu explanations
- ✅ **Video Lectures** - YouTube-integrated lessons with Urdu voice-over
- ✅ **Performance Analytics** - Track your progress and study streaks
- ✅ **Urdu Localization** - Full Urdu interface support
- ✅ **Freemium Model** - Free tier with premium upgrade options

### Technical Highlights
- **SM-2 Algorithm** - Scientifically proven spaced repetition
- **HSK 3 Content** - 600 core vocabulary words
- **Real-time Sync** - Supabase for instant data synchronization
- **Cross-platform** - iOS, Android, and Web PWA support
- **Offline Support** - Study without internet connection

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn
- Expo CLI (`npm install -g expo-cli`)
- Supabase account (free tier works)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd chineseLMS
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Configure Supabase**

Create a `.env` file in the root directory:
```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. **Set up Supabase database**

- Go to your Supabase project dashboard
- Navigate to SQL Editor
- Run the schema file: `supabase/schema.sql`
- (Optional) Run seed data: `supabase/seed-data.sql`

5. **Start the development server**
```bash
npm start
# or
expo start
```

6. **Run on your device**
- Scan the QR code with Expo Go app (iOS/Android)
- Press `w` to open in web browser
- Press `a` for Android emulator
- Press `i` for iOS simulator

## 📱 App Structure

```
chineseLMS/
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── FlashCard.tsx
│   │   ├── PremiumGate.tsx
│   │   └── StatCard.tsx
│   ├── contexts/          # React Context providers
│   │   ├── AuthContext.tsx
│   │   └── LanguageContext.tsx
│   ├── i18n/              # Localization
│   │   └── index.ts
│   ├── navigation/        # App navigation
│   │   └── AppNavigator.tsx
│   ├── screens/           # Main app screens
│   │   ├── AuthScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── FlashcardsScreen.tsx
│   │   ├── ExamsScreen.tsx
│   │   ├── VideosScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── services/          # Business logic
│   │   ├── sm2Algorithm.ts
│   │   ├── authService.ts
│   │   ├── vocabularyService.ts
│   │   ├── examService.ts
│   │   ├── videoService.ts
│   │   └── analyticsService.ts
│   ├── types/             # TypeScript types
│   │   └── index.ts
│   └── config/            # App configuration
│       └── supabase.ts
├── supabase/              # Database files
│   ├── schema.sql
│   └── seed-data.sql
├── App.tsx                # Root component
├── package.json
└── README.md
```

## 🗄️ Database Schema

### Core Tables
- **users** - User profiles and premium status
- **vocabulary** - HSK vocabulary items
- **card_reviews** - SM-2 spaced repetition data
- **mock_exams** - Exam metadata
- **exam_questions** - Exam questions and answers
- **exam_attempts** - User exam attempts
- **video_lectures** - Video content
- **video_progress** - User video watch progress
- **study_sessions** - Study time tracking

## 🧠 SM-2 Spaced Repetition Algorithm

The app uses the SuperMemo SM-2 algorithm for optimal flashcard review scheduling:

```typescript
Quality ratings:
5 - Perfect response (instant recall)
4 - Correct after hesitation
3 - Correct with difficulty
2 - Incorrect; correct seemed easy
1 - Incorrect; correct seemed familiar
0 - Complete blackout

Interval calculation:
- First review: 1 day
- Second review: 6 days
- Subsequent: previous_interval × ease_factor
```

## 💰 Monetization

### Free Tier
- 300 HSK 3 vocabulary words
- 3 mock exams
- Basic flashcards
- Ads supported

### Premium ($9.99/month or $79/year)
- Full HSK 3-6 vocabulary (3,600 words)
- Unlimited mock exams
- All video lectures
- Grammar quizzes
- Performance analytics
- Ad-free experience
- Up to 3 devices

## 🌍 Localization

Currently supported languages:
- English (en)
- Urdu (ur)
- Arabic (ar) - Coming soon

To add a new language, edit `src/i18n/index.ts`

## 📊 Analytics & Tracking

User progress tracking includes:
- Words learned and mastered
- Study streaks (current and longest)
- Exam scores and completion rate
- Video watch time
- Daily study sessions

## 🔒 Security

- Row Level Security (RLS) enabled on all tables
- Users can only access their own data
- Device limit enforcement (max 3 for premium)
- Secure authentication via Supabase Auth

## 🚢 Deployment

### Web (PWA)
```bash
expo build:web
```

### iOS
```bash
expo build:ios
```

### Android
```bash
expo build:android
```

Refer to [Expo documentation](https://docs.expo.dev/) for detailed deployment instructions.

## 📈 Roadmap

### Phase 2 (6 months)
- [ ] HSK 4-6 expansion
- [ ] Arabic interface
- [ ] Grammar quiz engine
- [ ] Speaking practice
- [ ] Listening comprehension

### Phase 3 (12 months)
- [ ] Live classes
- [ ] Community features
- [ ] Peer comparison
- [ ] Pakistan-China education resources
- [ ] Visa preparation guides

## 🤝 Contributing

This is an MVP project. Contributions are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- HSK vocabulary data
- SuperMemo SM-2 algorithm
- Supabase for backend infrastructure
- React Native and Expo communities

## 📞 Support

For issues and questions:
- Create an issue on GitHub
- Email: support@chineselms.com (placeholder)

## 💡 Strategic Positioning

### Competitive Moat
- **Urdu/Arabic localization** - Unique in the Chinese learning app market
- **Pakistan-specific content** - Visa prep, medical program requirements
- **Integrated video lectures** - With Urdu voice-over explanations
- **Community features** - Pakistan student cohorts (coming soon)

### Target Market
- Pakistani students planning to study in China
- Medical students preparing for Chinese universities
- Business professionals learning Chinese
- HSK exam candidates

### Cost Structure (Monthly)

**0-1K users:** ~$50/month
- Supabase: $25
- Bunny.net CDN: $15-30
- Domain: $5

**1K-10K users:** ~$200/month
- Supabase Pro: $25
- CDN: $100-200

**Break-even:** ~200 paid users

---

**Made with ❤️ for Pakistani students pursuing their Chinese dreams**
