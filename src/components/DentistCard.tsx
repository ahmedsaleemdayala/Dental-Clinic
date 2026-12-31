import Image from "next/image";
import { SampleBadge } from "@/components/ui/SampleBadge";
import type { DentistProfile } from "@/data/dentists";

interface DentistCardProps {
  dentist: DentistProfile;
}

export function DentistCard({ dentist }: DentistCardProps) {
  return (
    <article className="flex h-full flex-col items-start rounded-card border border-line p-6">
      <Image src="/images/dentist-placeholder.svg" alt="" width={160} height={160} />
      <div className="mt-5">
        <SampleBadge label="Placeholder profile" />
      </div>
      <h2 className="mt-3 text-xl font-semibold">{dentist.placeholderName}</h2>
      <p className="mt-1 text-muted">{dentist.role}</p>
    </article>
  );
}
