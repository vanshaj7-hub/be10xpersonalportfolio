import { Palette, Accessibility, Rocket, Layers } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillGroup } from "@/components/ui/SkillGroup";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/data/site";
import { allSkillCategories } from "@/data/skills";
import Image from "next/image";

export const metadata = createMetadata({
  title: "About",
  description: `Learn about ${siteConfig.name} — ${siteConfig.title}. Background, design philosophy, and skills.`,
  path: "/about",
});

const philosophyIcons = [Palette, Accessibility, Rocket, Layers];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
      <SectionHeading
        title="About Me"
        description="Designer, developer, and problem-solver focused on building digital experiences that matter."
      />

      <div className="grid gap-12 lg:grid-cols-[300px_1fr]">
        <AnimateIn variant="fade-right" duration={700}>
          <div className="flex flex-col items-center lg:items-start">
            <div className="relative h-48 w-48 overflow-hidden rounded-2xl shadow-md ring-2 ring-white">
              <Image
                src="/images/avatar.svg"
                alt={`${siteConfig.name} professional headshot`}
                fill
                className="object-cover"
                sizes="192px"
                priority
              />
            </div>
            <h2 className="mt-6 text-2xl font-bold text-navy">{siteConfig.name}</h2>
            <p className="mt-1 text-sm font-medium text-teal">{siteConfig.title}</p>
          </div>
        </AnimateIn>

        <div className="space-y-6">
          {siteConfig.about.longBio.map((paragraph, index) => (
            <AnimateIn key={paragraph.slice(0, 30)} variant="fade-up" delay={index * 100} duration={600}>
              <p className="leading-relaxed text-foreground/80">{paragraph}</p>
            </AnimateIn>
          ))}
        </div>
      </div>

      <section className="mt-20">
        <AnimateIn variant="fade-up" duration={600}>
          <h2 className="mb-8 text-2xl font-bold text-navy">Design Philosophy</h2>
        </AnimateIn>
        <div className="grid gap-6 sm:grid-cols-2">
          {siteConfig.about.philosophy.map((item, index) => {
            const Icon = philosophyIcons[index] ?? Palette;
            return (
              <AnimateIn key={item.title} variant="fade-up" delay={index * 100} duration={600}>
                <div className="hover-lift h-full rounded-2xl border border-border/60 bg-white p-6 shadow-sm">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-teal-light text-teal">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                    {item.description}
                  </p>
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </section>

      <section className="mt-20">
        <AnimateIn variant="fade-up" duration={600}>
          <h2 className="mb-8 text-2xl font-bold text-navy">Skills</h2>
        </AnimateIn>
        <div className="grid gap-8 sm:grid-cols-2">
          {allSkillCategories.map((group, index) => (
            <AnimateIn key={group.category} variant="fade-up" delay={index * 80} duration={600}>
              <SkillGroup
                label={group.category.toUpperCase()}
                skills={group.skills}
                variant={group.category === "Design" ? "design" : "dev"}
              />
            </AnimateIn>
          ))}
        </div>
      </section>
    </div>
  );
}
