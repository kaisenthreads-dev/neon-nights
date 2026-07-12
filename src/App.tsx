import { useState } from "react";
import { Capacitor } from "@capacitor/core";
import { Header } from "./components/Header";
import { Tabs, type TabKey } from "./components/Tabs";
import { AppIntro } from "./components/AppIntro";
import { ShowsTab } from "./components/ShowsTab";
import { TopTipsTab } from "./components/TopTipsTab";
import { useBannerAd } from "./hooks/useAdMob";
import { SplashOverlay } from "./components/SplashOverlay";
import { InstallPrompt } from "./components/InstallPrompt";

function App() {
  const [activeTab, setActiveTab] = useState<TabKey>("shows");
  const [search, setSearch] = useState("");
  useBannerAd();

  return (
    <div className={`min-h-svh flex flex-col ${Capacitor.isNativePlatform() ? "pb-14" : ""}`}>
      {Capacitor.isNativePlatform() && <SplashOverlay />}
      <Header search={activeTab === "shows" ? search : undefined} onSearchChange={activeTab === "shows" ? setSearch : undefined} />
      <Tabs active={activeTab} onChange={setActiveTab} />
      {!Capacitor.isNativePlatform() && <InstallPrompt />}
      <AppIntro />

      <main className="mx-auto w-full max-w-6xl px-4 py-6 flex-1">
        {activeTab === "shows" ? <ShowsTab search={search} /> : <TopTipsTab />}
      </main>

      <footer className="border-t border-ash-2 mt-8">
        <div className="mx-auto max-w-6xl px-4 py-6 font-mono text-xs text-smoke text-center space-y-2">
          <p>
            NEON NIGHTS — Presented by NEON ONI. Not affiliated with any other venue, ticket platform, or
            artist listed in the app.
          </p>
          <p className="flex items-center justify-center gap-3">
            <a
              href="mailto:neononiband@outlook.jp?subject=NEON%20NIGHTS%20—%20Show%20Data%20Issue"
              className="text-smoke hover:text-pink underline"
            >
              Report wrong show info
            </a>
            <span className="text-ash-2">·</span>
            <a
              href="https://github.com/kaisenthreads-dev/-neon-nights-data/blob/main/PRIVACY.md"
              target="_blank"
              rel="noopener noreferrer"
              className="text-smoke hover:text-pink underline"
            >
              Privacy Policy
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
