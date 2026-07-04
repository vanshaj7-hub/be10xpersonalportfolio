"use client";

import { Clock, MapPin } from "lucide-react";
import { AnimateIn } from "@/components/ui/AnimateIn";

interface InfoBoxProps {
  title: string;
  value: string;
  icon?: "clock" | "location";
  delay?: number;
}

const icons = {
  clock: Clock,
  location: MapPin,
};

export function InfoBox({ title, value, icon, delay = 0 }: InfoBoxProps) {
  const Icon = icon ? icons[icon] : null;

  return (
    <AnimateIn variant="fade-up" delay={delay} duration={550}>
      <div className="flex gap-3 rounded-xl bg-card p-4">
        {Icon && (
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-light text-teal">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </div>
        )}
        <div>
          <p className="text-xs font-bold tracking-wider text-navy uppercase">
            {title}
          </p>
          <p className="mt-1 text-sm text-foreground/80">{value}</p>
        </div>
      </div>
    </AnimateIn>
  );
}
