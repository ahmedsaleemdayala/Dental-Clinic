import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { bookingHref } from "@/data/navigation";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <Container className="flex min-h-18 items-center justify-between gap-3">
        <Link
          href="/"
          className="flex min-h-11 flex-col justify-center leading-tight"
        >
          <span className="text-xl font-bold tracking-tight text-brand">
            BrightSmile
          </span>{" "}
          <span className="text-sm font-medium text-muted">Dental</span>
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <NavLinks listClassName="flex gap-6" linkClassName="" />
        </nav>
        <div className="flex items-center gap-2">
          <ButtonLink href={bookingHref()} className="max-sm:px-5">
            Book<span className="max-sm:sr-only">&nbsp;appointment</span>
          </ButtonLink>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
