import { SectionHeading } from "@/components/ui/SectionHeading";
import { AboutCard } from "@/components/contact/AboutCard";
import { ContactForm } from "@/components/contact/ContactForm";
import { InfoBox } from "@/components/ui/InfoBox";
import { SkillGroup } from "@/components/ui/SkillGroup";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/data/site";
import { skillGroups } from "@/data/skills";

export const metadata = createMetadata({
  title: "Contact",
  description: `Get in touch with ${siteConfig.name} for freelance projects, collaborations, or full-time opportunities.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
      <SectionHeading
        title="Let's Build Something Together"
        description="Whether you have a project in mind, want to collaborate, or just want to say hello — I'd love to hear from you."
      />

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-8">
          <AboutCard />

          <div className="space-y-6">
            <AnimateIn variant="fade-up" duration={600}>
              <h2 className="text-lg font-bold text-navy">Technical Arsenal</h2>
            </AnimateIn>
            {skillGroups.map((group, index) => (
              <AnimateIn key={group.label} variant="fade-up" delay={index * 100} duration={600}>
                <SkillGroup
                  label={group.label}
                  skills={group.skills}
                  variant={group.label.includes("DESIGN") ? "design" : "dev"}
                />
              </AnimateIn>
            ))}
          </div>

          <div className="text-sm text-foreground">
            <p>
              Prefer email?{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-teal hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
              >
                {siteConfig.email}
              </a>
            </p>
            <p className="mt-2">
              Connect on{" "}
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-teal hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
              >
                LinkedIn
              </a>
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <ContactForm />
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoBox title="Response Time" value={siteConfig.responseTime} icon="clock" delay={250} />
            <InfoBox title="Location" value={siteConfig.location} icon="location" delay={350} />
          </div>
        </div>
      </div>
    </div>
  );
}
