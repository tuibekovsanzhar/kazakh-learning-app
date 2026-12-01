# Qazaq Tili — Project Memory

## About the App
Mobile Kazakh language learning app (like Duolingo) built in 
React Native with Expo. Live on Google Play.

**Package name:** com.qazaqapps.qazaqtili — NEVER CHANGE THIS
**GitHub:** github.com/tuibekovsanzhar/kazakh-learning-app
**Expo:** expo.dev/accounts/sanzhar1_1/projects/qazaq-tili
**Play Store:** play.google.com/store/apps/details?id=com.qazaqapps.qazaqtili

---

## About the Developer
- **Name:** Sanzhar Tuibekov, based in Istanbul, Turkey
- **Working style:** Teach while building, explain every file
- **Language:** English

---

## Tech Stack
- React Native + Expo SDK 54
- Firebase Authentication (email/password + email verification)
- Firestore (progress, streaks, scores, hearts, XP, achievements)
- AsyncStorage (local fallback)
- Expo Notifications (daily reminders)
- EAS Build (production .aab builds)
- AI exercises go through the Qazaq Tili server (Next.js on Vercel,
  repo `~/kazakh-tutor`, https://kazakh-tutor-nine.vercel.app), which calls
  Claude (claude-haiku-5-5). The app sends the Firebase ID token; **no AI key in the app**
- Git + GitHub

---

## App Status
**LIVE on Google Play** ✅
**Last version on Google Play:** 1.0.7 (versionCode 8)
**In release now:** 1.0.8 (versionCode 9), branch `feat/server-ai-exercises`
(not merged into main yet). Production .aab built on EAS 2026-12-01; next step is
Play Console **internal testing**, then production. Steps and test checklist:
`RELEASE-1.0.8.md`.
**Next (code ready, not built):** 1.0.9 (versionCode 10) on the same branch: answers typed in
Latin letters with a "Did you mean" sheet. See `RELEASE-1.0.9.md`.

---

## Completed Features

### Core Learning
- ✅ Kazakh alphabet — 42 letters with audio pronunciation
- ✅ 6 vocabulary sections: Greetings, Numbers, Colors, 
     Family, Food, Animals
- ✅ Flashcard system with spaced repetition + mastery tracking
- ✅ Quiz system with scoring and personal best tracking
- ✅ Progress tracking and daily streaks (Firestore sync)

### Authentication
- ✅ Firebase Auth: login, signup, forgot password
- ✅ Email verification on signup (fake emails blocked)
- ✅ Persistent session across app restarts
- ✅ "Check spam folder" hint on verification screens

### Gamification (in production since 1.0.5–1.0.7)
- ✅ Hearts system (5 hearts, lose 1 per wrong answer)
- ✅ Hearts regenerate 1 per 20 minutes automatically
- ✅ XP system (+10 per correct answer, +50 quiz completion bonus)
- ✅ Level system (custom thresholds: 500, 1000, 1500, 2500, 
     4000, 6000, 9000, 13000, 20000 XP)
- ✅ Level-up overlay (full screen confetti animation)
- ✅ 15 Achievement badges with unlock modal
- ✅ Badge screen (3-column grid, locked/unlocked states)
- ✅ Progress bar in quiz screen
- ✅ XP float animation (+10 XP floats up on correct answer)
- ✅ Answer feedback bar (green/red slide up like Duolingo)
- ✅ Out of hearts screen with countdown timer
- ✅ XP / level card on home screen, streak freeze, word audio (1.0.6–1.0.7)

### AI Exercises (1.0.8, in release)
- ✅ Topic + level → 5 "say it in Kazakh" prompts; learner types the answer,
     server grades: correct / almost / not quite + corrections, Cyrillic + Latin
- ✅ One-time consent screen: "I am 16 or older" + AI processing; under-16 → back
- ✅ Limits enforced by the server: 5 checks/day per user, shared $0.25/day budget
     with the website ("AI is resting until tomorrow" when used up)
- ✅ "Report" button on every exercise (Google Play AI-content policy)
- ✅ Privacy policy (in-app + privacy-policy.html): 13+ lessons, 16+ AI

### UI/UX
- ✅ Russian/English language support (i18n.js)
- ✅ One-time language picker on first launch
- ✅ Dark theme (#0f0f1a background, #a78bfa purple accent)
- ✅ Eagle logo branding
- ✅ Toast notifications for system messages
- ✅ Inline red (#f87171) errors for form validation
- ✅ KeyboardAvoidingView on all forms (Android fix)

### Push Notifications
- ✅ Daily reminder notifications at 9:00 AM (user's local time)
- ✅ Settings screen with toggle + time picker
- ✅ Random message selection (English/Russian based on language)
- ✅ Permission request modal on first launch
- ✅ Android notification channel configured

### Google Play
- ✅ App live on Google Play (production)
- ✅ Privacy policy at GitHub Pages
- ✅ Closed testing completed (12 testers, 14 days)
- ✅ Age rating: 3+
- ✅ Category: Education

---

## Version History

1.0.0 → Initial release (Mar 28, 2026)
1.0.1 → Fixed Android crashes (Lessons/Flashcards/Progress)
1.0.2 → Fixed error message hidden by keyboard on login
1.0.3 → Fixed Forgot Password form hidden by keyboard
1.0.4 → Email verification + push notifications + spam hint
1.0.5 → Hearts, XP, levels, badges
1.0.6 → Gamification + word audio, streak freeze
1.0.7 → Play Store release (Jul 22, 2026)
1.0.8 → AI exercises through our server, 16+ consent (in internal testing, Dec 2026)
1.0.9 → Answers typed in Latin ("Did you mean"), Kazakh letters settings (code ready, not built)

---

## What To Do Next

### Immediate — Release 1.0.8 (see RELEASE-1.0.8.md)
1. ✅ No EXPO_PUBLIC_ANTHROPIC_API_KEY in EAS env (checked 2026-12-01; old key revoked)
2. ✅ Production .aab built (EAS, versionCode 9)
3. Play Console → Internal testing → upload .aab → test on phone (checklist)
4. Before production: merge branch → publish updated privacy-policy.html (GitHub Pages),
   update Data safety form, AI-generated content declaration
5. Production rollout, staged 10% → 50% → 100%
6. A Kazakh teacher reviews AI exercise sets (website repo review CSV)

### Short Term (v1.1)
- Word audio for vocabulary lessons (only alphabet has audio now)
- Complete any remaining Russian translations
- Fix 2 recommended warnings in Play Console:
  - Deprecated APIs (edge-to-edge)
  - Resizability for large screen devices

### Medium Term (v1.2)
- Leaderboard (weekly XP ranking) — wait until more users
- Premium subscription ($4.99/month) via Google Play Billing
- More AI exercises for premium users (server limits: free 5, plus 30)
- Spoken AI conversations from the website inside the app

### Long Term (v2.0)
- AI tutor character
- Kyrgyz language support
- XP levels leaderboard

---

## Marketing Plan (Post-Launch)
- ASO optimization (keywords: learn kazakh, казахский язык)
- Telegram groups in Kazakhstan (education/language groups)
- Reddit: r/kazakhstan, r/languagelearning
- LinkedIn posts (already started)
- Product Hunt launch
- Collaborations with Kazakh language schools/courses
- Kazakhstan media outreach (Nur.kz, Tengrinews, Forbes KZ)

---

## Important Technical Notes
- Package name com.qazaqapps.qazaqtili — NEVER change after publishing
- versionCode must increment with every EAS build (currently at 10 in app.json, last built 9)
- Latin input: the letter table and conversion live on the server (website repo,
  packages/core/src/latin-input.ts); the app only detects Latin (utils/scripts.js) and asks
  POST /api/latin/normalize. Latin display = official 2018 alphabet
- Keystore managed by Expo remotely — backed up by Expo
- NEVER put an AI key in the app (EXPO_PUBLIC_* is readable by anyone in the APK).
  All AI calls go to the server; its address is EXPO_PUBLIC_API_BASE_URL in eas.json
- AI limits and prompts live on the server (~/kazakh-tutor), not in the app
- A sideloaded preview APK conflicts with the Play Store install (different signing key)
- All UI strings must be in utils/i18n.js in English AND Russian
- Form errors: inline red #f87171, never toasts
- Toasts: only for system/success messages
- Always run npx expo start --clear after adding new assets
- New EAS build: eas build --platform android --profile production
- Eduroam WiFi blocks local connections — use npx expo start --tunnel
- Firebase email templates cannot be edited on free Spark plan

---

## How to Start Each Session
1. Attach CLAUDE.md to new chat
2. Say: "Read CLAUDE.md and let's continue"
3. State today's specific task clearly

## How to End Each Session
Ask: "Summarize everything we did today, what files 
were changed, and what to do next — format for CLAUDE.md"