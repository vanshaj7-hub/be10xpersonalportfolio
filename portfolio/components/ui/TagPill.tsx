type TagVariant = "design" | "dev" | "default";

interface TagPillProps {
  label: string;
  variant?: TagVariant;
  index?: number;
}

const variantStyles: Record<TagVariant, string> = {
  design: "bg-teal-light text-teal",
  dev: "bg-slate-100 text-slate-600",
  default: "bg-teal-light text-teal",
};

export function TagPill({ label, variant = "default", index = 0 }: TagPillProps) {
  return (
    <span
      className={`inline-block rounded-md px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase transition-transform duration-200 hover:scale-105 ${variantStyles[variant]}`}
      style={{ transitionDelay: `${index * 30}ms` }}
    >
      {label}
    </span>
  );
}
