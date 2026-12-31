import type { Metadata } from "next";
import { BookingCallout } from "@/components/BookingCallout";
import { StockPhotoFigure } from "@/components/StockPhotoFigure";
import { Container } from "@/components/ui/Container";
import { Notice } from "@/components/ui/Notice";
import { PageHeader } from "@/components/ui/PageHeader";
import { photos } from "@/data/photos";

export const metadata: Metadata = {
  title: "About",
  description:
    "Read about the approach behind BrightSmile Dental, a fictional clinic: clear information, respect for your choices and simple contact.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Plain language first",
    text: "Each service is described in everyday words, so you can arrive with better questions.",
  },
  {
    title: "Your decision",
    text: "A visit should leave you with your options, their costs and time to think. Nothing here pushes you towards a treatment.",
  },
  {
    title: "Only the details we need",
    text: "The appointment form asks for a name, a service, a day and a time. The website does not store them.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About BrightSmile Dental"
        intro="A dental clinic website built around one idea: you should understand a visit before you ask for one."
      />
      <Container className="py-12 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <StockPhotoFigure
            photo={photos.explanation}
            sizes="(min-width: 1152px) 524px, (min-width: 1024px) 46vw, 92vw"
          />
          <div>
            <h2 className="text-3xl font-bold">Our approach</h2>
            <div className="mt-6 space-y-6">
              {principles.map(({ title, text }) => (
                <section key={title}>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-1 text-muted">{text}</p>
                </section>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 max-w-3xl">
          <Notice title="BrightSmile Dental is fictional" tone="sample">
            <p>
              The clinic, its hours, prices and dentist profiles are samples made
              for this demonstration. There is no real clinic history to share.
            </p>
          </Notice>
        </div>
      </Container>
      <BookingCallout />
    </>
  );
}
