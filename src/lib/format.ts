import type { SamplePrice } from "@/data/services";

const numberFormat = new Intl.NumberFormat("en-US");

export function formatPrice({ min, max }: SamplePrice): string {
  const from = `PKR ${numberFormat.format(min)}`;
  return max ? `${from} to ${numberFormat.format(max)}` : from;
}

/** Formats a date as, for example, "Monday, 4 January 2027". */
export function formatLongDate(date: Date): string {
  const weekday = date.toLocaleDateString("en-GB", { weekday: "long" });
  const month = date.toLocaleDateString("en-GB", { month: "long" });
  return `${weekday}, ${date.getDate()} ${month} ${date.getFullYear()}`;
}
