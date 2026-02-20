export interface Lesson {
  number: number;
  slug: string;
  title: string;
  description: string;
  duration: number;
  learningGoal: string;
}

export const lessons: Lesson[] = [
  {
    number: 1,
    slug: "1-what-is-cursor",
    title: "What is Cursor?",
    description:
      "Discover Cursor—the AI-powered code editor that lets designers build real prototypes by describing what they want in plain English.",
    duration: 15,
    learningGoal: "Understand what Cursor is and why it's perfect for designers",
  },
  {
    number: 2,
    slug: "2-installation",
    title: "Installation",
    description:
      "Download Cursor, complete the initial setup, and configure your workspace for the best design-to-code experience.",
    duration: 10,
    learningGoal: "Download Cursor and complete initial setup",
  },
  {
    number: 3,
    slug: "3-interface-tour",
    title: "Interface Tour",
    description:
      "Take a guided tour of the Cursor interface—learn where everything is and master the essential keyboard shortcuts.",
    duration: 15,
    learningGoal: "Navigate Cursor confidently",
  },
  {
    number: 4,
    slug: "4-files-and-folders",
    title: "Files and Folders",
    description:
      "Understand how code projects are organized with files and folders, and learn about the different file types you'll encounter.",
    duration: 15,
    learningGoal: "Understand project structure and file types",
  },
  {
    number: 5,
    slug: "5-terminal-basics",
    title: "Terminal Basics",
    description:
      "Demystify the terminal—learn the handful of commands you'll actually use and how to handle errors like a pro.",
    duration: 20,
    learningGoal: "Use the terminal without fear",
  },
  {
    number: 6,
    slug: "6-your-first-project",
    title: "Your First Project",
    description:
      "Create your first Next.js project, run it locally, and experience the magic of seeing your code come alive in the browser.",
    duration: 25,
    learningGoal: "Create and run a Next.js project",
  },
  {
    number: 7,
    slug: "7-talking-to-cursor",
    title: "Talking to Cursor",
    description:
      "Master the art of prompting—learn how to describe what you want so Cursor builds exactly what you're imagining.",
    duration: 20,
    learningGoal: "Use AI features effectively",
  },
  {
    number: 8,
    slug: "8-packages-and-dependencies",
    title: "Packages & Dependencies",
    description:
      "Discover the world of npm packages—pre-built code that saves you weeks of work and supercharges your prototypes.",
    duration: 15,
    learningGoal: "Install and use external packages",
  },
  {
    number: 9,
    slug: "9-building-components",
    title: "Building Components",
    description:
      "Learn the building blocks of React—components, props, and how to create reusable UI pieces just like Figma symbols.",
    duration: 25,
    learningGoal: "Understand React components and build reusable UI",
  },
  {
    number: 10,
    slug: "10-deploying",
    title: "Deploying",
    description:
      "Put your prototype on the internet! Learn to deploy with Vercel and share your creation with the world.",
    duration: 20,
    learningGoal: "Put your prototype on a live URL",
  },
];

export function getLessonBySlug(slug: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.slug === slug);
}

export function getTotalDuration(): number {
  return lessons.reduce((total, lesson) => total + lesson.duration, 0);
}
