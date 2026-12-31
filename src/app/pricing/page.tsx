import type { Metadata } from "next";
import Link from "next/link";
import { BookingCallout } from "@/components/BookingCallout";
import { Container } from "@/components/ui/Container";
import { Notice } from "@/components/ui/Notice";
import { PageHeader } from "@/components/ui/PageHeader";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { services } from "@/data/services";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "Sample Prices",
  description:
    "Sample prices in Pakistani rupees for six dental services. These are examples for a fictional clinic, not real quotes.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        title="Sample prices"
        intro="An example of how the clinic could list its prices, in Pakistani rupees (PKR)."
      />
      <Container className="py-12 sm:py-16">
        <Notice title="These are sample prices, not real quotes" tone="sample">
          <p>
            BrightSmile Dental is fictional. A real clinic would confirm the cost
            after an assessment.
          </p>
        </Notice>
        <table className="mt-8 w-full text-left">
          <caption className="sr-only">Sample prices for each service</caption>
          <thead>
            <tr className="border-b-2 border-brand">
              <th scope="col" className="py-3 pr-4 font-semibold">
                Service
              </th>
              <th scope="col" className="py-3 font-semibold">
                Sample price
              </th>
            </tr>
          </thead>
          <tbody>
            {services.map(({ slug, name, samplePrice }) => (
              <tr key={slug} className="border-b border-line align-top">
                <th scope="row" className="py-4 pr-4 font-normal">
                  <Link
                    href={`/services/${slug}`}
                    className="inline-flex min-h-11 items-center text-lg font-semibold text-brand underline underline-offset-4 hover:text-brand-dark"
                  >
                    {name}
                  </Link>
                  {samplePrice.note && (
                    <span className="block text-muted">{samplePrice.note}</span>
                  )}
                </th>
                <td className="py-4">
                  <span className="flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-lg font-semibold tabular-nums">
                      {formatPrice(samplePrice)}
                    </span>
                    <SampleBadge />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Container>
      <BookingCallout />
    </>
  );
}
