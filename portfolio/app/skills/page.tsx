import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillGroup } from "@/components/ui/SkillGroup";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { createMetadata } from "@/lib/metadata";
import { skillGroups } from "@/data/skills";

export const metadata = createMetadata({
  title: "Skills",
  description:
    "Technical arsenal spanning UI/UX design tools and frontend development technologies.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
      <SectionHeading
        title="Technical Arsenal"
        description="A hybrid skill set spanning design craft and frontend engineering — the tools and methods I use to ship polished digital products."
      />

      <div className="grid gap-10 md:grid-cols-2">
        {skillGroups.map((group, index) => (
          <AnimateIn key={group.label} variant="fade-up" delay={index * 120} duration={650}>
            <div className="hover-lift h-full rounded-2xl border border-border/60 bg-white p-8 shadow-sm">
              <SkillGroup
                label={group.label}
                skills={group.skills}
                variant={group.label.includes("DESIGN") ? "design" : "dev"}
              />
            </div>
          </AnimateIn>
        ))}
      </div>
    </div>
  );
}
