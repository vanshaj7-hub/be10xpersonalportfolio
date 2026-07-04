"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { TagPill } from "@/components/ui/TagPill";
import { AnimateIn } from "@/components/ui/AnimateIn";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <AnimateIn variant="fade-up" delay={index * 120} duration={650}>
      <article className="hover-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-white shadow-sm">
        <div className="relative aspect-[4/3] overflow-hidden bg-card">
          <Image
            src={project.image}
            alt={`${project.title} project screenshot`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <TagPill key={tag} label={tag} variant="dev" />
            ))}
          </div>
          <h2 className="text-xl font-bold text-navy">{project.title}</h2>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/80">
            {project.description}
          </p>
          <Link
            href={`/projects/${project.slug}`}
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy transition-colors hover:text-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
          >
            Case study
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </AnimateIn>
  );
}
