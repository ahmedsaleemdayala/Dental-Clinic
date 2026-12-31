import type { Metadata } from "next";
import { BookingCallout } from "@/components/BookingCallout";
import { ServiceCard } from "@/components/ServiceCard";
import { StockPhotoFigure } from "@/components/StockPhotoFigure";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { clinic } from "@/data/clinic";
import { bookingHref } from "@/data/navigation";
import { photos } from "@/data/photos";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: { absolute: clinic.name },
  description:
    "Find the dental service you need at BrightSmile Dental, a fictional clinic, and request an appointment through WhatsApp.",
  alternates: { canonical: "/" },
};

const bookingSteps = [
  {
    title: "Choose a service",
    text: "Read what each one involves, or choose Not sure and explain in a note.",
  },
  {
    title: "Pick a day and time",
    text: "Select a day the clinic is open, then morning or afternoon.",
  },
  {
    title: "Send it on WhatsApp",
    text: "Check the prepared message and press send. The clinic replies to confirm.",
  },
];

export default function HomePage() {
  const featuredServices = services.filter(({ featured }) => featured);

  return (
    <>
      <section className="bg-mist">
        <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Dental care, explained clearly
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              Find the service you need, see what a visit involves, and request
              an appointment in a WhatsApp message.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={bookingHref()}>Book appointment</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                See all services
              </ButtonLink>
            </div>
          </div>
          <StockPhotoFigure
            photo={photos.examination}
            sizes="(min-width: 1152px) 524px, (min-width: 1024px) 46vw, 92vw"
            preload
          />
        </Container>
      </section>

      <section aria-labelledby="services-heading" className="py-14 sm:py-20">
        <Container>
          <h2 id="services-heading" className="text-3xl font-bold">
            Services to start with
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredServices.map((service) => (
              <li key={service.slug}>
                <ServiceCard service={service} headingLevel="h3" />
              </li>
            ))}
          </ul>
          <ButtonLink href="/services" variant="secondary" className="mt-8">
            See all six services
          </ButtonLink>
        </Container>
      </section>

      <section aria-labelledby="steps-heading" className="pb-14 sm:pb-20">
        <Container>
          <h2 id="steps-heading" className="text-3xl font-bold">
            How to request an appointment
          </h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {bookingSteps.map(({ title, text }, index) => (
              <li key={title} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sun text-lg font-bold"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-1 text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <BookingCallout />
    </>
  );
}
