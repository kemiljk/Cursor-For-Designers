import { CodeBlock } from "@/components/ui/CodeBlock";
import { DesignerNote } from "@/components/ui/DesignerNote";
import { Screenshot } from "@/components/ui/Screenshot";
import { Quiz } from "@/components/ui/Quiz";
import { Section, SubSection } from "@/components/layout/LessonLayout";

export const lesson9Content = {
  tocItems: [
    { id: "what-is-component", text: "What is a Component?", level: 2 },
    { id: "anatomy", text: "Anatomy of a Component", level: 2 },
    { id: "using-components", text: "Using Your Component", level: 2 },
    { id: "creating-with-cursor", text: "Creating a Component with Cursor", level: 2 },
    { id: "organization", text: "Component Organization", level: 2 },
  ],
  content: (
    <>
      <Section id="what-is-component" title="What is a Component?">
        <p>
          A component is a reusable piece of UI. If you&apos;ve used Figma, you 
          already understand this concept—components are like symbols or 
          component sets.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-6">
          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <h5 className="font-semibold text-accent-secondary mb-2">In Figma</h5>
            <ul className="text-text-secondary text-sm space-y-1">
              <li>• Create a component (symbol)</li>
              <li>• Reuse it across frames</li>
              <li>• Change the master, instances update</li>
              <li>• Override properties per instance</li>
            </ul>
          </div>
          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <h5 className="font-semibold text-accent-primary mb-2">In React</h5>
            <ul className="text-text-secondary text-sm space-y-1">
              <li>• Create a component (function)</li>
              <li>• Reuse it across pages</li>
              <li>• Change the component, all uses update</li>
              <li>• Pass different props per instance</li>
            </ul>
          </div>
        </div>

        <p>
          Components make your code organized, maintainable, and DRY (Don&apos;t 
          Repeat Yourself). Instead of copying the same button code everywhere, 
          you create a Button component and use it wherever needed.
        </p>
      </Section>

      <Section id="anatomy" title="Anatomy of a Component">
        <p>
          Let&apos;s break down a simple component piece by piece:
        </p>

        <CodeBlock
          code={`// components/Button.tsx

export function Button({ label, onClick }) {
  return (
    <button 
      onClick={onClick}
      className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
    >
      {label}
    </button>
  )
}`}
          language="tsx"
          filename="components/Button.tsx"
          highlightLines={[3, 4, 5, 6, 7, 8, 9, 10]}
        />

        <div className="space-y-4 my-6">
          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <code className="text-accent-primary">export</code>
            <p className="text-text-secondary text-sm mt-1">
              Makes the component available to other files. Without this, you 
              can&apos;t import it elsewhere.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <code className="text-accent-primary">function Button</code>
            <p className="text-text-secondary text-sm mt-1">
              The component name. By convention, components start with a capital 
              letter (Button, not button).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <code className="text-accent-primary">{`{ label, onClick }`}</code>
            <p className="text-text-secondary text-sm mt-1">
              <strong>Props</strong> — the customizable parts. Like instance 
              overrides in Figma. Each use of the component can pass different 
              values.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <code className="text-accent-primary">return (...)</code>
            <p className="text-text-secondary text-sm mt-1">
              What the component displays. This is JSX—HTML-like syntax that 
              becomes real HTML in the browser.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <code className="text-accent-primary">className</code>
            <p className="text-text-secondary text-sm mt-1">
              Tailwind CSS classes for styling. Note: it&apos;s <code>className</code> 
              in React, not <code>class</code> like in HTML.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <code className="text-accent-primary">{`{label}`}</code>
            <p className="text-text-secondary text-sm mt-1">
              Curly braces insert JavaScript values. Here, it displays whatever 
              text was passed as the label prop.
            </p>
          </div>
        </div>

        <DesignerNote variant="analogy">
          <p>
            Props are like Figma&apos;s component properties panel. When you 
            select an instance, you can change text, swap icons, toggle variants. 
            Props work the same way—they&apos;re the customizable knobs for each 
            component instance.
          </p>
        </DesignerNote>

        <Screenshot
          src="/screenshots/lesson-9/component-file.png"
          alt="A component file open in Cursor"
          caption="A typical component file showing the structure and props"
        />
      </Section>

      <Section id="using-components" title="Using Your Component">
        <p>
          Once you&apos;ve created a component, you use it by importing it and 
          adding it to your JSX like an HTML tag:
        </p>

        <CodeBlock
          code={`// app/page.tsx

import { Button } from '@/components/Button'

export default function HomePage() {
  return (
    <div className="p-8">
      <h1>Welcome!</h1>
      
      <Button 
        label="Click me" 
        onClick={() => alert('Hello!')} 
      />
      
      <Button 
        label="Learn more" 
        onClick={() => console.log('Navigating...')} 
      />
    </div>
  )
}`}
          language="tsx"
          filename="app/page.tsx"
        />

        <p>
          Notice how we use the same Button component twice with different props. 
          The component stays the same, but each instance has its own label and 
          behavior.
        </p>
      </Section>

      <Section id="creating-with-cursor" title="Creating a Component with Cursor">
        <p>
          Let&apos;s create a component together using Cursor&apos;s AI. This is 
          where things get fun!
        </p>

        <SubSection id="step-1-create-file" title="Step 1: Create the File">
          <p>
            In your sidebar, right-click on the <code>components</code> folder 
            and create a new file called <code>Card.tsx</code>.
          </p>
        </SubSection>

        <SubSection id="step-2-prompt" title="Step 2: Use AI to Generate">
          <p>
            With the empty file open, press <kbd>Cmd/Ctrl + L</kbd> to open chat, 
            and use this prompt:
          </p>

          <div className="p-4 rounded-xl bg-bg-code my-4">
            <p className="text-white/90 text-sm font-mono">
              Create a Card component with an image, title, description, and a 
              &ldquo;Learn more&rdquo; link. Accept these as props. Use Tailwind 
              for styling with rounded corners (12px), a subtle shadow, and a 
              hover effect that lifts the card slightly.
            </p>
          </div>
        </SubSection>

        <SubSection id="step-3-review" title="Step 3: Review and Apply">
          <p>
            Cursor will generate the component. Review it, then click 
            &ldquo;Apply&rdquo; to add it to your file. The result might look 
            something like:
          </p>

          <CodeBlock
            code={`// components/Card.tsx

interface CardProps {
  image: string
  title: string
  description: string
  href: string
}

export function Card({ image, title, description, href }: CardProps) {
  return (
    <div className="rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden bg-white">
      <img 
        src={image} 
        alt={title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>
        <a 
          href={href}
          className="text-blue-500 hover:text-blue-600 font-medium text-sm"
        >
          Learn more →
        </a>
      </div>
    </div>
  )
}`}
            language="tsx"
            filename="components/Card.tsx"
          />
        </SubSection>

        <DesignerNote variant="tip">
          <p>
            The AI added TypeScript types (<code>interface CardProps</code>). 
            This tells the component what props it expects and helps catch 
            mistakes. You don&apos;t need to write these yourself—the AI handles it.
          </p>
        </DesignerNote>

        <Screenshot
          src="/screenshots/lesson-9/ai-create-component.png"
          alt="Using AI to create a component"
          caption="Ask Cursor's AI to generate components from a description"
        />
      </Section>

      <Section id="organization" title="Component Organization">
        <p>
          As your project grows, organize components into folders by purpose:
        </p>

        <CodeBlock
          code={`components/
├── ui/              ← Generic elements
│   ├── Button.tsx
│   ├── Input.tsx
│   └── Card.tsx
├── layout/          ← Structure components
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── Container.tsx
└── features/        ← Feature-specific
    ├── HeroSection.tsx
    ├── Testimonials.tsx
    └── PricingTable.tsx`}
          language="bash"
          showLineNumbers={false}
        />

        <div className="space-y-3 my-6">
          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <h5 className="font-semibold text-text-primary mb-1">ui/</h5>
            <p className="text-text-secondary text-sm">
              Small, reusable building blocks. Your design system primitives.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <h5 className="font-semibold text-text-primary mb-1">layout/</h5>
            <p className="text-text-secondary text-sm">
              Components that define page structure—headers, footers, sidebars.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <h5 className="font-semibold text-text-primary mb-1">features/</h5>
            <p className="text-text-secondary text-sm">
              Larger, composed components specific to your project.
            </p>
          </div>
        </div>

        <Screenshot
          src="/screenshots/lesson-9/components-folder.png"
          alt="Components folder structure in Cursor"
          caption="Organize your components into logical folders"
        />

        <DesignerNote variant="challenge">
          <p>
            <strong>Build challenge:</strong> Create a TestimonialCard component 
            that displays a quote, author name, author title, and avatar image. 
            Style it with your own aesthetic. Hint: Use the prompt formula from 
            Lesson 7!
          </p>
        </DesignerNote>
      </Section>

      <Quiz
        question="In React, what are 'props'?"
        options={[
          {
            id: "a",
            text: "The styling applied to a component",
            isCorrect: false,
          },
          {
            id: "b",
            text: "Customizable data passed to a component (like Figma instance overrides)",
            isCorrect: true,
          },
          {
            id: "c",
            text: "The file where a component is stored",
            isCorrect: false,
          },
          {
            id: "d",
            text: "The HTML elements inside a component",
            isCorrect: false,
          },
        ]}
        explanation="Props (short for 'properties') are the customizable values you pass to a component. They work like instance overrides in Figma—same component, different content."
      />
    </>
  ),
};
