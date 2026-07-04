"use client";

import Image from "next/image";
import Link from "next/link";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { siteConfig } from "@/data/site";

const socialLinks = [
  { href: siteConfig.github, label: "GitHub", icon: "github" as const },
  { href: siteConfig.linkedin, label: "LinkedIn", icon: "linkedin" as const },
  { href: siteConfig.twitter, label: "Twitter", icon: "twitter" as const },
];

export function AboutCard() {
  return (
    <AnimateIn variant="fade-up" duration={650}>
      <div className="rounded-2xl bg-card p-6">
        <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:gap-5 sm:text-left">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full bg-navy/10 ring-2 ring-white shadow-md">
            <Image
              src="/images/avatar.svg"
              alt={`${siteConfig.name} profile photo`}
              fill
              className="object-cover"
              sizes="80px"
            />
          </div>
          <div className="mt-4 sm:mt-0">
            <h2 className="text-lg font-bold text-navy">{siteConfig.name}</h2>
            <p className="text-sm font-medium text-teal">{siteConfig.title}</p>
            <p className="mt-3 text-sm leading-relaxed text-foreground/80">
              {siteConfig.about.shortBio}
            </p>
            <ul
              className="mt-4 flex justify-center gap-3 sm:justify-start"
              aria-label="Social links"
            >
              {socialLinks.map(({ href, label, icon }) => (
                <li key={label}>
                  <Link
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="rounded-lg p-1.5 text-navy transition-all duration-200 hover:scale-110 hover:text-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                  >
                    <SocialIcon name={icon} className="h-4 w-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AnimateIn>
  );
}
