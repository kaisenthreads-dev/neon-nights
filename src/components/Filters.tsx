import type { Currency } from "../types";

const CURRENCIES: Currency[] = ["JPY", "GBP", "USD", "EUR", "AUD"];

type FiltersProps = {
  city: string;
  onCityChange: (value: string) => void;
  cities: string[];
  currency: Currency;
  onCurrencyChange: (value: Currency) => void;
  doorOnly: boolean;
  onDoorOnlyChange: (value: boolean) => void;
  savedOnly: boolean;
  onSavedOnlyChange: (value: boolean) => void;
};

const selectClasses =
  "rounded-md border border-ash-2 bg-ash px-3 py-2 font-mono text-sm text-bone focus:outline-none focus:border-pink cursor-pointer";

export function Filters({
  city,
  onCityChange,
  cities,
  currency,
  onCurrencyChange,
  doorOnly,
  onDoorOnlyChange,
  savedOnly,
  onSavedOnlyChange,
}: FiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <select value={city} onChange={(e) => onCityChange(e.target.value)} className={selectClasses}>
        <option value="">All Cities</option>
        {cities.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <select
        value={currency}
        onChange={(e) => onCurrencyChange(e.target.value as Currency)}
        className={selectClasses}
      >
        {CURRENCIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={() => onDoorOnlyChange(!doorOnly)}
        className={`rounded-md border px-3 py-2 font-mono text-sm uppercase tracking-wide transition-colors cursor-pointer ${
          doorOnly
            ? "border-cyan bg-cyan/15 text-cyan"
            : "border-ash-2 bg-ash text-smoke hover:text-bone"
        }`}
      >
        Door tickets only
      </button>

      <button
        type="button"
        onClick={() => onSavedOnlyChange(!savedOnly)}
        className={`rounded-md border px-3 py-2 font-mono text-sm uppercase tracking-wide transition-colors cursor-pointer ${
          savedOnly
            ? "border-pink bg-pink/15 text-pink"
            : "border-ash-2 bg-ash text-smoke hover:text-bone"
        }`}
      >
        ★ Saved
      </button>
    </div>
  );
}
