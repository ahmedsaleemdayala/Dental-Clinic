export type FaqTopic = "booking" | "visits" | "services" | "payment";

export interface FaqItem {
  id: string;
  topic: FaqTopic;
  question: string;
  answer: string;
}

export const faqTopics: readonly { id: FaqTopic; label: string }[] = [
  { id: "booking", label: "Booking" },
  { id: "visits", label: "Visits" },
  { id: "services", label: "Services" },
  { id: "payment", label: "Prices and payment" },
];

export const faqs: readonly FaqItem[] = [
  {
    id: "how-to-request",
    topic: "booking",
    question: "How do I request an appointment?",
    answer:
      "Fill in the appointment form and choose Continue in WhatsApp. WhatsApp opens with your message ready. Check it, then press send.",
  },
  {
    id: "when-confirmed",
    topic: "booking",
    question: "When is my appointment confirmed?",
    answer:
      "Only when the clinic replies to your WhatsApp message. Sending the message is a request, not a booking.",
  },
  {
    id: "same-day",
    topic: "booking",
    question: "Can I ask for an appointment today?",
    answer:
      "The form accepts dates from the next open day. For anything sooner, contact the clinic directly on WhatsApp.",
  },
  {
    id: "stored-details",
    topic: "booking",
    question: "Does this website keep my details?",
    answer:
      "No. The form prepares a message in your browser and does not save it. Once you continue, your details are handled by WhatsApp.",
  },
  {
    id: "first-visit",
    topic: "visits",
    question: "What usually happens at a first visit?",
    answer:
      "A first visit generally includes a conversation about your dental history, an examination, and time to discuss options. X-rays are sometimes needed.",
  },
  {
    id: "what-to-bring",
    topic: "visits",
    question: "What is useful to bring?",
    answer:
      "Bring a list of any medicines you take, details of allergies, and recent dental X-rays if you have them.",
  },
  {
    id: "choose-service",
    topic: "services",
    question: "What if I do not know which service I need?",
    answer:
      "Choose Not sure in the form and add a short note. A checkup is the usual starting point.",
  },
  {
    id: "suitable-treatment",
    topic: "services",
    question: "Can the website tell me which treatment is right for me?",
    answer:
      "No. The service pages give general information only. A dentist needs to examine you before recommending a treatment.",
  },
  {
    id: "prices-real",
    topic: "payment",
    question: "Are the prices on this website real?",
    answer:
      "No. They are samples in Pakistani rupees that show how a price list could look. A real clinic would confirm the cost after an assessment.",
  },
  {
    id: "pay-online",
    topic: "payment",
    question: "Can I pay on this website?",
    answer:
      "No. The website does not take payments or ask for card details.",
  },
];
