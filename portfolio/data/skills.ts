export interface SkillGroup {
  label: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "DESIGN SPECIALIST",
    skills: [
      "Figma",
      "Material Design",
      "Wireframing",
      "Prototyping",
      "Design Systems",
      "User Research",
      "Accessibility (WCAG 2.1)",
    ],
  },
  {
    label: "DEVELOPMENT STACK",
    skills: [
      "HTML/CSS",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Git",
    ],
  },
];

export const allSkillCategories = [
  {
    category: "Design",
    skills: [
      "Figma",
      "Wireframing",
      "Prototyping",
      "Design Systems",
      "User Research",
      "Accessibility (WCAG 2.1)",
    ],
  },
  {
    category: "Frontend Development",
    skills: [
      "React",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Responsive Design",
      "Component Architecture",
    ],
  },
  {
    category: "Tools & Workflow",
    skills: ["Git/GitHub", "Cursor AI", "VS Code", "npm", "Figma Dev Mode"],
  },
  {
    category: "Soft Skills",
    skills: [
      "Cross-functional collaboration",
      "Design-dev handoff",
      "Agile/Scrum",
      "Client communication",
    ],
  },
];
