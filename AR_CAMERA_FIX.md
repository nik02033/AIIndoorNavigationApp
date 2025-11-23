# AR Camera Access Fix for iOS

## Issue
The AR navigation shows an error: "undefined is not an object (evaluating 'navigator.mediaDevices.getUserMedia')" on iOS devices.

## Root Cause
`navigator.mediaDevices.getUserMedia` is not available by default in Capacitor's WKWebView on iOS. This requires additional native configuration.

## Solution Options

### Option 1: Enable getUserMedia in WKWebView (Recommended)

You need to modify the Capacitor view controller to enable media capture. Here's how:

1. **Open Xcode:**
   ```bash
   npx cap open ios
   ```

2. **Find the ViewController:**
   - Navigate to `ios/App/App/` 
   - Look for `ViewController.swift` or create one if it doesn't exist
   - This file extends `CAPBridgeViewController`

3. **Add WKWebView Configuration:**
   
   Create or modify `ViewController.swift`:
   
   ```swift
   import UIKit
   import Capacitor
   import WebKit
   
   class ViewController: CAPBridgeViewController {
       
       override func viewDidLoad() {
           super.viewDidLoad()
           
           // Configure WKWebView to allow getUserMedia
           if let webView = self.webView {
               let configuration = webView.configuration
               configuration.allowsInlineMediaPlayback = true
               configuration.mediaTypesRequiringUserActionForPlayback = []
               
               // Enable camera and microphone access
               if #available(iOS 14.0, *) {
                   configuration.defaultWebpagePreferences.allowsContentJavaScript = true
               }
           }
       }
   }
   ```

4. **Update AppDelegate.swift:**
   
   Make sure your `AppDelegate.swift` references the custom ViewController:
   
   ```swift
   import UIKit
   import Capacitor
   
   @UIApplicationMain
   class AppDelegate: UIResponder, UIApplicationDelegate {
       
       var window: UIWindow?
       
       func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
           return true
       }
   }
   ```

5. **Update Main.storyboard (if using Storyboard):**
   - Set the View Controller's class to `ViewController` (not `CAPBridgeViewController`)

### Option 2: Use Capacitor Camera Plugin with Video (Alternative)

If Option 1 doesn't work, you can use a custom Capacitor plugin that provides video streaming. However, this requires more native development.

### Option 3: Fallback Mode (Current Implementation)

The current implementation includes a fallback mode that:
- Shows distance and direction information even without camera
- Displays AR overlays on a black background
- Allows users to continue navigation without camera access

## Testing

After implementing Option 1:

1. **Clean build:**
   ```bash
   cd ios/App
   pod install
   ```

2. **Rebuild in Xcode:**
   - Product > Clean Build Folder (Shift+Cmd+K)
   - Product > Build (Cmd+B)

3. **Test on device:**
   - Deploy to your iPhone
   - Open AR Navigation
   - Grant camera permissions when prompted
   - Camera should now work

## Permissions

Make sure `Info.plist` includes (already added):
- `NSCameraUsageDescription` - For camera access
- `NSLocationWhenInUseUsageDescription` - For GPS
- `NSMotionUsageDescription` - For device orientation

## Notes

- `getUserMedia` requires HTTPS or localhost in web browsers, but in native apps it should work with proper configuration
- The WKWebView configuration is crucial for enabling media capture APIs
- Some iOS versions may have different requirements

## Current Status

✅ Info.plist permissions added
✅ Error handling improved
✅ Fallback mode implemented (works without camera)
✅ Distance information always displayed
⏳ WKWebView configuration needed (requires Xcode modification)

