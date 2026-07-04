import { Button } from "@/components/ui/Button";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/data/site";

export const metadata = createMetadata({
  title: "Resume",
  description: `${siteConfig.name} — professional resume and experience summary.`,
  path: "/resume",
});

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-24">
      <h1 className="text-3xl font-bold text-navy">{siteConfig.name}</h1>
      <p className="mt-2 text-lg text-teal">{siteConfig.title}</p>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-navy">Summary</h2>
        <p className="mt-3 leading-relaxed text-foreground">
          {siteConfig.about.shortBio}
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-navy">Contact</h2>
        <ul className="mt-3 space-y-1 text-foreground">
          <li>
            Email:{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-teal hover:underline">
              {siteConfig.email}
            </a>
          </li>
          <li>
            LinkedIn:{" "}
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal hover:underline"
            >
              {siteConfig.linkedin}
            </a>
          </li>
        </ul>
      </section>

      <p className="mt-10 text-sm text-foreground/70">
        Replace this page with your PDF resume at{" "}
        <code className="rounded bg-card px-1">public/resume.pdf</code> and
        update the Resume button link in{" "}
        <code className="rounded bg-card px-1">data/site.ts</code>.
      </p>

      <div className="mt-8">
        <Button href="/contact" variant="secondary">
          Get in Touch
        </Button>
      </div>
    </div>
  );
}
