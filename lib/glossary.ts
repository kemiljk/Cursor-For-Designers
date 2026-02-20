export interface GlossaryTerm {
  term: string;
  definition: string;
  category: "general" | "react" | "terminal" | "deployment";
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "API",
    definition:
      "Application Programming Interface. A way for different software to talk to each other. When your app fetches data from a server, it's using an API.",
    category: "general",
  },
  {
    term: "Build",
    definition:
      "The process of converting your code into something browsers can run. During a build, your code is optimized and bundled for production.",
    category: "general",
  },
  {
    term: "CLI",
    definition:
      "Command Line Interface. Another name for the terminal—a text-based way to interact with your computer by typing commands.",
    category: "terminal",
  },
  {
    term: "Component",
    definition:
      "A reusable piece of UI in React. Like a symbol in Figma—you define it once and can use it anywhere in your project.",
    category: "react",
  },
  {
    term: "CSS",
    definition:
      "Cascading Style Sheets. The language used to style HTML elements—colors, fonts, spacing, layouts. Tailwind generates CSS for you.",
    category: "general",
  },
  {
    term: "Dependencies",
    definition:
      "Packages (code libraries) that your project needs to work. Listed in package.json and installed in node_modules.",
    category: "general",
  },
  {
    term: "Deploy",
    definition:
      "To put your code on the internet so others can access it. Vercel, Netlify, and other platforms handle deployment.",
    category: "deployment",
  },
  {
    term: "Dev Server",
    definition:
      "A local server that runs your project during development. Started with 'npm run dev' and accessible at localhost:3000.",
    category: "general",
  },
  {
    term: "Git",
    definition:
      "Version control software that tracks changes to your code. Like Figma's version history, but for code. GitHub is a platform built on Git.",
    category: "general",
  },
  {
    term: "Hot Reload",
    definition:
      "A feature that automatically updates your browser when you save changes. No manual refresh needed—changes appear instantly.",
    category: "general",
  },
  {
    term: "HTML",
    definition:
      "HyperText Markup Language. The structure of web pages—headings, paragraphs, buttons, images. JSX is similar to HTML.",
    category: "general",
  },
  {
    term: "Import",
    definition:
      "A statement that brings code from another file or package into your current file. Required before you can use components or libraries.",
    category: "react",
  },
  {
    term: "JSX",
    definition:
      "JavaScript XML. HTML-like syntax used in React that lets you write UI code that looks like HTML but has JavaScript superpowers.",
    category: "react",
  },
  {
    term: "Localhost",
    definition:
      "Your own computer acting as a server. When you run 'npm run dev', your site is available at localhost:3000 (only on your machine).",
    category: "general",
  },
  {
    term: "Node.js",
    definition:
      "A runtime that lets you run JavaScript outside the browser. Required for modern web development tools like npm.",
    category: "general",
  },
  {
    term: "npm",
    definition:
      "Node Package Manager. The 'app store' for JavaScript packages. Use it to install libraries and run project scripts.",
    category: "terminal",
  },
  {
    term: "Package",
    definition:
      "Pre-built code you can add to your project. Like plugins in Figma—they add functionality without you writing everything from scratch.",
    category: "general",
  },
  {
    term: "Props",
    definition:
      "Data you pass to React components. Like instance overrides in Figma—same component, different content based on what props you pass.",
    category: "react",
  },
  {
    term: "Repository",
    definition:
      "A project stored on GitHub. Contains all your code, history, and configuration. Also called a 'repo' for short.",
    category: "deployment",
  },
  {
    term: "State",
    definition:
      "Data that can change over time in a React component. When state changes, the component re-renders to show the new data.",
    category: "react",
  },
  {
    term: "Tailwind CSS",
    definition:
      "A utility-first CSS framework. Instead of writing CSS files, you add classes directly to elements like 'px-4 py-2 bg-blue-500'.",
    category: "general",
  },
  {
    term: "Terminal",
    definition:
      "A text-based interface for running commands on your computer. In Cursor, open it with Cmd/Ctrl + ` (backtick).",
    category: "terminal",
  },
  {
    term: "TypeScript",
    definition:
      "JavaScript with added type safety. Helps catch errors before they happen and enables better AI assistance in Cursor.",
    category: "general",
  },
  {
    term: "URL",
    definition:
      "Uniform Resource Locator. The address of a web page, like 'https://example.com/about'. Routes in Next.js determine your URLs.",
    category: "general",
  },
  {
    term: "Vercel",
    definition:
      "A platform for deploying web projects. Made by the creators of Next.js, so it works perfectly with Next.js projects.",
    category: "deployment",
  },
];

export function searchGlossary(query: string): GlossaryTerm[] {
  const lowerQuery = query.toLowerCase();
  return glossaryTerms.filter(
    (term) =>
      term.term.toLowerCase().includes(lowerQuery) ||
      term.definition.toLowerCase().includes(lowerQuery)
  );
}

export function getTermsByCategory(
  category: GlossaryTerm["category"]
): GlossaryTerm[] {
  return glossaryTerms.filter((term) => term.category === category);
}
