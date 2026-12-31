export interface DentistProfile {
  id: string;
  /** A label for the empty profile. Never an invented name. */
  placeholderName: string;
  role: string;
  isPlaceholder: true;
}

export const dentists: readonly DentistProfile[] = [
  {
    id: "dentist-1",
    placeholderName: "Dentist name 1",
    role: "General dentistry",
    isPlaceholder: true,
  },
  {
    id: "dentist-2",
    placeholderName: "Dentist name 2",
    role: "Orthodontics",
    isPlaceholder: true,
  },
  {
    id: "dentist-3",
    placeholderName: "Dentist name 3",
    role: "Implants and restorative dentistry",
    isPlaceholder: true,
  },
];
