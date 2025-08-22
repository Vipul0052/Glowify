# How to Capture UI Screenshots as JPG

Since I can only create code files and not visual images, here are several ways to get JPG exports of your Glowify UI designs:

## Method 1: Use the UI Showcase HTML File
1. Open `/ui-showcase.html` in your web browser
2. This shows all three screens side by side in phone frames
3. Take a screenshot of the entire page or individual screens
4. Save as JPG using your preferred image editor

## Method 2: Run the Live Applications

### Web Version Screenshots:
1. In your main project folder, run: `npm start`
2. Open the app in your browser (usually http://localhost:3000)
3. Navigate through each screen (Upload → Loading → Results)
4. Use browser developer tools to set mobile viewport (375x812)
5. Take screenshots of each screen

### Mobile Version Screenshots:
1. In the `/mobile-ui-designs/` folder, run: `npx expo start`
2. Scan QR code with Expo Go app on your phone
3. Navigate through the app and take screenshots
4. Screenshots will be saved to your phone's photo library

## Method 3: Browser Developer Tools
1. Open `/ui-showcase.html` in Chrome/Safari/Firefox
2. Right-click → "Inspect Element"
3. Click device toolbar icon (📱) to simulate mobile
4. Choose iPhone dimensions (375x812)
5. Take screenshots using browser's built-in screenshot tool

## Method 4: Automated Screenshot Tools
You could use tools like:
- **Puppeteer** (for programmatic screenshots)
- **Percy** or **Chromatic** (for UI testing/screenshots)
- **Browser extensions** like "Full Page Screen Capture"

## Converting to JPG
If you get PNG screenshots, convert them to JPG using:
- **Online tools**: convertio.co, online-convert.com
- **macOS**: Preview app → Export → JPEG
- **Windows**: Paint → Save As → JPEG
- **Command line**: `convert screenshot.png screenshot.jpg` (ImageMagick)

## File Structure for Screenshots
I recommend organizing your screenshots like this:
```
/ui-screenshots/
├── glowify-upload-screen.jpg
├── glowify-loading-screen.jpg
├── glowify-results-screen.jpg
└── glowify-all-screens.jpg
```

The UI showcase HTML file I created shows all screens in a professional layout that's perfect for taking a single comprehensive screenshot of your entire app design.