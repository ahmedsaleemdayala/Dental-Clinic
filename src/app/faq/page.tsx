import type { Metadata } from "next";
import { BookingCallout } from "@/components/BookingCallout";
import { FaqList } from "@/components/FaqList";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { faqs, faqTopics } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about requesting an appointment, visits, services, sample prices and payment.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        title="Frequently asked questions"
        intro="Select a question to see its answer."
      />
      <Container className="max-w-4xl space-y-12 py-12 sm:py-16">
        {faqTopics.map(({ id, label }) => (
          <section key={id} aria-labelledby={`topic-${id}`}>
            <h2 id={`topic-${id}`} className="mb-4 text-2xl font-bold">
              {label}
            </h2>
            <FaqList items={faqs.filter(({ topic }) => topic === id)} />
          </section>
        ))}
      </Container>
      <BookingCallout />
    </>
  );
}
