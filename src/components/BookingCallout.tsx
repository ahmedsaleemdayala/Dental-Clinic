import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { bookingHref } from "@/data/navigation";
import type { ServiceSlug } from "@/data/services";

interface BookingCalloutProps {
  title?: string;
  text?: string;
  serviceSlug?: ServiceSlug;
}

export function BookingCallout({
  title = "Ready to request an appointment?",
  text = "Choose a service, a day and a time. You can check the message in WhatsApp before you send it.",
  serviceSlug,
}: BookingCalloutProps) {
  return (
    <section className="bg-mist py-14">
      <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-bold">{title}</h2>
          <p className="mt-2 max-w-xl text-muted">{text}</p>
        </div>
        <ButtonLink href={bookingHref(serviceSlug)} className="shrink-0">
          Book appointment
        </ButtonLink>
      </Container>
    </section>
  );
}
