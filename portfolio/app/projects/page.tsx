import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { createMetadata } from "@/lib/metadata";
import { projects } from "@/data/projects";

export const metadata = createMetadata({
  title: "Featured Projects",
  description:
    "A selection of UI/UX design and development projects — sustainability dashboards, mobile apps, and portfolio platforms.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
      <SectionHeading
        title="Featured Projects"
        description="A curated collection of work spanning UI/UX design, frontend development, and full product thinking. Each project represents a unique challenge solved through research, design, and code."
      />
      <ProjectGrid projects={projects} />
    </div>
  );
}
