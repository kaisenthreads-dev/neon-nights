export type Show = {
  id: number;
  venue: string;
  city: string;
  bands: string;
  genres: string[];
  date: string;
  day: string;
  time: string;
  priceAdv: number | null;
  priceDoor: number | null;
  priceMax?: number;
  door: true | false | "unknown" | "no";
  soldOut?: boolean;
  platform: string;
  link: string;
  venueWebsite: string;
  isNeonOni?: boolean;
  note?: string;
};

export type Currency = "JPY" | "GBP" | "USD" | "EUR" | "AUD";
