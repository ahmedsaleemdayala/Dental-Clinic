import Link from "next/link";
import { ContactDetails } from "@/components/ContactDetails";
import { HoursTable } from "@/components/HoursTable";
import { Container } from "@/components/ui/Container";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { clinic } from "@/data/clinic";
import { mainNavigation } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas py-12">
      <Container className="grid gap-10 md:grid-cols-3">
        <nav aria-label="Footer">
          <h2 className="text-lg font-semibold">Pages</h2>
          <ul className="mt-2">
            {mainNavigation.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex min-h-11 items-center text-muted underline-offset-4 hover:text-brand hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-lg font-semibold">Contact</h2>
          <div className="mt-3">
            <ContactDetails />
          </div>
        </div>
        <div>
          <h2 className="flex flex-wrap items-center gap-2 text-lg font-semibold">
            Clinic hours <SampleBadge />
          </h2>
          <div className="mt-3">
            <HoursTable />
          </div>
        </div>
      </Container>
      <Container className="mt-10">
        <p className="border-t border-line pt-6 text-muted">
          {clinic.name} is a fictional clinic created for demonstration. It does
          not provide dental care.
        </p>
      </Container>
    </footer>
  );
}
