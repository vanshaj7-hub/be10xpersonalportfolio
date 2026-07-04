export const siteConfig = {
  name: "John Doe",
  title: "Creative Developer & UI Designer",
  tagline: "Building Digital Experiences with Precision & Purpose",
  description:
    "Specializing in UI/UX design and frontend development. I craft intuitive interfaces and ship production-ready code that users love.",
  email: "hello@johndoe.dev",
  linkedin: "https://linkedin.com/in/johndoe",
  github: "https://github.com/johndoe",
  twitter: "https://twitter.com/johndoe",
  location: "San Francisco, CA — Remote Friendly",
  responseTime: "Usually within 24 hours",
  availability: "AVAILABLE FOR NEW PROJECTS",
  resumeUrl: "/resume",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://johndoe.dev",
  stats: [
    { label: "YEARS EXPERIENCE", value: "5+" },
    { label: "PROJECTS COMPLETED", value: "120+" },
  ],
  about: {
    shortBio:
      "I'm a mid-level UI/UX Designer and Developer with 5+ years of experience bridging design and code. I help teams ship polished digital products — from research and wireframes to React prototypes and production deployments.",
    longBio: [
      "I'm a hybrid designer-developer who believes the best digital experiences happen when design intent survives all the way to production. Over the past five years, I've worked with startups and agencies to turn complex problems into clear, accessible interfaces.",
      "My process starts with understanding users — interviews, journey maps, and rapid prototyping in Figma. Then I translate those designs into component-driven React applications with attention to performance, accessibility, and maintainability.",
      "I'm currently open to freelance projects and full-time roles where I can contribute to both the design system and the codebase. Let's build something meaningful together.",
    ],
    philosophy: [
      {
        title: "User-First",
        description:
          "Every design decision starts with real user needs, validated through research and testing.",
      },
      {
        title: "Accessible by Default",
        description:
          "WCAG 2.1 AA compliance is built in from wireframes, not bolted on at the end.",
      },
      {
        title: "Ship Iteratively",
        description:
          "Small, tested releases beat perfect big launches. I design for continuous improvement.",
      },
      {
        title: "Design-Dev Unity",
        description:
          "Shared tokens, components, and vocabulary keep design and code in sync.",
      },
    ],
  },
} as const;
