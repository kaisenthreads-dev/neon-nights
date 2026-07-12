import { useEffect } from "react";
import { Capacitor } from "@capacitor/core";
import { AdMob, BannerAdPosition, BannerAdSize } from "@capacitor-community/admob";
import { ADMOB_CONFIG } from "../config/ads";

function getBannerAdUnitId(): string | null {
  const platform = Capacitor.getPlatform();
  if (platform === "android") return ADMOB_CONFIG.android.bannerAdUnitId;
  if (platform === "ios") return ADMOB_CONFIG.ios.bannerAdUnitId;
  return null;
}

let initialized = false;

/**
 * Shows a bottom banner ad on native platforms (Android/iOS). No-ops entirely
 * on web, since AdMob only works inside the Capacitor native shell.
 */
export function useBannerAd() {
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const adId = getBannerAdUnitId();
    if (!adId) return;

    let cancelled = false;

    async function run() {
      if (!initialized) {
        // iOS requires the App Tracking Transparency prompt to be resolved
        // before initializing AdMob, or it can't serve personalized ads.
        // No-op on Android. Untested on real iOS hardware — no Mac available
        // to verify this flow end-to-end yet.
        if (Capacitor.getPlatform() === "ios") {
          const { status } = await AdMob.trackingAuthorizationStatus();
          if (status === "notDetermined") {
            await AdMob.requestTrackingAuthorization();
          }
        }
        await AdMob.initialize({ initializeForTesting: true });
        initialized = true;
      }
      if (cancelled) return;
      await AdMob.showBanner({
        adId: adId as string,
        adSize: BannerAdSize.ADAPTIVE_BANNER,
        position: BannerAdPosition.BOTTOM_CENTER,
        isTesting: true,
      });
    }

    run().catch((error) => {
      console.error("AdMob banner failed to load", error);
    });

    return () => {
      cancelled = true;
      AdMob.removeBanner().catch(() => {});
    };
  }, []);
}
