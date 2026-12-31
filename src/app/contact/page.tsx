import type { Metadata } from "next";
import { Suspense } from "react";
import { AppointmentForm } from "@/components/AppointmentForm";
import { ContactDetails } from "@/components/ContactDetails";
import { HoursTable } from "@/components/HoursTable";
import { Container } from "@/components/ui/Container";
import { Notice } from "@/components/ui/Notice";
import { PageHeader } from "@/components/ui/PageHeader";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { directWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact and Appointment",
  description:
    "Request a dental appointment by preparing a WhatsApp message, and see sample clinic hours and contact details for BrightSmile Dental.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const whatsappLink = directWhatsAppLink();

  return (
    <>
      <PageHeader
        title="Contact and appointment"
        intro="Tell us what you need and when suits you. Your details go into a WhatsApp message that you check and send yourself."
      />
      <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[3fr_2fr]">
        <section id="appointment" aria-labelledby="appointment-heading">
          <h2 id="appointment-heading" className="text-3xl font-bold">
            Request an appointment
          </h2>
          <div className="mt-6">
            <Notice title="This is a demonstration" tone="sample">
              <p>
                BrightSmile Dental is a fictional clinic and cannot provide care.
                If you need a dentist, contact a real clinic near you.
              </p>
            </Notice>
          </div>
          <div className="mt-8">
            <noscript>
              <style>{`.form-loading { display: none; }`}</style>
              <p>
                The appointment form needs JavaScript, which is turned off in
                your browser.{" "}
                {whatsappLink ? (
                  <a href={whatsappLink} className="text-brand underline">
                    Message the clinic on WhatsApp instead.
                  </a>
                ) : (
                  "Please use the contact details on this page instead."
                )}
              </p>
            </noscript>
            <Suspense
              fallback={
                <p className="form-loading min-h-[48rem] text-muted">
                  Loading the appointment form.
                </p>
              }
            >
              <AppointmentForm />
            </Suspense>
          </div>
        </section>
        <div className="space-y-10">
          <section aria-labelledby="hours-heading">
            <h2
              id="hours-heading"
              className="flex flex-wrap items-center gap-3 text-2xl font-bold"
            >
              Clinic hours <SampleBadge />
            </h2>
            <div className="mt-4">
              <HoursTable />
            </div>
          </section>
          <section aria-labelledby="contact-heading">
            <h2 id="contact-heading" className="text-2xl font-bold">
              Contact details
            </h2>
            <div className="mt-4">
              <ContactDetails />
            </div>
          </section>
          <section aria-labelledby="location-heading">
            <h2 id="location-heading" className="text-2xl font-bold">
              Find us
            </h2>
            <div className="mt-4 flex min-h-48 flex-col items-center justify-center gap-3 rounded-card border-2 border-dashed border-field p-6 text-center">
              <SampleBadge label="Placeholder" />
              <p className="text-muted">
                A map and directions will go here once the clinic has an address.
              </p>
            </div>
          </section>
        </div>
      </Container>
    </>
  );
}
