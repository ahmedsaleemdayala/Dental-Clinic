import type { Metadata } from "next";
import { BookingCallout } from "@/components/BookingCallout";
import { ServiceCard } from "@/components/ServiceCard";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Compare six dental services: checkup, cleaning, whitening, braces, implants and root canal treatment.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our services"
        intro="Open a service to see what it is, when people consider it and what a visit generally involves."
      />
      <Container className="py-12 sm:py-16">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.slug}>
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>
      </Container>
      <BookingCallout
        title="Not sure which service you need?"
        text="Choose Not sure in the appointment form and describe what you would like help with."
      />
    </>
  );
}
