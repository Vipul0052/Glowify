# Glowify Mobile App

A beautiful React Native mobile app built with Expo that provides AI-powered beauty analysis with a fun, playful interface.

## Features

- 📱 **Mobile-First Design**: Optimized for mobile devices with smooth animations
- 🎨 **Beautiful UI**: Modern pastel color scheme with gradient backgrounds
- 📷 **Photo Upload**: Easy photo selection from device gallery
- ✨ **Smooth Animations**: Engaging loading animations and haptic feedback
- 🌈 **Consistent Design**: Matching colors and styling across all screens

## Design System

### Color Palette
- **Primary Purple**: `#a855f7`
- **Pink Accent**: `#ec4899`
- **Emerald**: `#059669`
- **Orange**: `#ea580c`
- **Background Gradients**: Soft pastels with transparency

### Key Features
- Rounded corners (16-24px radius)
- Soft shadows and elevation
- Gradient backgrounds throughout
- Haptic feedback on interactions
- Smooth transitions between screens

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI: `npm install -g @expo/cli`

### Installation

1. **Clone or create the project directory:**
   ```bash
   mkdir glowify-mobile && cd glowify-mobile
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npx expo start
   ```

4. **Run on device/simulator:**
   - **iOS**: Press `i` in the terminal or scan QR code with Camera app
   - **Android**: Press `a` in the terminal or scan QR code with Expo Go app
   - **Web**: Press `w` in the terminal

## Project Structure

```
mobile-ui-designs/
├── App.js                 # Main app entry point
├── app.json              # Expo configuration
├── package.json          # Dependencies and scripts
├── babel.config.js       # Babel configuration
├── components/
│   ├── UploadScreen.js   # Photo upload interface
│   ├── UploadSlot.js     # Individual upload slot component
│   ├── LoadingScreen.js  # Analysis loading screen
│   ├── ResultsScreen.js  # Results display screen
│   └── Footer.js         # App footer with disclaimer
└── README.md             # This file
```

## Key Components

### UploadScreen
- Photo upload slots with different color schemes
- Image picker integration
- Haptic feedback on upload
- Gradient button with disabled state

### LoadingScreen
- Animated sparkle icon
- Rotating border animation
- Smooth progress bar
- Gradient background

### ResultsScreen
- Funny assessment text
- Organized glow tips with icons
- Cost estimation display
- Styled try again button

## Dependencies

- **expo**: Core Expo SDK
- **react-native**: React Native framework
- **expo-image-picker**: Photo selection functionality
- **expo-linear-gradient**: Gradient backgrounds
- **expo-haptics**: Haptic feedback
- **react-native-safe-area-context**: Safe area handling
- **react-native-reanimated**: Smooth animations

## Customization

### Colors
Update gradient colors in each component to match your brand:
```javascript
colors={['#your-color-1', '#your-color-2']}
```

### Animations
Modify animation durations and easing in the respective components.

### Content
Update assessment text and glow tips in `ResultsScreen.js`.

## Development Tips

- Use `expo r` to reload the app during development
- Enable remote debugging for better development experience
- Test on multiple device sizes for responsive design
- Use Expo DevTools for debugging

## Deployment

1. **Build for stores:**
   ```bash
   npx expo build:android
   npx expo build:ios
   ```

2. **Use EAS Build (recommended):**
   ```bash
   npm install -g @expo/eas-cli
   eas build --platform all
   ```

## License

This project is for demonstration purposes. Modify as needed for your use case.