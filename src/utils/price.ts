import type { Currency, Show } from "../types";
import { formatPrice } from "./currency";

export function getPriceLines(show: Show, currency: Currency): string[] {
  if (show.priceMax != null && show.priceAdv != null) {
    return [`${formatPrice(show.priceAdv, currency)}–${formatPrice(show.priceMax, currency)}`];
  }

  const lines: string[] = [];
  if (show.priceAdv != null) lines.push(`ADV ${formatPrice(show.priceAdv, currency)}`);
  if (show.priceDoor != null) lines.push(`DOOR ${formatPrice(show.priceDoor, currency)}`);
  if (lines.length === 0) lines.push("Price TBA");
  return lines;
}

export function getDoorBadge(door: Show["door"]): { label: string; className: string } {
  if (door === true) {
    return { label: "Door Available", className: "bg-cyan/15 text-cyan border-cyan/40" };
  }
  if (door === "unknown") {
    return { label: "Door Unconfirmed", className: "bg-amber-500/10 text-amber-400 border-amber-500/30" };
  }
  return { label: "Advance Only", className: "bg-smoke/10 text-smoke border-smoke/30" };
}
