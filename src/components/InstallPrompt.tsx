import { useEffect, useState } from "react";

const DISMISSED_KEY = "neon-nights:install-prompt-dismissed";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function isStandalone(): boolean {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    // iOS Safari's own standalone flag
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function isIOS(): boolean {
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent);
}

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIOSHint, setShowIOSHint] = useState(false);
  const [dismissed, setDismissed] = useState(() => localStorage.getItem(DISMISSED_KEY) === "true");

  useEffect(() => {
    if (isStandalone() || dismissed) return;

    if (isIOS()) {
      setShowIOSHint(true);
      return;
    }

    function onBeforeInstallPrompt(e: Event) {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    }
    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
  }, [dismissed]);

  function dismiss() {
    localStorage.setItem(DISMISSED_KEY, "true");
    setDismissed(true);
  }

  async function handleAndroidInstall() {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    dismiss();
  }

  if (dismissed) return null;
  if (!showIOSHint && !deferredPrompt) return null;

  return (
    <div className="mx-auto max-w-6xl px-4 mt-4">
      <div className="flex items-start gap-3 rounded-md border border-cyan/30 bg-cyan/10 px-4 py-3 text-sm text-bone/90">
        <span className="text-cyan shrink-0">📲</span>
        <div className="flex-1">
          {showIOSHint ? (
            <p>
              Add NEON NIGHTS to your Home Screen: tap the <strong>Share</strong> button, then{" "}
              <strong>"Add to Home Screen."</strong>
            </p>
          ) : (
            <p>Install NEON NIGHTS for quicker access — works like an app, no app store needed.</p>
          )}
        </div>
        {!showIOSHint && deferredPrompt && (
          <button
            type="button"
            onClick={handleAndroidInstall}
            className="shrink-0 rounded-md bg-cyan px-3 py-1.5 font-display uppercase tracking-wide text-xs text-void cursor-pointer"
          >
            Install
          </button>
        )}
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss"
          className="shrink-0 text-smoke hover:text-bone cursor-pointer"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
