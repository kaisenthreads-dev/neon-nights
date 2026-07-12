import { useEffect, useMemo, useState } from "react";
import { useShows } from "../hooks/useShows";
import { useFavorites } from "../hooks/useFavorites";
import type { Currency } from "../types";
import { Filters } from "./Filters";
import { ShowCard } from "./ShowCard";
import { Pagination } from "./Pagination";

const PAGE_SIZE = 10;

type ShowsTabProps = {
  search: string;
};

export function ShowsTab({ search }: ShowsTabProps) {
  const { shows, isLoading, isOffline } = useShows();
  const { isSaved, toggleSaved } = useFavorites();

  const [city, setCity] = useState("");
  const [currency, setCurrency] = useState<Currency>("JPY");
  const [doorOnly, setDoorOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [page, setPage] = useState(1);

  const cities = useMemo(
    () => Array.from(new Set(shows.map((s) => s.city))).sort((a, b) => a.localeCompare(b)),
    [shows],
  );

  const filteredSorted = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = shows.filter((show) => {
      if (query && !show.venue.toLowerCase().includes(query) && !show.bands.toLowerCase().includes(query)) {
        return false;
      }
      if (city && show.city !== city) return false;
      if (doorOnly && show.door !== true) return false;
      if (savedOnly && !isSaved(show.id)) return false;
      return true;
    });

    return filtered.sort((a, b) => {
      if (a.isNeonOni && !b.isNeonOni) return -1;
      if (!a.isNeonOni && b.isNeonOni) return 1;
      return a.date.localeCompare(b.date);
    });
  }, [shows, search, city, doorOnly, savedOnly, isSaved]);

  useEffect(() => {
    setPage(1);
  }, [search, city, doorOnly, savedOnly]);

  const totalPages = Math.max(1, Math.ceil(filteredSorted.length / PAGE_SIZE));
  const clampedPage = Math.min(page, totalPages);
  const paginated = filteredSorted.slice((clampedPage - 1) * PAGE_SIZE, clampedPage * PAGE_SIZE);

  return (
    <div className="space-y-5">
      <Filters
        city={city}
        onCityChange={setCity}
        cities={cities}
        currency={currency}
        onCurrencyChange={setCurrency}
        doorOnly={doorOnly}
        onDoorOnlyChange={setDoorOnly}
        savedOnly={savedOnly}
        onSavedOnlyChange={setSavedOnly}
      />

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <p className="font-mono text-xs text-smoke uppercase tracking-wide">
          {filteredSorted.length} {filteredSorted.length === 1 ? "show" : "shows"} found
        </p>
        {!isLoading && isOffline && (
          <p className="font-mono text-xs text-amber-400 uppercase tracking-wide">
            ⚠ Showing offline snapshot — couldn't reach the latest data
          </p>
        )}
      </div>

      {paginated.length === 0 ? (
        <div className="rounded-lg border border-ash-2 bg-ash p-10 text-center text-smoke">
          No shows match your filters. Try widening your search.
        </div>
      ) : (
        <div className="space-y-4">
          {paginated.map((show) => (
            <ShowCard
              key={show.id}
              show={show}
              currency={currency}
              isSaved={isSaved(show.id)}
              onToggleSaved={toggleSaved}
            />
          ))}
        </div>
      )}

      <Pagination currentPage={clampedPage} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
