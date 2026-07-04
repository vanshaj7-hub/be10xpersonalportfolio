"use client";

import { AnimateIn } from "@/components/ui/AnimateIn";

interface CaseStudySectionProps {
  title: string;
  children: React.ReactNode;
  delay?: number;
}

export function CaseStudySection({ title, children, delay = 0 }: CaseStudySectionProps) {
  return (
    <AnimateIn variant="fade-up" delay={delay} duration={600}>
      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-bold text-navy">{title}</h2>
        <div className="max-w-prose text-base leading-relaxed text-foreground/80">
          {children}
        </div>
      </section>
    </AnimateIn>
  );
}
