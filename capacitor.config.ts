{
  "appId": "com.devimoi.app",
  "appName": "Devine-Moi!",
  "webDir": ".next",
  "server": {
    "androidScheme": "https"
  },
  "plugins": {
    "SplashScreen": {
      "launchShowDuration": 2000,
      "backgroundColor": "#f3f4f6",
      "androidSplashResourceName": "splash",
      "androidScaleType": "CENTER_CROP",
      "showSpinner": false,
      "androidSpinnerStyle": "large",
      "iosSpinnerStyle": "small",
      "spinnerColor": "#9333ea",
      "splashFullScreen": true,
      "splashImmersive": true,
      "layoutName": "launch_screen",
      "useDialog": true
    },
    "StatusBar": {
      "style": "dark",
      "backgroundColor": "#9333ea"
    }
  },
  "android": {
    "webContentsDebuggingEnabled": true
  },
  "ios": {
    "contentInset": "automatic",
    "backgroundColor": "#f3f4f6"
  }
}