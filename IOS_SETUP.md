# iOS Setup Guide for iPhone 17 Pro

This guide will help you set up the AI Indoor Navigation System to run natively on iOS through Xcode.

## Prerequisites

1. **macOS** with Xcode 15.0 or later installed
2. **Node.js** 18+ and npm
3. **CocoaPods** (for iOS dependencies)
4. **Apple Developer Account** (for device deployment)

## Step 1: Install Dependencies

```bash
# Install npm dependencies
npm install

# Install Capacitor CLI globally (if not already installed)
npm install -g @capacitor/cli

# Install Capacitor core and iOS platform
npm install @capacitor/core @capacitor/ios @capacitor/camera @capacitor/device @capacitor/splash-screen
```

## Step 2: Initialize Capacitor iOS Platform

```bash
# Build the web app first
npm run build

# Add iOS platform (first time only)
npx cap add ios

# Sync web assets to iOS
npx cap sync ios
```

## Step 3: Configure iOS Project

1. **Open in Xcode:**
   ```bash
   npx cap open ios
   ```

2. **Configure Signing & Capabilities:**
   - Select the project in Xcode
   - Go to "Signing & Capabilities"
   - Select your development team
   - Enable "Camera" capability
   - Enable "Motion & Fitness" capability (for device orientation)

3. **Update Bundle Identifier:**
   - Change from `com.aindoornavigation.app` to your own (e.g., `com.yourcompany.aindoornavigation`)
   - Update in `capacitor.config.ts` as well

4. **Set Deployment Target:**
   - Minimum iOS version: 15.0 (supports iPhone 17 Pro)

## Step 4: Build and Run

### Option A: Build in Xcode
1. Select your target device (iPhone 17 Pro or simulator)
2. Click the Play button or press `Cmd + R`
3. Wait for build to complete

### Option B: Command Line
```bash
# Build web assets
npm run build

# Sync to iOS
npx cap sync ios

# Open Xcode
npx cap open ios
```

Then build from Xcode.

## Step 5: Permissions Setup

The app requires these permissions (already configured in `Info.plist`):

- **Camera**: For AR navigation
- **Motion & Fitness**: For device orientation/compass

These will be requested at runtime when needed.

## Build Optimization

The build is optimized for faster compilation:

- **Sourcemaps disabled** in production
- **Code splitting** for vendor libraries
- **ESBuild minification** (faster than Terser)
- **Manual chunks** for better caching

## Troubleshooting

### Issue: "Camera permission denied"
**Solution:** 
1. Go to iOS Settings > Privacy & Security > Camera
2. Enable permission for your app
3. Restart the app

### Issue: "Device orientation not working"
**Solution:**
1. Ensure "Motion & Fitness" capability is enabled in Xcode
2. Check Info.plist includes required permissions
3. Test on physical device (simulator has limited motion support)

### Issue: Build fails with CocoaPods error
**Solution:**
```bash
cd ios/App
pod install
pod update
```

### Issue: "Module not found" errors
**Solution:**
```bash
# Clean and reinstall
rm -rf node_modules ios android
npm install
npx cap sync ios
```

## Development Workflow

1. **Make code changes** in `src/`
2. **Build web assets:**
   ```bash
   npm run build
   ```
3. **Sync to iOS:**
   ```bash
   npx cap sync ios
   ```
4. **Build in Xcode** or use:
   ```bash
   npm run ios:build
   ```

## Features Available on iOS

✅ All web features work natively
✅ Camera access with proper permissions
✅ Device orientation/compass
✅ AR navigation with overlays
✅ Native performance
✅ App Store ready

## App Store Deployment

When ready to deploy:

1. **Update version** in:
   - `package.json`
   - `capacitor.config.ts`
   - Xcode project settings

2. **Archive in Xcode:**
   - Product > Archive
   - Upload to App Store Connect

3. **TestFlight** (optional):
   - Distribute to testers
   - Test on iPhone 17 Pro

## Notes

- The app uses Capacitor which wraps your React app in a native WebView
- All existing code works without modification
- Native plugins provide better iOS integration
- Build times are optimized with code splitting
- The app runs as a native iOS app, not a PWA

