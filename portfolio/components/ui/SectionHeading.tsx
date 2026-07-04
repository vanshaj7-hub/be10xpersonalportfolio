"use client";

import { AnimateIn } from "@/components/ui/AnimateIn";

interface SectionHeadingProps {
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-10 max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <AnimateIn variant="fade-up" duration={700}>
        <h1 className="text-3xl font-bold tracking-tight text-navy md:text-4xl lg:text-5xl">
          {title}
        </h1>
      </AnimateIn>
      {description && (
        <AnimateIn variant="fade-up" delay={120} duration={700}>
          <p className="mt-4 text-base leading-relaxed text-foreground/80 md:text-lg">
            {description}
          </p>
        </AnimateIn>
      )}
    </div>
  );
}
