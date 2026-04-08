# Snapsy Login UI

A clean and responsive login screen built with **React Native**, **Expo**, and **NativeWind (Tailwind CSS)**.

## Features

- Email and password input fields
- Input validation (email format, password minimum 6 characters)
- Show/hide password toggle
- Login button disabled when fields are empty
- Keyboard-aware scrollable layout
- Clean spacing and modern design
- Styled using Tailwind CSS utility classes (via NativeWind)

## Project Structure

```
snapsy-login-ui/
├── App.js                    # Entry point, imports global CSS and renders LoginScreen
├── index.js                  # Registers the root component with Expo
├── global.css                # Tailwind CSS directives
├── tailwind.config.js        # Tailwind configuration
├── babel.config.js           # Babel config with NativeWind preset
├── metro.config.js           # Metro bundler config with NativeWind
├── app.json                  # Expo project configuration
├── package.json              # Dependencies and scripts
├── assets/
│   ├── icon.png              # App icon
│   └── splash-icon.png       # Splash screen icon
└── src/
    └── screens/
        └── LoginScreen.js    # Main login screen component
```

## Getting Started

### Prerequisites

- Node.js (v18+)
- Expo Go app on your phone ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779))

### Installation

```bash
git clone https://github.com/Ritiktomar02/snapsy-login-ui.git
cd snapsy-login-ui
npm install
```

### Run the App

```bash
npx expo start
```

Scan the QR code with Expo Go app to preview on your phone.

> If you face cache issues, run `npm run clear` to start with a clean cache.

## Tech Stack

- **React Native** - Mobile UI framework
- **Expo** - Development platform and tooling
- **NativeWind v4** - Tailwind CSS for React Native
- **No external UI component libraries** - Built from scratch
