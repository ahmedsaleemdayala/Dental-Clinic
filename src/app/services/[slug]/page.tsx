import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingCallout } from "@/components/BookingCallout";
import { StockPhotoFigure } from "@/components/StockPhotoFigure";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Notice } from "@/components/ui/Notice";
import { PageHeader } from "@/components/ui/PageHeader";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { bookingHref } from "@/data/navigation";
import { getService, services } from "@/data/services";
import { formatPrice } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) notFound();

  return {
    title: service.name,
    description: `${service.summary} See what a visit involves and a sample price.`,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  return (
    <>
      <PageHeader title={service.name} intro={service.summary}>
        <ButtonLink href={bookingHref(service.slug)} className="mt-8">
          Book appointment
        </ButtonLink>
      </PageHeader>
      <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-10">
          {service.photo && (
            <StockPhotoFigure
              photo={service.photo}
              sizes="(min-width: 1152px) 694px, (min-width: 1024px) 60vw, 92vw"
              preload
            />
          )}
          <section>
            <h2 className="text-2xl font-bold">What it is</h2>
            {service.description.map((paragraph) => (
              <p key={paragraph} className="mt-3 max-w-prose">
                {paragraph}
              </p>
            ))}
          </section>
          <section>
            <h2 className="text-2xl font-bold">When people consider it</h2>
            <ul className="mt-3 max-w-prose list-disc space-y-2 pl-6 marker:text-brand">
              {service.whenConsidered.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-bold">What a visit generally involves</h2>
            <ol className="mt-3 max-w-prose list-decimal space-y-2 pl-6 marker:font-semibold marker:text-brand">
              {service.whatToExpect.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
          <Notice title="General information only">
            <p>
              This page does not replace professional advice. A dentist needs to
              assess you before recommending any treatment.
            </p>
          </Notice>
        </div>
        <div className="space-y-6">
          {!service.photo && (
            <Image
              src={service.image.src}
              alt={service.image.alt}
              width={200}
              height={200}
              loading="eager"
            />
          )}
          <section className="rounded-card border border-line p-6">
            <h2 className="flex flex-wrap items-center gap-2 text-xl font-semibold">
              Price <SampleBadge />
            </h2>
            <p className="mt-2 text-2xl font-bold">
              {formatPrice(service.samplePrice)}
            </p>
            {service.samplePrice.note && (
              <p className="mt-1 text-muted">{service.samplePrice.note}</p>
            )}
            <Link
              href="/pricing"
              className="mt-3 inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4 hover:text-brand-dark"
            >
              See all sample prices
            </Link>
          </section>
          <Link
            href="/services"
            className="inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4 hover:text-brand-dark"
          >
            Back to all services
          </Link>
        </div>
      </Container>
      <BookingCallout
        title={`Request an appointment: ${service.name}`}
        text="The form opens with this service selected. You can still change it."
        serviceSlug={service.slug}
      />
    </>
  );
}
