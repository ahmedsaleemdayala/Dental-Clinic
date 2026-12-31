import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/data/services";

interface ServiceCardProps {
  service: Service;
  headingLevel?: "h2" | "h3";
}

export function ServiceCard({
  service,
  headingLevel: Heading = "h2",
}: ServiceCardProps) {
  return (
    <article className="relative flex h-full flex-col rounded-card border border-line bg-canvas p-6 transition-colors hover:border-brand">
      <Image src={service.image.src} alt={service.image.alt} width={88} height={88} />
      <Heading className="mt-4 text-xl font-semibold">
        <Link
          href={`/services/${service.slug}`}
          className="underline-offset-4 after:absolute after:inset-0 after:rounded-card hover:underline"
        >
          {service.name}
        </Link>
      </Heading>
      <p className="mt-2 text-muted">{service.summary}</p>
    </article>
  );
}
