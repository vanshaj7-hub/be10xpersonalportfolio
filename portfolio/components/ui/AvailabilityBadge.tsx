interface AvailabilityBadgeProps {
  text: string;
}

export function AvailabilityBadge({ text }: AvailabilityBadgeProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal-light/80 px-4 py-1.5 text-xs font-semibold tracking-wide text-teal uppercase">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" aria-hidden="true" />
      {text}
    </span>
  );
}
