import { useEffect, useState } from "react";
import { SHOWS } from "../data/shows";
import type { Show } from "../types";

const REMOTE_SHOWS_URL = "https://raw.githubusercontent.com/kaisenthreads-dev/-neon-nights-data/main/shows.json";

type UseShowsResult = {
  shows: Show[];
  isLoading: boolean;
  isOffline: boolean;
  error: null;
};

function isValidShowArray(data: unknown): data is Show[] {
  return Array.isArray(data) && data.every((item) => typeof item === "object" && item !== null && "id" in item);
}

function todayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Drops any show whose date has already passed — a show still shows on its
 * own date, then disappears starting the day after. */
function dropPastShows(shows: Show[]): Show[] {
  const today = todayDateString();
  return shows.filter((show) => show.date >= today);
}

/**
 * Isolated data-fetching layer. Renders the bundled snapshot immediately
 * (so the list is never empty), then fetches the latest data from
 * neon-nights-data in the background and swaps it in if it loads
 * successfully. Falls back to the bundled snapshot on any failure — no
 * network, bad JSON, GitHub down, etc. — so the app always works offline.
 */
export function useShows(): UseShowsResult {
  const [shows, setShows] = useState<Show[]>(() => dropPastShows(SHOWS));
  const [isLoading, setIsLoading] = useState(true);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadRemote() {
      try {
        const response = await fetch(REMOTE_SHOWS_URL, { cache: "no-store" });
        if (!response.ok) throw new Error(`Fetch failed: ${response.status}`);
        const data: unknown = await response.json();
        if (!isValidShowArray(data)) throw new Error("Malformed shows data");
        if (!cancelled) {
          setShows(dropPastShows(data));
          setIsOffline(false);
        }
      } catch {
        if (!cancelled) setIsOffline(true);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    loadRemote();
    return () => {
      cancelled = true;
    };
  }, []);

  return { shows, isLoading, isOffline, error: null };
}
