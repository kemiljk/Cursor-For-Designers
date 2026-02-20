import { CodeBlock } from "@/components/ui/CodeBlock";
import { DesignerNote } from "@/components/ui/DesignerNote";
import { Screenshot } from "@/components/ui/Screenshot";
import { Quiz } from "@/components/ui/Quiz";
import { Section, SubSection } from "@/components/layout/LessonLayout";

export const lesson7Content = {
  tocItems: [
    { id: "two-ways-to-talk", text: "The Two Ways to Talk to Cursor", level: 2 },
    { id: "writing-good-prompts", text: "Writing Good Prompts", level: 2 },
    { id: "designer-prompts", text: "Designer-Specific Prompts That Work", level: 2 },
    { id: "using-references", text: "Using @ References", level: 2 },
    { id: "iterating", text: "Iterating on AI Output", level: 2 },
  ],
  content: (
    <>
      <Section id="two-ways-to-talk" title="The Two Ways to Talk to Cursor">
        <p>
          Cursor gives you two main ways to interact with AI: <strong>Chat</strong> 
          and <strong>Inline Edit</strong>. Understanding when to use each is 
          key to working efficiently.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
          <div className="p-6 rounded-xl bg-bg-secondary border border-text-muted/10">
            <div className="flex items-center gap-2 mb-3">
              <kbd className="px-2 py-1 rounded bg-accent-primary text-white text-xs">Cmd/Ctrl + L</kbd>
              <span className="font-semibold text-text-primary">Chat</span>
            </div>
            <p className="text-text-secondary text-sm mb-4">
              Opens a conversation panel where you can ask questions, discuss 
              approaches, and generate larger pieces of code.
            </p>
            <p className="text-text-muted text-xs">
              <strong>Best for:</strong> Questions, explanations, generating 
              new components, complex changes
            </p>
          </div>

          <div className="p-6 rounded-xl bg-bg-secondary border border-text-muted/10">
            <div className="flex items-center gap-2 mb-3">
              <kbd className="px-2 py-1 rounded bg-accent-secondary text-white text-xs">Cmd/Ctrl + K</kbd>
              <span className="font-semibold text-text-primary">Inline Edit</span>
            </div>
            <p className="text-text-secondary text-sm mb-4">
              Edits code directly where your cursor is. Select code first to 
              modify it, or just position your cursor to add new code.
            </p>
            <p className="text-text-muted text-xs">
              <strong>Best for:</strong> Quick changes, modifying existing code, 
              adding small features
            </p>
          </div>
        </div>

        <DesignerNote variant="tip">
          <p>
            Start with Chat (<kbd>Cmd/Ctrl + L</kbd>) when you&apos;re not sure 
            what to do. Use Inline Edit (<kbd>Cmd/Ctrl + K</kbd>) when you know 
            exactly where you want to make changes.
          </p>
        </DesignerNote>
      </Section>

      <Section id="writing-good-prompts" title="Writing Good Prompts">
        <p>
          The quality of AI output depends heavily on how you ask. Let&apos;s 
          look at the difference between vague and specific prompts.
        </p>

        <div className="space-y-6 my-6">
          <div className="p-4 rounded-xl bg-error/5 border border-error/20">
            <h5 className="font-semibold text-error mb-2">❌ Vague Prompt</h5>
            <p className="text-text-secondary italic">&ldquo;Make a button&rdquo;</p>
            <p className="text-text-muted text-sm mt-2">
              Too generic. The AI has to guess what kind of button, what style, 
              what behavior.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-success/5 border border-success/20">
            <h5 className="font-semibold text-success mb-2">✓ Specific Prompt</h5>
            <p className="text-text-secondary italic">
              &ldquo;Create a primary button component with rounded corners 
              (8px radius), a subtle shadow, and a hover animation that scales 
              up slightly. Use Tailwind CSS. The button should accept a label 
              prop and an onClick handler.&rdquo;
            </p>
            <p className="text-text-muted text-sm mt-2">
              Clear expectations lead to better results.
            </p>
          </div>
        </div>

        <SubSection id="prompt-formula" title="The Prompt Formula">
          <p>
            Structure your prompts with these four elements:
          </p>
          <ol className="list-decimal list-inside space-y-3 my-4">
            <li className="text-text-primary">
              <strong>What you want</strong>
              <span className="text-text-secondary"> — The component or feature</span>
            </li>
            <li className="text-text-primary">
              <strong>How it should look</strong>
              <span className="text-text-secondary"> — Visual design specs</span>
            </li>
            <li className="text-text-primary">
              <strong>How it should behave</strong>
              <span className="text-text-secondary"> — Interactions and states</span>
            </li>
            <li className="text-text-primary">
              <strong>What tools to use</strong>
              <span className="text-text-secondary"> — Tailwind, specific libraries, etc.</span>
            </li>
          </ol>
        </SubSection>

        <Screenshot
          src="/screenshots/lesson-7/ai-chat-prompt.png"
          alt="Chat showing a good prompt and response"
          caption="A well-structured prompt gets a well-structured response"
        />
      </Section>

      <Section id="designer-prompts" title="Designer-Specific Prompts That Work">
        <p>
          Here are some prompts that leverage your design knowledge:
        </p>

        <div className="space-y-4 my-6">
          <div className="p-4 rounded-xl bg-bg-code">
            <p className="text-white/90 text-sm font-mono">
              &ldquo;Create a card component that matches this design: 16px 
              padding, 12px border radius, subtle shadow (0 2px 8px rgba(0,0,0,0.08)), 
              white background. Include an image at the top, a title (18px, 
              semibold), and a description (14px, gray-600).&rdquo;
            </p>
          </div>

          <div className="p-4 rounded-xl bg-bg-code">
            <p className="text-white/90 text-sm font-mono">
              &ldquo;Add a smooth fade-in animation when this component mounts. 
              Use framer-motion. Duration should be 0.3 seconds with ease-out 
              easing.&rdquo;
            </p>
          </div>

          <div className="p-4 rounded-xl bg-bg-code">
            <p className="text-white/90 text-sm font-mono">
              &ldquo;Make this layout responsive. On mobile (under 768px), stack 
              the elements vertically. On desktop, display them side-by-side 
              with a 24px gap.&rdquo;
            </p>
          </div>

          <div className="p-4 rounded-xl bg-bg-code">
            <p className="text-white/90 text-sm font-mono">
              &ldquo;Change the color scheme to use these values: primary #E85D04, 
              secondary #7B2CBF, background #FDFBF7, text #2D2A24.&rdquo;
            </p>
          </div>
        </div>

        <DesignerNote variant="analogy">
          <p>
            Think of prompting like giving feedback to a junior designer. 
            &ldquo;Make it pop&rdquo; doesn&apos;t help anyone. &ldquo;Increase 
            the contrast between the button and background, and add a subtle 
            shadow to lift it off the page&rdquo; gives clear direction.
          </p>
        </DesignerNote>
      </Section>

      <Section id="using-references" title="Using @ References">
        <p>
          One of Cursor&apos;s superpowers is the ability to reference files, 
          folders, and your entire codebase in prompts. This gives the AI 
          context about your project.
        </p>

        <div className="space-y-4 my-6">
          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <div className="flex items-center gap-2 mb-2">
              <code className="text-accent-primary">@file</code>
              <span className="text-text-muted text-sm">Reference a specific file</span>
            </div>
            <p className="text-text-secondary text-sm">
              Example: &ldquo;Look at @components/Button.tsx and create a similar 
              component for links&rdquo;
            </p>
          </div>

          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <div className="flex items-center gap-2 mb-2">
              <code className="text-accent-primary">@folder</code>
              <span className="text-text-muted text-sm">Reference an entire folder</span>
            </div>
            <p className="text-text-secondary text-sm">
              Example: &ldquo;Review @components and suggest improvements to the 
              component structure&rdquo;
            </p>
          </div>

          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <div className="flex items-center gap-2 mb-2">
              <code className="text-accent-primary">@codebase</code>
              <span className="text-text-muted text-sm">Search your whole project</span>
            </div>
            <p className="text-text-secondary text-sm">
              Example: &ldquo;@codebase Where is the navigation component defined?&rdquo;
            </p>
          </div>
        </div>

        <Screenshot
          src="/screenshots/lesson-7/inline-edit.png"
          alt="Inline AI edit in action"
          caption="Select code and use Inline Edit to modify it with AI"
        />
      </Section>

      <Section id="iterating" title="Iterating on AI Output">
        <p>
          The first result is rarely perfect, and that&apos;s okay. Treat the 
          AI like a collaborator—give feedback and refine together.
        </p>

        <SubSection id="iteration-examples" title="How to Iterate">
          <div className="space-y-3 my-4">
            <div className="p-3 rounded-lg bg-bg-secondary">
              <p className="text-text-secondary text-sm">
                <strong>Too small:</strong> &ldquo;Make the padding larger—use 24px instead of 16px&rdquo;
              </p>
            </div>
            <div className="p-3 rounded-lg bg-bg-secondary">
              <p className="text-text-secondary text-sm">
                <strong>Wrong timing:</strong> &ldquo;The animation is too fast. Change it to 0.5 seconds&rdquo;
              </p>
            </div>
            <div className="p-3 rounded-lg bg-bg-secondary">
              <p className="text-text-secondary text-sm">
                <strong>Different approach:</strong> &ldquo;Actually, use CSS Grid instead of Flexbox for this layout&rdquo;
              </p>
            </div>
            <div className="p-3 rounded-lg bg-bg-secondary">
              <p className="text-text-secondary text-sm">
                <strong>Add feature:</strong> &ldquo;Now add a loading state that shows a spinner&rdquo;
              </p>
            </div>
          </div>
        </SubSection>

        <DesignerNote variant="practice">
          <p>
            <strong>Try this prompt in your project:</strong><br />
            &ldquo;Create a hero section with a large heading that says 
            &apos;Welcome&apos;, a subtitle, and a call-to-action button. Use a 
            gradient background that goes from purple to blue. Make it full 
            viewport height and center everything vertically and horizontally.&rdquo;
          </p>
        </DesignerNote>
      </Section>

      <Quiz
        question="What's the keyboard shortcut for Inline Edit in Cursor?"
        options={[
          {
            id: "a",
            text: "Cmd/Ctrl + L",
            isCorrect: false,
          },
          {
            id: "b",
            text: "Cmd/Ctrl + K",
            isCorrect: true,
          },
          {
            id: "c",
            text: "Cmd/Ctrl + P",
            isCorrect: false,
          },
          {
            id: "d",
            text: "Cmd/Ctrl + I",
            isCorrect: false,
          },
        ]}
        explanation="Cmd/Ctrl + K opens Inline Edit, which lets you modify code directly where your cursor is. It's perfect for quick changes to existing code."
      />
    </>
  ),
};
