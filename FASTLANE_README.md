# Fastlane + Expo Configuration

This project has been configured with fastlane for automated screenshots and deployment using **Expo/EAS Build** for both iOS and Android platforms.

## Prerequisites

1. **Expo CLI**: `npm install -g @expo/cli`
2. **EAS CLI**: `npm install -g eas-cli`
3. **Ruby and Bundler**: Run `bundle install` to install dependencies
4. **Expo Account**: Sign up at https://expo.dev and run `eas login`
5. **Apple Developer Account** (for iOS)
6. **Google Play Console Access** (for Android)

## Configuration

### EAS Setup
1. Run `eas login` to authenticate with your Expo account
2. Update `eas.json` with your credentials:
   - iOS: Add your Apple ID, App Store Connect App ID, and Team ID
   - Android: Add path to your Google Service Account key file

### iOS Setup
1. Configure code signing in EAS: `eas credentials`
2. Update Apple IDs in `eas.json` submit configuration

### Android Setup
1. Set up Google Play Console API access: https://docs.fastlane.tools/actions/supply/#setup
2. Download JSON key file and update path in `eas.json`

## Available Commands

### EAS Build Commands (Use these for building)
```bash
# Build for preview/testing
npm run build:ios
npm run build:android

# Build for production
npm run build:ios:prod
npm run build:android:prod
```

### EAS Submit Commands (Use these for app store submission)
```bash
# Submit to App Store/Google Play
npm run submit:ios
npm run submit:android
```

### Fastlane Commands (Screenshots and testing only)
```bash
# Generate screenshots for app stores
npm run screenshots:ios
npm run screenshots:android

# Run tests
npm run test:ios
npm run test:android

# Or use fastlane directly
bundle exec fastlane ios screenshots
bundle exec fastlane android screenshots
bundle exec fastlane ios test
bundle exec fastlane android test
bundle exec fastlane android lint
```

## Build Profiles

- **development**: iOS simulator builds with development client
- **preview**: Internal distribution builds (APK for Android)
- **production**: App Store/Google Play ready builds (AAB for Android)

## Workflow Overview

1. **EAS Build**: Creates optimized builds in the cloud using npm scripts
2. **EAS Submit**: Handles app store submission directly
3. **Fastlane**: Used only for screenshots, testing, and linting

## Screenshot Configuration

- iOS screenshots: Configure in `ios/fastlane/Snapfile`
- Android screenshots: Configure in `android/fastlane/` directory
- Screenshots saved to respective `screenshots/` directories

## Notes

- This setup uses **EAS Build** instead of local builds for better performance and consistency
- No need to run `expo prebuild` - EAS Build handles everything
- Builds happen in the cloud, so no local Xcode/Android Studio setup required
- Make sure to configure credentials properly in EAS before deploying
- First-time setup may require running `eas build:configure`