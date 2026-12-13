import type { ExpoConfig } from "expo/config";
import theme from "./lib/theme.json";

const colors = theme.colors;

// The app's configuration (this replaces app.json). Colours come from
// lib/theme.json so there's only one place they're defined. (Expo reads this
// file on its own, so it can't import lib/theme.ts — hence the JSON.)
const config: ExpoConfig = {
  name: "Recipe App",
  slug: "recipe-app",
  version: "1.0.0",
  scheme: "recipeapp",
  orientation: "portrait",
  userInterfaceStyle: "light",
  assetBundlePatterns: ["**/*"],
  ios: {
    supportsTablet: true,
  },
  android: {
    adaptiveIcon: {
      backgroundColor: colors.bg,
    },
    package: "com.ajlancaster8.recipeapp",
  },
  web: {
    output: "single",
    bundler: "metro",
  },
  plugins: [
    "expo-router",
    [
      "expo-splash-screen",
      {
        backgroundColor: colors.bg,
      },
    ],
    "expo-secure-store",
    [
      "expo-image-picker",
      {
        photosPermission: "Recipe App uses your photos to set your profile picture.",
        cameraPermission: "Recipe App uses the camera to take your profile picture.",
      },
    ],
  ],
  extra: {
    router: {},
    eas: {
      projectId: "9ceb797e-4311-4192-86c0-d087a943afd3",
    },
  },
};

export default config;
