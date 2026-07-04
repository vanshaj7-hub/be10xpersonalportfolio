export interface Project {
  slug: string;
  title: string;
  description: string;
  role: string;
  timeline: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  problem: string;
  process: string;
  solution: string;
  development: string;
  outcome: string;
}

export const projects: Project[] = [
  {
    slug: "ecotrack-sustainability-dashboard",
    title: "EcoTrack",
    description:
      "A sustainability dashboard for tracking corporate carbon footprints with real-time data visualization.",
    role: "UI/UX Designer + Frontend Developer",
    timeline: "10 weeks",
    tags: ["REACT", "FIREBASE", "D3.JS"],
    image: "/images/projects/ecotrack.svg",
    liveUrl: "https://example.com/ecotrack",
    githubUrl: "https://github.com/johndoe/ecotrack",
    problem:
      "Enterprise sustainability teams struggled to consolidate carbon data from multiple sources into a single actionable view. Spreadsheets and static reports delayed decision-making by weeks.",
    process:
      "Conducted stakeholder interviews with 6 sustainability managers, mapped data flows, and prototyped three dashboard layouts in Figma. Iterated on chart density and filtering patterns through two rounds of usability testing.",
    solution:
      "Designed a modular dashboard with role-based views, interactive D3.js charts for emissions trends, and a drill-down flow from company-wide metrics to facility-level data. Established a teal-on-white design system aligned with the client's brand.",
    development:
      "Built the frontend in React with Firebase for real-time data sync. Implemented responsive chart components with D3.js, lazy-loaded data panels, and role-based access controls.",
    outcome:
      "Reduced report generation time from 2 weeks to 2 days. Dashboard adopted by 4 enterprise teams within the first month of launch.",
  },
  {
    slug: "lumina-mobile-maintenance-app",
    title: "Lumina Mobile",
    description:
      "Smart maintenance scheduling app with biometric sync and offline-first architecture.",
    role: "Lead UI Designer + Developer",
    timeline: "8 weeks",
    tags: ["FLUTTER", "FIREBASE"],
    image: "/images/projects/lumina.svg",
    liveUrl: "https://example.com/lumina",
    problem:
      "Field technicians missed scheduled maintenance because existing tools required constant connectivity and had cluttered, desktop-first interfaces unsuitable for on-site use.",
    process:
      "Shadowed 4 field technicians, documented pain points in mobile workflows, and created low-fidelity wireframes focused on one-handed operation. Tested biometric login flows and offline queue patterns with paper prototypes.",
    solution:
      "Designed a mobile-first interface with large touch targets, clear status indicators, and an offline queue that syncs when connectivity returns. Biometric authentication reduced login friction to under 2 seconds.",
    development:
      "Collaborated on Flutter implementation with Firebase backend. Defined component specs, motion guidelines, and accessibility requirements for the development team.",
    outcome:
      "MVP shipped with 12 beta users; maintenance completion rate improved by 35% and average login time dropped from 15s to under 2s.",
  },
  {
    slug: "archivault-architecture-platform",
    title: "ArchiVault",
    description:
      "Minimalist architectural portfolio platform with high-res gallery support and CMS integration.",
    role: "UX Designer + Frontend Developer",
    timeline: "12 weeks",
    tags: ["NEXT.JS", "MONGODB"],
    image: "/images/projects/archivault.svg",
    liveUrl: "https://example.com/archivault",
    githubUrl: "https://github.com/johndoe/archivault",
    problem:
      "Independent architects needed a portfolio platform that showcased high-resolution project imagery without slow load times, while allowing non-technical updates to project content.",
    process:
      "Interviewed 8 architects about portfolio needs, analyzed competitor platforms, and wireframed a gallery-first experience. Iterated on CMS workflows so architects could update projects without developer help.",
    solution:
      "Created a minimalist, image-forward layout with progressive loading for high-res galleries, project tagging, and a simple CMS for content updates. Typography and whitespace let photography take center stage.",
    development:
      "Built with Next.js for SSG performance and MongoDB for flexible project schemas. Implemented next/image optimization, dynamic routing for project pages, and an admin panel for content management.",
    outcome:
      "Platform serves 50+ architect portfolios with average LCP under 1.8s. CMS reduced content update requests to developers by 90%.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}
