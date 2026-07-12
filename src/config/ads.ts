/**
 * AdMob ad unit IDs.
 *
 * These are Google's official TEST ad unit IDs — safe to ship and test with,
 * they always serve a placeholder ad and never earn real money.
 * https://developers.google.com/admob/android/test-ads
 *
 * Before submitting to the App Store / Play Store:
 * 1. Create an AdMob account at https://admob.google.com and register this app
 *    (separately for iOS and Android — they get different app IDs).
 * 2. Create a Banner ad unit for each platform.
 * 3. Replace APP_ID and BANNER_AD_UNIT_ID below with your real IDs.
 * 4. Replace the placeholder App IDs in android/app/src/main/AndroidManifest.xml
 *    and ios/App/App/Info.plist (com.google.android.gms.ads.APPLICATION_ID /
 *    GADApplicationIdentifier) with your real AdMob app IDs.
 */
export const ADMOB_CONFIG = {
  android: {
    appId: "ca-app-pub-3940256099942544~3347511713", // Google test app ID
    bannerAdUnitId: "ca-app-pub-3940256099942544/6300978111", // Google test banner unit
  },
  ios: {
    appId: "ca-app-pub-3940256099942544~1458002511", // Google test app ID
    bannerAdUnitId: "ca-app-pub-3940256099942544/2934735716", // Google test banner unit
  },
};
