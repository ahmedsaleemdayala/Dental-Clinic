export type Weekday =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export type TimePeriod = "morning" | "afternoon";

export interface DayHours {
  open: string;
  close: string;
  periods: readonly TimePeriod[];
}

export interface ContactDetail {
  label: string;
  isPlaceholder: boolean;
}

export interface Clinic {
  name: string;
  /** Country code and number, digits only. Leave empty to open WhatsApp without a recipient. */
  whatsappNumber: string;
  phone: ContactDetail;
  email: ContactDetail;
  location: ContactDetail;
  hours: Readonly<Record<Weekday, DayHours | null>>;
}

const weekdayHours: DayHours = {
  open: "09:00",
  close: "18:00",
  periods: ["morning", "afternoon"],
};

export const clinic: Clinic = {
  name: "BrightSmile Dental",
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
  phone: { label: "Phone number to be added", isPlaceholder: true },
  email: { label: "Email address to be added", isPlaceholder: true },
  location: { label: "Clinic address to be added", isPlaceholder: true },
  hours: {
    monday: weekdayHours,
    tuesday: weekdayHours,
    wednesday: weekdayHours,
    thursday: weekdayHours,
    friday: weekdayHours,
    saturday: { open: "09:00", close: "13:00", periods: ["morning"] },
    sunday: null,
  },
};

export const weekdays: readonly { id: Weekday; label: string }[] = [
  { id: "monday", label: "Monday" },
  { id: "tuesday", label: "Tuesday" },
  { id: "wednesday", label: "Wednesday" },
  { id: "thursday", label: "Thursday" },
  { id: "friday", label: "Friday" },
  { id: "saturday", label: "Saturday" },
  { id: "sunday", label: "Sunday" },
];

export const timePeriodLabels: Readonly<Record<TimePeriod, string>> = {
  morning: "Morning",
  afternoon: "Afternoon",
};
