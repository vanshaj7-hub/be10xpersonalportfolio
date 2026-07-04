"use client";

import Image from "next/image";
import { Code2, Layers } from "lucide-react";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Button } from "@/components/ui/Button";
import { StatBlock } from "@/components/ui/StatBlock";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:px-6 lg:grid-cols-2 lg:items-center lg:py-24">
      <div>
        <AnimateIn variant="fade-down" duration={500} immediate>
          <AvailabilityBadge text={siteConfig.availability} />
        </AnimateIn>

        <AnimateIn variant="fade-up" delay={100} duration={700} immediate>
          <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-navy md:text-5xl lg:text-6xl">
            {siteConfig.tagline}
          </h1>
        </AnimateIn>

        <AnimateIn variant="fade-up" delay={200} duration={700} immediate>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-foreground/80 md:text-lg">
            {siteConfig.description}
          </p>
        </AnimateIn>

        <AnimateIn variant="fade-up" delay={300} duration={700} immediate>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button href="/projects" showArrow>
              View My Work
            </Button>
            <Button href="/contact" variant="secondary" showMail>
              Contact Me
            </Button>
          </div>
        </AnimateIn>

        <AnimateIn variant="fade-up" delay={450} duration={700} immediate>
          <div className="mt-10 flex flex-wrap gap-10">
            {siteConfig.stats.map((stat) => (
              <StatBlock key={stat.label} label={stat.label} value={stat.value} />
            ))}
          </div>
        </AnimateIn>
      </div>

      <AnimateIn variant="fade-left" delay={200} duration={800} immediate className="relative mx-auto w-full max-w-md lg:max-w-none">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-xl sm:aspect-square">
          <Image
            src="/images/hero-workspace.svg"
            alt="Modern workspace with laptop and design tools"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="animate-float absolute -bottom-4 -left-4 max-w-[220px] rounded-2xl bg-teal p-4 text-white shadow-lg md:-bottom-6 md:-left-6">
          <div className="flex items-start gap-2">
            <Layers className="mt-0.5 h-4 w-4 shrink-0 opacity-90" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold opacity-90">Material Systems</p>
              <p className="mt-1 text-sm font-bold leading-snug">
                Component Logic &amp; Theming
              </p>
            </div>
          </div>
        </div>

        <div
          className="animate-float-delayed absolute -top-3 -right-3 flex h-14 w-14 items-center justify-center rounded-full bg-navy text-white shadow-lg md:-top-4 md:-right-4"
          aria-hidden="true"
        >
          <Code2 className="h-6 w-6" />
        </div>

        <div className="absolute bottom-6 right-6 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-navy shadow-md backdrop-blur-sm">
          Accessibility First
        </div>
      </AnimateIn>
    </section>
  );
}
