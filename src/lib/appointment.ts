import { clinic, type TimePeriod, type Weekday } from "@/data/clinic";
import { isServiceSlug, type ServiceSlug } from "@/data/services";

export const NOTE_MAX_LENGTH = 500;
export const NAME_MAX_LENGTH = 80;
const NAME_MIN_LENGTH = 2;

export type ServiceChoice = ServiceSlug | "not-sure";

export interface AppointmentValues {
  name: string;
  service: string;
  date: string;
  period: string;
  note: string;
}

export interface AppointmentRequest {
  name: string;
  service: ServiceChoice;
  date: Date;
  period: TimePeriod;
  note: string;
}

export type AppointmentErrors = Partial<Record<keyof AppointmentValues, string>>;

export type ValidationResult =
  | { ok: true; request: AppointmentRequest }
  | { ok: false; errors: AppointmentErrors };

// Matches the order of Date.getDay().
const weekdayByIndex: readonly Weekday[] = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

/** Reads a YYYY-MM-DD value as a local date. Returns null if it is not a real date. */
export function parseIsoDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;

  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(year, month - 1, day);
  const isReal =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;
  return isReal ? date : null;
}

export function toIsoDate(date: Date): string {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getPeriods(date: Date): readonly TimePeriod[] {
  return clinic.hours[weekdayByIndex[date.getDay()]]?.periods ?? [];
}

/** The first open day after today. */
export function getEarliestDate(today: Date): Date {
  for (let offset = 1; offset <= 7; offset += 1) {
    const date = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + offset,
    );
    if (getPeriods(date).length > 0) return date;
  }
  throw new Error("The clinic must be open on at least one day of the week.");
}

function isAfterToday(date: Date, today: Date): boolean {
  return (
    date >= new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1)
  );
}

function getDateError(date: Date | null, today: Date): string | undefined {
  if (!date) return "Choose a preferred date.";
  if (!isAfterToday(date, today)) {
    return "Choose a date after today. For anything sooner, contact the clinic directly.";
  }
  if (getPeriods(date).length === 0) {
    const weekday = date.toLocaleDateString("en-GB", { weekday: "long" });
    return `The clinic is closed on ${weekday}s. Choose another day.`;
  }
  return undefined;
}

export function validateAppointment(
  values: AppointmentValues,
  today: Date,
): ValidationResult {
  const errors: AppointmentErrors = {};
  const name = values.name.trim();
  const note = values.note.trim();
  const { service } = values;
  const date = parseIsoDate(values.date);
  const offeredPeriods = date ? getPeriods(date) : [];
  const period = (["morning", "afternoon"] as const).find(
    (option) => option === values.period,
  );

  if (name.length < NAME_MIN_LENGTH) {
    errors.name = "Enter your name, using at least 2 characters.";
  } else if (name.length > NAME_MAX_LENGTH) {
    errors.name = `Use no more than ${NAME_MAX_LENGTH} characters for your name.`;
  }

  const isKnownService = isServiceSlug(service) || service === "not-sure";
  if (!isKnownService) {
    errors.service = "Choose a service, or choose Not sure.";
  }

  const dateError = getDateError(date, today);
  if (dateError) errors.date = dateError;

  if (!period) {
    errors.period = "Choose a preferred time.";
  } else if (offeredPeriods.length > 0 && !offeredPeriods.includes(period)) {
    errors.period = "The clinic is not open at this time on the chosen date.";
  }

  if (note.length > NOTE_MAX_LENGTH) {
    errors.note = `Use no more than ${NOTE_MAX_LENGTH} characters for the note.`;
  }

  if (Object.keys(errors).length > 0 || !date || !period || !isKnownService) {
    return { ok: false, errors };
  }
  return { ok: true, request: { name, service, date, period, note } };
}
