# Quick Guide: Run on "Nikhil's iPhone"

## ✅ Setup Complete!
Your iOS project is ready. Xcode should now be opening.

## Steps in Xcode:

### 1. Select Your iPhone
- At the top of Xcode, next to the Play button (▶️)
- Click the device dropdown
- Select **"Nikhil's iPhone"**
- If it doesn't appear:
  - Make sure iPhone is connected via USB
  - Unlock your iPhone
  - Wait a few seconds for Xcode to detect it

### 2. Configure Signing (First Time Only)
1. Click **"App"** project in left sidebar (blue icon at top)
2. Select **"App"** under TARGETS
3. Click **"Signing & Capabilities"** tab
4. ✅ Check **"Automatically manage signing"**
5. Select your **Team** (your Apple ID)
   - If no team: Click "Add Account..." and sign in with Apple ID

### 3. Build & Run
- Click the **Play button** (▶️) or press **`Cmd + R`**
- First time: On your iPhone, go to:
  - **Settings > General > VPN & Device Management**
  - Tap your developer profile
  - Tap **"Trust"**

### 4. App Will Launch! 🎉
The app will install and open on your iPhone.

## If You Make Code Changes:

```bash
# 1. Build
npm run build

# 2. Sync
npx cap sync ios

# 3. Build in Xcode (Cmd + R)
```

## Permissions
When the app launches, grant:
- ✅ **Camera** (for AR navigation)
- ✅ **Motion & Fitness** (for compass)

That's it! Your app should now be running on your iPhone! 🚀

