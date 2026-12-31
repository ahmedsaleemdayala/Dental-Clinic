import { photos, type StockPhoto } from "./photos";

export const serviceSlugs = [
  "checkup",
  "cleaning",
  "whitening",
  "braces",
  "implants",
  "root-canal",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export interface SamplePrice {
  /** Whole Pakistani rupees. */
  min: number;
  max?: number;
  note?: string;
}

export interface Service {
  slug: ServiceSlug;
  name: string;
  summary: string;
  description: readonly string[];
  whenConsidered: readonly string[];
  whatToExpect: readonly string[];
  samplePrice: SamplePrice;
  /** Illustration used on service cards. */
  image: { src: string; alt: string };
  /** Shown on the service page instead of the illustration. */
  photo?: StockPhoto;
  featured: boolean;
}

export const services: readonly Service[] = [
  {
    slug: "checkup",
    name: "Dental Checkup",
    summary:
      "A routine look at your teeth and gums, with time to ask questions and talk through next steps.",
    description: [
      "A checkup is a general examination of the mouth. The dentist looks at the teeth, gums and existing dental work, and asks about anything you have noticed.",
      "It is also the usual starting point when you are not sure which service you need.",
    ],
    whenConsidered: [
      "You are due for a routine visit",
      "You have noticed a change in your teeth or gums",
      "You are not sure which service to choose",
    ],
    whatToExpect: [
      "A short conversation about your dental history and any concerns",
      "An examination of your teeth and gums, sometimes with X-rays",
      "An explanation of what was found and what your options are",
    ],
    samplePrice: { min: 2000, note: "X-rays priced separately" },
    image: { src: "/images/services/checkup.svg", alt: "" },
    photo: photos.checkup,
    featured: true,
  },
  {
    slug: "cleaning",
    name: "Teeth Cleaning",
    summary:
      "Removal of plaque and hardened tartar that everyday brushing leaves behind.",
    description: [
      "A professional cleaning removes build-up from the surfaces of the teeth and along the gum line. Tartar is hardened plaque, and brushing at home does not remove it.",
      "A visit often includes advice on brushing and cleaning between the teeth.",
    ],
    whenConsidered: [
      "You can see or feel build-up on your teeth",
      "It has been some time since your last cleaning",
      "Your dentist has suggested it after a checkup",
    ],
    whatToExpect: [
      "A quick look at your teeth and gums",
      "Removal of plaque and tartar with dental instruments",
      "Polishing, followed by advice on care at home",
    ],
    samplePrice: { min: 5000, max: 8000 },
    image: { src: "/images/services/cleaning.svg", alt: "" },
    photo: photos.procedure,
    featured: true,
  },
  {
    slug: "whitening",
    name: "Teeth Whitening",
    summary:
      "A cosmetic treatment intended to lighten the shade of natural teeth.",
    description: [
      "Whitening uses a bleaching gel to lighten the colour of natural teeth. The change in shade varies from person to person and is not permanent.",
      "It does not change the colour of crowns, veneers or fillings, so a dentist will usually look at your teeth first.",
    ],
    whenConsidered: [
      "You would like to discuss a lighter tooth shade",
      "You have surface or age-related discolouration",
      "You want to know whether whitening is suitable for you",
    ],
    whatToExpect: [
      "An assessment of your teeth, gums and existing dental work",
      "A discussion of the options and possible sensitivity",
      "Treatment at the clinic, or instructions for use at home",
    ],
    samplePrice: { min: 20000, max: 35000 },
    image: { src: "/images/services/whitening.svg", alt: "" },
    featured: true,
  },
  {
    slug: "braces",
    name: "Braces",
    summary:
      "Orthodontic treatment that moves teeth gradually with brackets and wires.",
    description: [
      "Braces apply light, steady pressure to move teeth over time. Brackets are fixed to the teeth and joined by a wire, which is adjusted at regular visits.",
      "Treatment length depends on the individual. A retainer is generally worn afterwards to help hold the new position.",
    ],
    whenConsidered: [
      "Your teeth are crowded, spaced or uneven",
      "Your upper and lower teeth do not meet comfortably",
      "A dentist has suggested an orthodontic assessment",
    ],
    whatToExpect: [
      "An assessment with photos, X-rays or a scan of your teeth",
      "A treatment plan covering the type of braces, visits and costs",
      "Fitting, followed by regular adjustment visits",
    ],
    samplePrice: {
      min: 120000,
      max: 250000,
      note: "Full course; depends on the type of braces",
    },
    image: { src: "/images/services/braces.svg", alt: "" },
    featured: false,
  },
  {
    slug: "implants",
    name: "Dental Implants",
    summary:
      "A post placed in the jaw that supports a replacement tooth.",
    description: [
      "An implant is a small post that is placed in the jawbone and, after a healing period, supports a crown, bridge or denture.",
      "Treatment takes place in stages over several months. It is not suitable for everyone, so a full assessment comes first.",
    ],
    whenConsidered: [
      "You have one or more missing teeth",
      "You want to compare the options for replacing a tooth",
      "Your dentist has suggested discussing implants",
    ],
    whatToExpect: [
      "An assessment of your teeth, gums, jawbone and general health",
      "A procedure to place the implant, followed by healing time",
      "Later visits to fit the replacement tooth",
    ],
    samplePrice: {
      min: 100000,
      max: 180000,
      note: "For one implant",
    },
    image: { src: "/images/services/implants.svg", alt: "" },
    featured: false,
  },
  {
    slug: "root-canal",
    name: "Root Canal Treatment",
    summary:
      "Treatment for infected or damaged tissue inside a tooth.",
    description: [
      "A root canal treatment removes infected or damaged tissue from inside a tooth. The space is then cleaned, filled and sealed.",
      "The tooth usually needs a filling or crown afterwards. A dentist will explain whether this treatment or another option is appropriate.",
    ],
    whenConsidered: [
      "You have lasting tooth pain or sensitivity",
      "A tooth is deeply decayed, cracked or injured",
      "Your dentist has found a problem inside a tooth",
    ],
    whatToExpect: [
      "An examination and X-ray of the tooth",
      "Local anaesthetic, then cleaning and filling of the inside of the tooth",
      "A filling or crown, sometimes at a later visit",
    ],
    samplePrice: {
      min: 15000,
      max: 30000,
      note: "For one tooth; crown priced separately",
    },
    image: { src: "/images/services/root-canal.svg", alt: "" },
    featured: false,
  },
];

export function isServiceSlug(value: unknown): value is ServiceSlug {
  return serviceSlugs.some((slug) => slug === value);
}

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
