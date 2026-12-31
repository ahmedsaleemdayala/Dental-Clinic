export interface NavItem {
  label: string;
  href: string;
}

export const mainNavigation: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Dentists", href: "/dentists" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

/** Address of the appointment form, optionally with a service already selected. */
export function bookingHref(serviceSlug?: string): string {
  return serviceSlug
    ? `/contact?service=${serviceSlug}#appointment`
    : "/contact#appointment";
}
