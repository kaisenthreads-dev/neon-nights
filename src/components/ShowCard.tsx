import type { Currency, Show } from "../types";
import { getDoorBadge, getPriceLines } from "../utils/price";

function formatVenueHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

type ShowCardProps = {
  show: Show;
  currency: Currency;
  isSaved: boolean;
  onToggleSaved: (id: number) => void;
};

export function ShowCard({ show, currency, isSaved, onToggleSaved }: ShowCardProps) {
  const doorBadge = getDoorBadge(show.door);
  const priceLines = getPriceLines(show, currency);
  const isNeonOni = Boolean(show.isNeonOni);

  return (
    <div
      className={`relative flex flex-col sm:flex-row rounded-lg border overflow-hidden ${
        isNeonOni
          ? "neon-oni-glow border-pink/60 bg-gradient-to-br from-pink/10 via-ash to-cyan/10"
          : "border-ash-2 bg-ash"
      } ${show.soldOut ? "opacity-80" : ""}`}
    >
      <button
        type="button"
        onClick={() => onToggleSaved(show.id)}
        aria-label={isSaved ? "Remove from saved shows" : "Save show"}
        aria-pressed={isSaved}
        className={`absolute top-3 left-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border text-lg transition-colors cursor-pointer ${
          isSaved
            ? "border-pink bg-pink/20 text-pink"
            : "border-smoke/40 bg-void/60 text-smoke hover:text-pink hover:border-pink"
        }`}
      >
        {isSaved ? "★" : "☆"}
      </button>

      {show.soldOut && (
        <div className="absolute top-3 right-3 z-10 rotate-3 rounded bg-crimson px-3 py-1 font-display uppercase tracking-wider text-xs text-bone shadow-lg">
          Sold Out
        </div>
      )}

      <div className="flex-1 p-5 pt-12 min-w-0">
        {isNeonOni && (
          <div className="inline-block mb-3 rounded-full bg-gradient-to-r from-pink to-cyan px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-void">
            NEON ONI Show
          </div>
        )}

        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wide text-bone leading-tight">
            {show.venue}
          </h3>
          <span className="font-mono text-xs text-smoke uppercase">{show.city}</span>
        </div>

        <p className="mt-2 text-sm sm:text-base text-bone/90 leading-snug">{show.bands}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {show.genres.map((genre) => (
            <span
              key={genre}
              className="rounded border border-ash-2 bg-ash-2/60 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wide text-smoke"
            >
              {genre}
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs sm:text-sm">
          <span className="text-bone">
            {show.date} <span className="text-smoke">({show.day})</span>
          </span>
          <span className="text-smoke">{show.time}</span>
          <span className={`rounded border px-2 py-0.5 uppercase tracking-wide text-[11px] ${doorBadge.className}`}>
            {doorBadge.label}
          </span>
        </div>

        {show.note && <p className="mt-3 text-xs text-smoke/90 leading-relaxed">{show.note}</p>}

        <a
          href={show.venueWebsite}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block font-mono text-xs text-cyan hover:underline"
        >
          {formatVenueHost(show.venueWebsite)} ↗
        </a>
      </div>

      <div className="relative sm:w-48 shrink-0 flex sm:flex-col items-center justify-center gap-3 p-5 border-t sm:border-t-0 sm:border-l-2 border-dashed border-smoke/30 bg-ash-2/60">
        <div
          aria-hidden
          className="hidden sm:block absolute -top-2.5 left-1/2 -translate-x-1/2 h-5 w-5 rounded-full bg-void"
        />
        <div
          aria-hidden
          className="hidden sm:block absolute -bottom-2.5 left-1/2 -translate-x-1/2 h-5 w-5 rounded-full bg-void"
        />

        <div className="text-center">
          {priceLines.map((line) => (
            <p key={line} className="font-mono text-sm sm:text-base font-bold text-bone whitespace-nowrap">
              {line}
            </p>
          ))}
          {currency !== "JPY" && (
            <p className="mt-1 font-mono text-[10px] text-smoke">approx., illustrative rate</p>
          )}
        </div>

        <a
          href={show.link}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full text-center rounded-md px-4 py-2 font-display uppercase tracking-wide text-sm transition-colors ${
            show.soldOut
              ? "bg-ash-2 text-bone border border-smoke/40 hover:border-smoke"
              : isNeonOni
                ? "bg-gradient-to-r from-pink to-cyan text-void hover:opacity-90"
                : "bg-crimson text-bone hover:bg-crimson/85"
          }`}
        >
          {show.soldOut ? "Check Resale" : "Buy Tickets"}
        </a>

        <p className="font-mono text-[10px] text-smoke uppercase tracking-wide">{show.platform}</p>
      </div>
    </div>
  );
}
