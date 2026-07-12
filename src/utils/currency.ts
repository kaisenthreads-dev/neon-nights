import type { Currency } from "../types";

// Illustrative approximate rates only — NOT live. For display purposes so
// foreign visitors get a rough sense of cost; always pay in JPY at the venue.
export const JPY_RATES: Record<Currency, number> = {
  JPY: 1,
  GBP: 0.0051,
  USD: 0.0067,
  EUR: 0.0059,
  AUD: 0.0102,
};

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  JPY: "¥",
  GBP: "£",
  USD: "$",
  EUR: "€",
  AUD: "A$",
};

export function convertFromJPY(amountJpy: number, currency: Currency): number {
  return amountJpy * JPY_RATES[currency];
}

export function formatPrice(amountJpy: number, currency: Currency): string {
  const symbol = CURRENCY_SYMBOLS[currency];
  const converted = convertFromJPY(amountJpy, currency);
  const value = currency === "JPY" ? Math.round(converted).toLocaleString("en-US") : converted.toFixed(2);
  return `${symbol}${value}`;
}
