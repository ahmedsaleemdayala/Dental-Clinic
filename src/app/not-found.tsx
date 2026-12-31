import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { bookingHref } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "This page does not exist on the BrightSmile Dental website.",
};

export default function NotFound() {
  return (
    <Container className="py-20 sm:py-28">
      <p className="text-lg font-semibold text-brand">Error 404</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
        We could not find that page
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        The address may be mistyped, or the page may have moved. Try one of these
        instead.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Go to Home</ButtonLink>
        <ButtonLink href="/services" variant="secondary">
          See services
        </ButtonLink>
        <ButtonLink href={bookingHref()} variant="secondary">
          Book appointment
        </ButtonLink>
      </div>
    </Container>
  );
}
