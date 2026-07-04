"use client";

import { TagPill } from "@/components/ui/TagPill";
import { AnimateIn } from "@/components/ui/AnimateIn";

interface SkillGroupProps {
  label: string;
  skills: string[];
  variant?: "design" | "dev";
}

export function SkillGroup({ label, skills, variant }: SkillGroupProps) {
  const tagVariant =
    variant ?? (label.toLowerCase().includes("design") ? "design" : "dev");

  return (
    <div>
      <h3 className="mb-3 text-xs font-bold tracking-wider text-navy uppercase">
        {label}
      </h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <AnimateIn key={skill} variant="scale-in" delay={index * 35} duration={400}>
            <TagPill label={skill} variant={tagVariant} />
          </AnimateIn>
        ))}
      </div>
    </div>
  );
}
