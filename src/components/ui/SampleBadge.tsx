interface SampleBadgeProps {
  label?: string;
}

export function SampleBadge({ label = "Sample" }: SampleBadgeProps) {
  return (
    <span className="inline-block rounded-md bg-sample px-2 py-0.5 text-sm font-semibold whitespace-nowrap text-sample-ink">
      {label}
    </span>
  );
}
