export interface Resource {
  title: string;
  description: string;
  href: string;
  type: "cheatsheet" | "learning" | "community" | "tool";
  icon: string;
}

export const resources: Resource[] = [
  // Cheatsheets
  {
    title: "Terminal Commands for Designers",
    description:
      "A quick reference of the essential terminal commands you'll use daily.",
    href: "#",
    type: "cheatsheet",
    icon: "terminal",
  },
  {
    title: "Cursor Keyboard Shortcuts",
    description:
      "Master Cursor with these essential shortcuts for navigation and AI features.",
    href: "#",
    type: "cheatsheet",
    icon: "keyboard",
  },
  {
    title: "React Component Template",
    description:
      "A starter template for creating new React components with TypeScript.",
    href: "#",
    type: "cheatsheet",
    icon: "code",
  },
  {
    title: "Tailwind CSS Quick Reference",
    description:
      "Common Tailwind classes organized by category—spacing, colors, typography.",
    href: "#",
    type: "cheatsheet",
    icon: "palette",
  },
  {
    title: "Good Prompt Formula",
    description:
      "A template for writing effective prompts that get great results from AI.",
    href: "#",
    type: "cheatsheet",
    icon: "message",
  },

  // Learning Resources
  {
    title: "Tailwind CSS Documentation",
    description:
      "The official Tailwind docs—comprehensive and beautifully organized.",
    href: "https://tailwindcss.com/docs",
    type: "learning",
    icon: "book",
  },
  {
    title: "React.dev Tutorial",
    description:
      "The official React tutorial—interactive and beginner-friendly.",
    href: "https://react.dev/learn",
    type: "learning",
    icon: "book",
  },
  {
    title: "Framer Motion Examples",
    description:
      "Animation examples and documentation for the Framer Motion library.",
    href: "https://www.framer.com/motion/",
    type: "learning",
    icon: "book",
  },
  {
    title: "Vercel Documentation",
    description: "Learn about deployment, domains, and Vercel features.",
    href: "https://vercel.com/docs",
    type: "learning",
    icon: "book",
  },
  {
    title: "Next.js Documentation",
    description:
      "Deep dive into Next.js features, routing, and best practices.",
    href: "https://nextjs.org/docs",
    type: "learning",
    icon: "book",
  },

  // Community
  {
    title: "Cursor Discord",
    description:
      "Join the Cursor community to ask questions and share your work.",
    href: "https://discord.gg/cursor",
    type: "community",
    icon: "users",
  },
  {
    title: "r/webdev on Reddit",
    description: "A large community of web developers sharing tips and projects.",
    href: "https://reddit.com/r/webdev",
    type: "community",
    icon: "users",
  },

  // Tools
  {
    title: "Cursor",
    description: "Download Cursor—the AI-powered code editor.",
    href: "https://cursor.com",
    type: "tool",
    icon: "download",
  },
  {
    title: "GitHub",
    description: "Create an account to store and share your code.",
    href: "https://github.com",
    type: "tool",
    icon: "github",
  },
  {
    title: "Vercel",
    description: "Deploy your projects for free.",
    href: "https://vercel.com",
    type: "tool",
    icon: "rocket",
  },
  {
    title: "Lucide Icons",
    description: "Browse the beautiful icon library we use in this course.",
    href: "https://lucide.dev/icons",
    type: "tool",
    icon: "image",
  },
];

export function getResourcesByType(type: Resource["type"]): Resource[] {
  return resources.filter((resource) => resource.type === type);
}
