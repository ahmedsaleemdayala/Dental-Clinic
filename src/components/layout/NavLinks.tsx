"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNavigation } from "@/data/navigation";

interface NavLinksProps {
  listClassName: string;
  linkClassName: string;
  onSelect?: () => void;
}

export function NavLinks({
  listClassName,
  linkClassName,
  onSelect,
}: NavLinksProps) {
  const pathname = usePathname();

  return (
    <ul className={listClassName}>
      {mainNavigation.map(({ href, label }) => {
        const isCurrentPage = pathname === href;
        const isCurrentSection = href !== "/" && pathname.startsWith(`${href}/`);
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onSelect}
              aria-current={isCurrentPage ? "page" : isCurrentSection || undefined}
              className={`flex min-h-11 items-center font-medium underline-offset-8 hover:text-brand aria-[current]:font-semibold aria-[current]:text-brand aria-[current]:underline aria-[current]:decoration-2 ${linkClassName}`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
