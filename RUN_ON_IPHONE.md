# Running on iPhone via USB

## Quick Steps

### 1. Build the Web App
```bash
npm run build
```

### 2. Sync to iOS
```bash
npx cap sync ios
```

### 3. Open in Xcode
```bash
npx cap open ios
```

### 4. In Xcode - Connect Your iPhone

1. **Connect iPhone via USB** to your Mac
2. **Unlock your iPhone** and trust the computer if prompted
3. **In Xcode**, at the top toolbar:
   - Click the device selector (next to the Play button)
   - Select **"Nikhil's iPhone"** from the list
   - If you don't see it, wait a few seconds for Xcode to detect it

### 5. Configure Signing

1. **Select the project** in the left sidebar (top item)
2. **Select the "App" target** (under TARGETS)
3. Go to **"Signing & Capabilities"** tab
4. **Check "Automatically manage signing"**
5. **Select your Team** (your Apple Developer account)
   - If you don't have one, you can use a free Apple ID
   - Click "Add Account..." to add your Apple ID

### 6. Build and Run

1. **Click the Play button** (▶️) or press `Cmd + R`
2. **First time**: You may need to trust the developer on your iPhone:
   - On iPhone: Settings > General > VPN & Device Management
   - Tap your developer profile
   - Tap "Trust"
3. The app will install and launch on your iPhone!

## Troubleshooting

### iPhone Not Showing in Xcode
- Make sure iPhone is unlocked
- Check USB cable connection
- Try a different USB port
- Restart Xcode
- On iPhone: Settings > General > Transfer or Reset iPhone > Reset > Reset Location & Privacy (if needed)

### Signing Errors
- Make sure you're signed in to Xcode with your Apple ID
- Go to Xcode > Settings > Accounts
- Add your Apple ID if not present
- Select your team in Signing & Capabilities

### Build Errors
- Make sure you ran `npm run build` first
- Run `npx cap sync ios` to sync latest changes
- Clean build folder in Xcode: Product > Clean Build Folder (Shift + Cmd + K)

### App Won't Launch
- Check iPhone Settings > General > VPN & Device Management
- Trust the developer certificate
- Make sure iPhone is unlocked when launching

## Development Workflow

After making code changes:

```bash
# 1. Build web app
npm run build

# 2. Sync to iOS
npx cap sync ios

# 3. Build in Xcode (Cmd + R)
```

## Permissions

The app will request these permissions on first use:
- **Camera**: For AR navigation
- **Motion & Fitness**: For compass/device orientation

Make sure to grant these when prompted!

