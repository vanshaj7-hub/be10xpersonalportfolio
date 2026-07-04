import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { CaseStudySection } from "@/components/projects/CaseStudySection";
import { TagPill } from "@/components/ui/TagPill";
import { createMetadata, creativeWorkJsonLd } from "@/lib/metadata";
import { projects, getProjectBySlug, getAdjacentProjects } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return createMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${slug}`,
    image: project.image,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(creativeWorkJsonLd(project)),
        }}
      />

      <article className="mx-auto max-w-4xl px-4 py-16 md:px-6 md:py-24">
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to all projects
        </Link>

        <header className="mb-10">
          <div className="mb-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <TagPill key={tag} label={tag} />
            ))}
          </div>
          <h1 className="text-3xl font-bold text-navy md:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg text-foreground">{project.description}</p>
          <dl className="mt-6 flex flex-wrap gap-6 text-sm">
            <div>
              <dt className="font-semibold text-navy">Role</dt>
              <dd className="text-foreground">{project.role}</dd>
            </div>
            <div>
              <dt className="font-semibold text-navy">Timeline</dt>
              <dd className="text-foreground">
                <time>{project.timeline}</time>
              </dd>
            </div>
          </dl>
        </header>

        <div className="relative mb-12 aspect-video overflow-hidden rounded-2xl bg-card shadow-md">
          <Image
            src={project.image}
            alt={`${project.title} hero image`}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </div>

        <CaseStudySection title="The Problem" delay={0}>
          <p>{project.problem}</p>
        </CaseStudySection>

        <CaseStudySection title="Process" delay={50}>
          <p>{project.process}</p>
        </CaseStudySection>

        <CaseStudySection title="Solution" delay={100}>
          <p>{project.solution}</p>
        </CaseStudySection>

        <CaseStudySection title="Development" delay={150}>
          <p>{project.development}</p>
        </CaseStudySection>

        <CaseStudySection title="Outcome" delay={200}>
          <p>{project.outcome}</p>
        </CaseStudySection>

        {(project.liveUrl || project.githubUrl) && (
          <div className="mb-12 flex flex-wrap gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-teal hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
              >
                View Live Demo
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-teal hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
              >
                View on GitHub
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        )}

        <nav
          className="flex items-center justify-between border-t border-border pt-8"
          aria-label="Project navigation"
        >
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
            >
              {next.title}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </>
  );
}
