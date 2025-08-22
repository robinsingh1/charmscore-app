# Product Requirements Document — "Zodiac Rizz"

## Overview
**Product**: Zodiac Rizz — AI-powered dating coach + astrology compatibility platform with quizzes, tests, and gamified challenges to improve conversations, profiles, and match success.

**Platforms**: iOS, Android (React Native), later web.

## Objectives
1. Increase users' quality of matches & replies
2. Achieve 7-day retention ≥ 20%
3. Paid conversion ≥ 5% monthly
4. ARPPU ≥ $18/month
5. Build strong creator/content ecosystem around Rizz + astrology

## Target Users
- **New-to-dating (18–24)**: Needs confidence & openers
- **Busy professionals (25–34)**: Wants efficiency & high-impact texts
- **Astrology fans (18–35, F-leaning)**: Wants sign-based insights
- **Gamified learners**: Enjoys quizzes, challenges, and streaks

## Value Proposition
Real-time AI suggestions + astro-personality insights + gamified skill-building → better conversations, higher reply rates, more confidence.

## Core Features

### 1. AI Rizz Coach
- Tone selection and real-time suggestions
- Line rewrites with explanations
- Live conversation coaching

### 2. Chat Analyzer
- Screenshot/clipboard import with PII scrubbing
- Vibe scoring and reply likelihood analysis
- Red flag detection with educational quizzes

### 3. Compatibility Engine
- Astro synastry + Big5 + quiz-based insights
- Partner compatibility mini-tests
- Deep PDF reports with transit forecasts

### 4. Daily Insights & Prompts
- Horoscope-style messages with conversation prompts
- Daily Rizz Challenges with XP rewards
- Streak-based engagement system

### 5. Profile Assist
- Photo scoring and selection recommendations
- Bio rewrites with multiple variants
- First-Date Persona Test integration

### 6. Quizzes & Games Hub
- Flirtation Style, Love Language Radar, Rizz Level Challenge
- Leaderboards and XP system
- Seasonal events and competitions

### 7. Privacy/Safety Layer
- PII scrubbing on uploads
- Content filtering for safe interactions
- Age verification and consent management

## App Architecture

### Navigation Structure
**Main Tabs**: Coach • Chats • Compatibility • Daily • Quizzes • Me
**Floating Actions**: "+" for new chat, mic for live coaching

### Onboarding Flow
1. Splash → Sign-in (Apple/Google)
2. Age, gender, dating goals
3. Astro Path (birth details) or No-Astro Path
4. Flirtation Style Quiz (4 questions)
5. Love Language Radar micro-test (5 questions)
6. Optional chat screenshot upload
7. AI data consent
8. Soft paywall with trial prompt

## Monetization

### Subscription Tiers
- **Free**: 5 AI gens/day, 2 quizzes/day, watermarked cards
- **Plus ($7.99/mo)**: 50 gens/day, unlimited quizzes, profile assist
- **Pro ($14.99/mo)**: Unlimited gens, advanced compatibility, photo scoring
- **Ultimate ($49.99/yr)**: Yearly bundle with creator packs and early features

### Consumables
- Coins for extra minutes, premium quiz packs, deep reports
- Seasonal quiz bundles ($2.99–$9.99)

### Trials & Promotions
- 3-day Plus trial
- $2.99 "First Date Week" Pro pass
- Referral rewards program

## Gamification System
- XP points for completions, streaks, and challenge wins
- Badges for archetypes and seasonal events
- Global and friends leaderboards
- Seasonal "Rizz Cup" competitions

## Technical Requirements
- **Stack**: React Native, Node.js backend, vector store for user personalization
- **AI**: Fine-tuned LLM for Rizz + astrology tasks, ASR for voice features
- **Integrations**: Dating app share sheet, optional keyboard, calendar
- **Analytics**: NSM tracking, quiz participation, retention metrics

## Safety & Privacy
- AI content filtering for toxic/sexual content
- PII scrubbing on all uploads
- Opt-out options for screenshot analysis
- 18+ age gate requirement

## Success Metrics
- **NSM**: % of analyzed chats leading to a reply within 24h
- Quiz participation rate and streak length
- WAU/DAU, ARPDAU, churn rates
- Upsell conversion from quiz to paid tier

## Roadmap
- **90 days**: MVP Coach, Analyzer, core quizzes, Plus tier
- **180 days**: Full quiz hub, leaderboards, photo scoring, Pro tier
- **360 days**: Deep astro reports, seasonal events, on-device models

## Risk Mitigation
- Over-automation prevention with "Keep it you" guidance
- Policy compliance for dating app integrations
- LLM cost optimization through caching and quiz-driven engagement