import { useEffect, useState } from "react";

const VISIBLE_MS = 1200;
const FADE_MS = 400;

/**
 * In-app splash shown full-screen right as the app mounts. Exists because
 * Android 12+'s native splash API only supports a small icon on a solid
 * color — it can't show a full photo like this one. Native-only (see App.tsx
 * — this is never mounted on web).
 */
export function SplashOverlay() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), VISIBLE_MS);
    const removeTimer = setTimeout(() => setVisible(false), VISIBLE_MS + FADE_MS);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-void transition-opacity ease-linear"
      style={{ opacity: fading ? 0 : 1, transitionDuration: `${FADE_MS}ms` }}
      aria-hidden
    >
      <img src={`${import.meta.env.BASE_URL}splash.png`} alt="" className="h-full w-full object-cover" />
    </div>
  );
}
