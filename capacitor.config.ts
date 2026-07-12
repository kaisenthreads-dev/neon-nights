import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.neononi.neonnights',
  appName: 'NEON NIGHTS',
  webDir: 'dist',
  plugins: {
    SplashScreen: {
      // Android 12+ can only show a small icon here (native OS limit) — kept
      // brief since our own SplashOverlay component carries the real branded
      // moment once React mounts.
      launchShowDuration: 400,
      launchAutoHide: true,
      launchFadeOutDuration: 150,
      backgroundColor: '#0a0a0d',
      androidScaleType: 'CENTER_CROP',
      splashFullScreen: true,
      splashImmersive: true,
    },
  },
};

export default config;
