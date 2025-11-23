# Quick Start Guide - iOS Native App

## 🚀 Fastest Way to Get Running on iPhone 17 Pro

### Option 1: Automated Setup (Recommended)

```bash
# Make script executable (if not already)
chmod +x setup-ios.sh

# Run setup script
./setup-ios.sh
```

The script will:
- Install all dependencies
- Build the web app
- Set up iOS platform
- Install CocoaPods dependencies

Then:
```bash
# Open in Xcode
npx cap open ios
```

### Option 2: Manual Setup

```bash
# 1. Install dependencies
npm install
npm install @capacitor/core @capacitor/ios @capacitor/camera @capacitor/device @capacitor/splash-screen

# 2. Build web app
npm run build

# 3. Add iOS platform (first time only)
npx cap add ios

# 4. Sync to iOS
npx cap sync ios

# 5. Install CocoaPods
cd ios/App
pod install
cd ../..

# 6. Open in Xcode
npx cap open ios
```

## 📱 In Xcode

1. **Select Target Device**: Choose "iPhone 17 Pro" or any iOS 15+ device
2. **Configure Signing**:
   - Select your project
   - Go to "Signing & Capabilities"
   - Select your development team
   - Enable "Camera" capability
   - Enable "Motion & Fitness" capability
3. **Build & Run**: Press `Cmd + R` or click the Play button

## ⚡ Build Optimization

The project is optimized for faster builds:

- ✅ Sourcemaps disabled in production
- ✅ Code splitting for vendor libraries  
- ✅ ESBuild minification (faster than Terser)
- ✅ Manual chunks for better caching
- ✅ Optimized dependency resolution

## 🔄 Development Workflow

After making code changes:

```bash
# 1. Build web assets
npm run build

# 2. Sync to iOS
npx cap sync ios

# 3. Build in Xcode (Cmd + R)
```

Or use the shortcut:
```bash
npm run ios:build  # Builds and opens Xcode
```

## ✅ All Features Work

- ✅ AR Navigation with camera
- ✅ Device orientation/compass
- ✅ Beacon positioning
- ✅ AR promotions
- ✅ Retailer dashboard
- ✅ CPG dashboard
- ✅ Heatmaps & analytics
- ✅ ADA routing
- ✅ Ghost inventory detection

## 🐛 Troubleshooting

**Build fails?**
```bash
cd ios/App
pod install
pod update
cd ../..
npx cap sync ios
```

**Camera not working?**
- Check Info.plist has camera permission
- Grant permission in iOS Settings > Privacy > Camera

**Device orientation not working?**
- Enable "Motion & Fitness" capability in Xcode
- Test on physical device (simulator has limited support)

## 📚 More Info

See [IOS_SETUP.md](./IOS_SETUP.md) for detailed instructions.

