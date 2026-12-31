/** A stock photo. It never shows the clinic's own staff, patients or rooms. */
export interface StockPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const photos = {
  examination: {
    src: "/images/photos/dentist-examining-patient.jpg",
    alt: "A dentist in blue gloves examines a patient's teeth with a mirror and probe.",
    width: 1600,
    height: 1067,
  },
  explanation: {
    src: "/images/photos/dentist-explaining-xray.jpg",
    alt: "A dentist points to a dental X-ray on a screen while a patient looks on.",
    width: 1600,
    height: 1200,
  },
  checkup: {
    src: "/images/photos/dental-checkup.jpg",
    alt: "A dentist wearing a mask, cap and gloves adjusts a lamp above a seated patient.",
    width: 1600,
    height: 1067,
  },
  procedure: {
    src: "/images/photos/dental-procedure.jpg",
    alt: "Close view of gloved hands using a mirror and a hooked dental tool in a patient's mouth.",
    width: 1600,
    height: 1200,
  },
} as const satisfies Record<string, StockPhoto>;
