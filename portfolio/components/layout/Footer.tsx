"use client";

import Link from "next/link";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { siteConfig } from "@/data/site";

const socialLinks = [
  { href: siteConfig.github, label: "GitHub", icon: "github" as const },
  { href: siteConfig.linkedin, label: "LinkedIn", icon: "linkedin" as const },
  { href: siteConfig.twitter, label: "Twitter", icon: "twitter" as const },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row md:px-6">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <Link
            href="/"
            className="text-lg font-bold text-navy transition-colors hover:text-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
          >
            Portfolio
          </Link>
          <p className="text-sm text-foreground/70">
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
        </div>

        <ul className="flex items-center gap-4" aria-label="Social links">
          {socialLinks.map(({ href, label, icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-lg p-2 text-navy transition-all duration-200 hover:scale-110 hover:bg-card hover:text-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
              >
                <SocialIcon name={icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
