interface StatBlockProps {
  label: string;
  value: string;
}

export function StatBlock({ label, value }: StatBlockProps) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-2xl font-bold text-navy md:text-3xl">{value}</span>
      <span className="text-xs font-medium tracking-wider text-foreground/70 uppercase">
        {label}
      </span>
    </div>
  );
}
