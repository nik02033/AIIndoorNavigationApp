# Icon Update Instructions

The app name has been changed from "AIRack" to "A.P.P." throughout the codebase.

## Icon Files to Update

To complete the icon update, you need to replace the following icon files with your new orange circular logo:

### Web App Icons (in `public/` folder):
1. **icon-192.png** - 192x192 pixels
2. **icon-512.png** - 512x512 pixels

### iOS App Icon (in `ios/App/App/Assets.xcassets/AppIcon.appiconset/`):
1. **AppIcon-512@2x.png** - 1024x1024 pixels (for iOS)

## Steps:

1. Save your orange circular logo image as:
   - `public/icon-192.png` (resize to 192x192)
   - `public/icon-512.png` (resize to 512x512)
   - `ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png` (resize to 1024x1024)

2. After updating the icons, rebuild the app:
   ```bash
   npm run build
   npx cap sync ios
   ```

3. The icons will appear in:
   - Web app when installed as PWA
   - iOS home screen when app is installed
   - App switcher and settings

## Icon Specifications:

- **Format:** PNG with transparency support
- **Background:** Should match the orange circular design on black background
- **Design:** The orange circular HUD-style logo as described
- **Sizes:** 
  - Web: 192x192 and 512x512
  - iOS: 1024x1024

