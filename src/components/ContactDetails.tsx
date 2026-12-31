import { SampleBadge } from "@/components/ui/SampleBadge";
import { clinic, type ContactDetail } from "@/data/clinic";
import { directWhatsAppLink } from "@/lib/whatsapp";

const details: readonly { term: string; detail: ContactDetail }[] = [
  { term: "Phone", detail: clinic.phone },
  { term: "Email", detail: clinic.email },
  { term: "Location", detail: clinic.location },
];

export function ContactDetails() {
  const whatsappLink = directWhatsAppLink();

  return (
    <dl className="space-y-3">
      {whatsappLink && (
        <div>
          <dt className="font-medium">WhatsApp</dt>
          <dd>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4 hover:text-brand-dark"
            >
              Message on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </dd>
        </div>
      )}
      {details.map(({ term, detail }) => (
        <div key={term}>
          <dt className="font-medium">{term}</dt>
          <dd className="flex flex-wrap items-center gap-2 text-muted">
            {detail.label}
            {detail.isPlaceholder && <SampleBadge label="Placeholder" />}
          </dd>
        </div>
      ))}
    </dl>
  );
}
