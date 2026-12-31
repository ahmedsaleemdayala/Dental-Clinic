import type { Metadata } from "next";
import { BookingCallout } from "@/components/BookingCallout";
import { DentistCard } from "@/components/DentistCard";
import { Container } from "@/components/ui/Container";
import { Notice } from "@/components/ui/Notice";
import { PageHeader } from "@/components/ui/PageHeader";
import { dentists } from "@/data/dentists";

export const metadata: Metadata = {
  title: "Dentists",
  description:
    "Placeholder dentist profiles for BrightSmile Dental, showing where a clinic would introduce its team.",
  alternates: { canonical: "/dentists" },
};

export default function DentistsPage() {
  return (
    <>
      <PageHeader
        title="Our dentists"
        intro="This page shows where the clinic would introduce its team."
      />
      <Container className="py-12 sm:py-16">
        <Notice title="These profiles are placeholders" tone="sample">
          <p>
            They do not describe real people. Names, photos and qualifications
            would be added by the clinic.
          </p>
        </Notice>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {dentists.map((dentist) => (
            <li key={dentist.id}>
              <DentistCard dentist={dentist} />
            </li>
          ))}
        </ul>
      </Container>
      <BookingCallout />
    </>
  );
}
