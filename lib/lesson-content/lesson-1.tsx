import { CodeBlock } from "@/components/ui/CodeBlock";
import { DesignerNote } from "@/components/ui/DesignerNote";
import { Screenshot } from "@/components/ui/Screenshot";
import { Quiz } from "@/components/ui/Quiz";
import { Section, SubSection } from "@/components/layout/LessonLayout";

export const lesson1Content = {
  tocItems: [
    { id: "introduction", text: "Introduction", level: 2 },
    { id: "why-cursor-for-designers", text: "Why Cursor for Designers?", level: 2 },
    { id: "cursor-vs-traditional", text: "Cursor vs. Traditional Coding", level: 2 },
    { id: "what-youll-build", text: "What You'll Build", level: 2 },
  ],
  content: (
    <>
      <Section id="introduction" title="Introduction">
        <p>
          Imagine having a brilliant coding partner who never gets frustrated, 
          always has time to explain things, and can turn your design ideas into 
          working code. That&apos;s Cursor.
        </p>
        <p>
          Cursor is a code editor with AI superpowers. Think of it as Figma for 
          code—but instead of drawing shapes and connecting frames, you describe 
          what you want in plain English and AI helps you build it.
        </p>
        <p>
          You might be thinking: &ldquo;But I&apos;m a designer, not a developer. 
          Isn&apos;t coding supposed to be hard?&rdquo; Here&apos;s the thing—Cursor 
          fundamentally changes what &ldquo;coding&rdquo; means. Instead of memorizing 
          cryptic syntax and debugging mysterious errors alone, you have a 
          conversation with an AI that understands design terminology, can see 
          your code, and writes most of it for you.
        </p>

        <Screenshot
          src="/screenshots/lesson-1/cursor-interface-overview.png"
          alt="Cursor interface showing AI chat and code editor"
          caption="The Cursor interface: your code on the left, AI assistant on the right"
        />
      </Section>

      <Section id="why-cursor-for-designers" title="Why Cursor for Designers?">
        <p>
          As a designer, you already have superpowers that most developers don&apos;t: 
          you can visualize interfaces, understand user flows, and know what makes 
          an experience feel right. Cursor lets you leverage these skills in a new way.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <h4 className="font-semibold text-text-primary mb-2">
              Describe UI in Plain English
            </h4>
            <p className="text-text-secondary text-sm">
              Say &ldquo;Create a button with rounded corners and a hover animation&rdquo; 
              and watch it appear.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <h4 className="font-semibold text-text-primary mb-2">
              It Understands Design Terms
            </h4>
            <p className="text-text-secondary text-sm">
              Padding, margin, flexbox, grid—Cursor speaks your language.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <h4 className="font-semibold text-text-primary mb-2">
              AI Writes Code For You
            </h4>
            <p className="text-text-secondary text-sm">
              You guide the direction, Cursor handles the implementation details.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <h4 className="font-semibold text-text-primary mb-2">
              Like Pair Programming
            </h4>
            <p className="text-text-secondary text-sm">
              Have a patient expert by your side who never judges your questions.
            </p>
          </div>
        </div>

        <DesignerNote variant="analogy">
          <p>
            Think of Cursor like having a skilled contractor on speed dial. You&apos;re 
            the architect with the vision—you know what the building should look 
            like, how people will move through it, what feeling it should evoke. 
            The contractor (Cursor) knows how to make it structurally sound and 
            handles the technical execution.
          </p>
        </DesignerNote>
      </Section>

      <Section id="cursor-vs-traditional" title="Cursor vs. Traditional Coding">
        <p>
          Let&apos;s be honest about what learning to code traditionally looks like, 
          and how Cursor changes the game:
        </p>

        <div className="overflow-x-auto my-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-text-muted/20">
                <th className="text-left py-3 px-4 font-semibold text-text-primary">
                  Traditional Coding
                </th>
                <th className="text-left py-3 px-4 font-semibold text-accent-primary">
                  With Cursor
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-text-muted/10">
                <td className="py-3 px-4 text-text-secondary">
                  Memorize syntax and language rules
                </td>
                <td className="py-3 px-4 text-text-primary">
                  Describe what you want in plain English
                </td>
              </tr>
              <tr className="border-b border-text-muted/10">
                <td className="py-3 px-4 text-text-secondary">
                  Debug errors alone for hours
                </td>
                <td className="py-3 px-4 text-text-primary">
                  AI explains errors and suggests fixes
                </td>
              </tr>
              <tr className="border-b border-text-muted/10">
                <td className="py-3 px-4 text-text-secondary">
                  Google everything constantly
                </td>
                <td className="py-3 px-4 text-text-primary">
                  Ask questions right in your editor
                </td>
              </tr>
              <tr className="border-b border-text-muted/10">
                <td className="py-3 px-4 text-text-secondary">
                  Hours of environment setup
                </td>
                <td className="py-3 px-4 text-text-primary">
                  Minutes to start building
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-text-secondary">
                  Imposter syndrome and frustration
                </td>
                <td className="py-3 px-4 text-text-primary">
                  Confidence through collaboration
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          This doesn&apos;t mean you won&apos;t learn anything about code—you absolutely 
          will. But you&apos;ll learn it naturally, in context, as you build real 
          things. It&apos;s like learning a language by living in a country versus 
          memorizing vocabulary lists.
        </p>
      </Section>

      <Section id="what-youll-build" title="What You'll Build">
        <p>
          By the end of this course, you&apos;ll have built and deployed a real, 
          interactive prototype. Not a static mockup—an actual working web 
          application that lives on the internet.
        </p>
        
        <p>
          Along the way, you&apos;ll create:
        </p>
        
        <ul className="list-disc list-inside space-y-2 text-text-secondary my-4">
          <li>Reusable UI components (like Figma symbols, but they actually work)</li>
          <li>Interactive elements with hover states and animations</li>
          <li>Responsive layouts that adapt to any screen size</li>
          <li>A project you can share with a real URL</li>
        </ul>

        <Screenshot
          src="/screenshots/lesson-1/ai-chat-example.png"
          alt="AI Chat example showing a prompt"
          caption="Ask the AI to help you create components in plain English"
        />

        <DesignerNote variant="milestone">
          <p>
            You&apos;re about to join a growing community of designers who code. 
            This skill will make you more valuable, more autonomous, and more 
            capable of bringing your ideas to life. Let&apos;s get started.
          </p>
        </DesignerNote>
      </Section>

      <Quiz
        question="Which statement about Cursor is TRUE?"
        options={[
          {
            id: "a",
            text: "You need to memorize programming syntax to use Cursor effectively",
            isCorrect: false,
          },
          {
            id: "b",
            text: "Cursor lets you describe what you want in plain English and generates code for you",
            isCorrect: true,
          },
          {
            id: "c",
            text: "Cursor is only useful for experienced developers",
            isCorrect: false,
          },
          {
            id: "d",
            text: "You can't build real, deployable projects with Cursor",
            isCorrect: false,
          },
        ]}
        explanation="Cursor's AI understands natural language descriptions and can generate code based on what you describe. This makes it perfect for designers who want to build prototypes without memorizing syntax."
      />
    </>
  ),
};
