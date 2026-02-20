import { CodeBlock } from "@/components/ui/CodeBlock";
import { DesignerNote } from "@/components/ui/DesignerNote";
import { Screenshot, AnnotatedScreenshot } from "@/components/ui/Screenshot";
import { Quiz } from "@/components/ui/Quiz";
import { Section, SubSection } from "@/components/layout/LessonLayout";

export const lesson3Content = {
  tocItems: [
    { id: "the-big-picture", text: "The Big Picture", level: 2 },
    { id: "the-sidebar", text: "The Sidebar (Your File Browser)", level: 2 },
    { id: "the-editor", text: "The Editor (Your Canvas)", level: 2 },
    { id: "the-ai-chat", text: "The AI Chat (Your Assistant)", level: 2 },
    { id: "keyboard-shortcuts", text: "Keyboard Shortcuts Cheatsheet", level: 2 },
  ],
  content: (
    <>
      <Section id="the-big-picture" title="The Big Picture">
        <p>
          When you open Cursor, you&apos;ll see an interface that might look 
          intimidating at first. Don&apos;t worry—it&apos;s actually quite logical 
          once you understand the layout. Let&apos;s break it down.
        </p>

        <p>
          The Cursor interface has four main areas:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
          <div className="p-4 rounded-xl bg-accent-primary/5 border border-accent-primary/20">
            <span className="text-accent-primary font-bold">1. Sidebar</span>
            <p className="text-text-secondary text-sm mt-1">
              Your file browser—navigate your project here
            </p>
          </div>
          <div className="p-4 rounded-xl bg-accent-secondary/5 border border-accent-secondary/20">
            <span className="text-accent-secondary font-bold">2. Editor</span>
            <p className="text-text-secondary text-sm mt-1">
              Where you write and view code
            </p>
          </div>
          <div className="p-4 rounded-xl bg-success/5 border border-success/20">
            <span className="text-success font-bold">3. Terminal</span>
            <p className="text-text-secondary text-sm mt-1">
              Run commands (we&apos;ll learn this soon)
            </p>
          </div>
          <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
            <span className="text-warning font-bold">4. AI Chat</span>
            <p className="text-text-secondary text-sm mt-1">
              Your AI assistant panel
            </p>
          </div>
        </div>

        <Screenshot
          src="/screenshots/lesson-3/full-interface.png"
          alt="Cursor interface with annotated sections"
          caption="The four main areas of the Cursor interface"
        />
      </Section>

      <Section id="the-sidebar" title="The Sidebar (Your File Browser)">
        <p>
          The sidebar on the left is like Finder on Mac or File Explorer on 
          Windows, but specifically for your project. This is where you&apos;ll:
        </p>

        <ul className="list-disc list-inside space-y-2 text-text-secondary my-4">
          <li>See all the files and folders in your project</li>
          <li>Create new files and folders</li>
          <li>Rename or delete items</li>
          <li>Drag files to reorganize your structure</li>
        </ul>

        <DesignerNote variant="analogy">
          <p>
            Think of the sidebar like the Layers panel in Figma. It shows you 
            the structure of your project, and you can click on items to select 
            them and see their contents in the main area.
          </p>
        </DesignerNote>

        <SubSection id="sidebar-actions" title="Common Sidebar Actions">
          <div className="space-y-3 my-4">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-bg-secondary">
              <span className="font-mono text-sm bg-text-primary text-white px-2 py-1 rounded">
                Right-click
              </span>
              <span className="text-text-secondary text-sm">
                Opens a context menu with options like New File, New Folder, Rename, Delete
              </span>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-bg-secondary">
              <span className="font-mono text-sm bg-text-primary text-white px-2 py-1 rounded">
                Double-click
              </span>
              <span className="text-text-secondary text-sm">
                Opens a file in the editor (single-click just previews it)
              </span>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-bg-secondary">
              <span className="font-mono text-sm bg-text-primary text-white px-2 py-1 rounded">
                Drag & Drop
              </span>
              <span className="text-text-secondary text-sm">
                Move files between folders to reorganize
              </span>
            </div>
          </div>
        </SubSection>

        <Screenshot
          src="/screenshots/lesson-3/sidebar-explorer.png"
          alt="Cursor sidebar with file tree expanded"
          caption="The sidebar showing a typical project structure"
        />
      </Section>

      <Section id="the-editor" title="The Editor (Your Canvas)">
        <p>
          The editor is the large central area where you&apos;ll spend most of 
          your time. This is where code files open and where you&apos;ll make 
          changes.
        </p>

        <SubSection id="editor-features" title="Key Features">
          <div className="space-y-4 my-6">
            <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
              <h5 className="font-semibold text-text-primary mb-2">Tabs</h5>
              <p className="text-text-secondary text-sm">
                Like browser tabs, you can have multiple files open at once. 
                Click a tab to switch between files. The dot on a tab means 
                the file has unsaved changes.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
              <h5 className="font-semibold text-text-primary mb-2">Line Numbers</h5>
              <p className="text-text-secondary text-sm">
                The numbers on the left side help you navigate. When you ask 
                the AI for help, you can reference specific lines like 
                &ldquo;there&apos;s an error on line 42.&rdquo;
              </p>
            </div>

            <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
              <h5 className="font-semibold text-text-primary mb-2">Syntax Highlighting</h5>
              <p className="text-text-secondary text-sm">
                Different parts of code are colored differently. This isn&apos;t 
                just pretty—it helps you understand the structure. Keywords, 
                strings, functions, and comments all have distinct colors.
              </p>
            </div>
          </div>
        </SubSection>

        <DesignerNote variant="tip">
          <p>
            You can split the editor to view multiple files side by side. 
            Drag a tab to the right edge of the editor, and it&apos;ll create 
            a split view. Super useful when you&apos;re referencing one file 
            while editing another.
          </p>
        </DesignerNote>
      </Section>

      <Section id="the-ai-chat" title="The AI Chat (Your Assistant)">
        <p>
          This is where the magic happens. The AI Chat panel is your direct 
          line to Cursor&apos;s AI assistant.
        </p>

        <p>
          Open it anytime with <kbd>Cmd</kbd>+<kbd>L</kbd> (Mac) or{" "}
          <kbd>Ctrl</kbd>+<kbd>L</kbd> (Windows).
        </p>

        <SubSection id="what-you-can-do" title="What You Can Do in Chat">
          <ul className="list-disc list-inside space-y-2 text-text-secondary my-4">
            <li>
              <strong>Ask questions:</strong> &ldquo;What does this function do?&rdquo;
            </li>
            <li>
              <strong>Request changes:</strong> &ldquo;Make this button larger and add a hover effect&rdquo;
            </li>
            <li>
              <strong>Get explanations:</strong> &ldquo;Why am I getting this error?&rdquo;
            </li>
            <li>
              <strong>Generate code:</strong> &ldquo;Create a card component with an image and title&rdquo;
            </li>
          </ul>
        </SubSection>

        <p>
          The AI can see your code, so it understands context. If you select 
          some code before opening chat, it&apos;ll know you&apos;re asking about 
          that specific selection.
        </p>

        <Screenshot
          src="/screenshots/lesson-3/command-palette.png"
          alt="Cursor command palette"
          caption="The Command Palette lets you access any command quickly"
        />

        <DesignerNote variant="analogy">
          <p>
            Think of the AI Chat like having a senior developer sitting next 
            to you. You can ask them anything, show them your code, and get 
            immediate feedback. Except this developer has infinite patience 
            and is available 24/7.
          </p>
        </DesignerNote>
      </Section>

      <Section id="keyboard-shortcuts" title="Keyboard Shortcuts Cheatsheet">
        <p>
          You don&apos;t need to memorize all of these right now, but these are 
          the shortcuts you&apos;ll use most often:
        </p>

        <div className="overflow-x-auto my-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-text-muted/20">
                <th className="text-left py-3 px-4 font-semibold text-text-primary">
                  Shortcut
                </th>
                <th className="text-left py-3 px-4 font-semibold text-text-primary">
                  Action
                </th>
                <th className="text-left py-3 px-4 font-semibold text-text-muted">
                  When to Use
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-text-muted/10">
                <td className="py-3 px-4">
                  <kbd className="px-2 py-1 rounded bg-bg-secondary text-xs">Cmd/Ctrl</kbd> + <kbd className="px-2 py-1 rounded bg-bg-secondary text-xs">P</kbd>
                </td>
                <td className="py-3 px-4 text-text-primary">Quick Open File</td>
                <td className="py-3 px-4 text-text-muted">Jump to any file by typing its name</td>
              </tr>
              <tr className="border-b border-text-muted/10">
                <td className="py-3 px-4">
                  <kbd className="px-2 py-1 rounded bg-bg-secondary text-xs">Cmd/Ctrl</kbd> + <kbd className="px-2 py-1 rounded bg-bg-secondary text-xs">L</kbd>
                </td>
                <td className="py-3 px-4 text-text-primary">Open AI Chat</td>
                <td className="py-3 px-4 text-text-muted">Ask questions, get help</td>
              </tr>
              <tr className="border-b border-text-muted/10">
                <td className="py-3 px-4">
                  <kbd className="px-2 py-1 rounded bg-bg-secondary text-xs">Cmd/Ctrl</kbd> + <kbd className="px-2 py-1 rounded bg-bg-secondary text-xs">K</kbd>
                </td>
                <td className="py-3 px-4 text-text-primary">AI Inline Edit</td>
                <td className="py-3 px-4 text-text-muted">Modify selected code with AI</td>
              </tr>
              <tr className="border-b border-text-muted/10">
                <td className="py-3 px-4">
                  <kbd className="px-2 py-1 rounded bg-bg-secondary text-xs">Cmd/Ctrl</kbd> + <kbd className="px-2 py-1 rounded bg-bg-secondary text-xs">S</kbd>
                </td>
                <td className="py-3 px-4 text-text-primary">Save</td>
                <td className="py-3 px-4 text-text-muted">Save the current file</td>
              </tr>
              <tr>
                <td className="py-3 px-4">
                  <kbd className="px-2 py-1 rounded bg-bg-secondary text-xs">Cmd/Ctrl</kbd> + <kbd className="px-2 py-1 rounded bg-bg-secondary text-xs">`</kbd>
                </td>
                <td className="py-3 px-4 text-text-primary">Toggle Terminal</td>
                <td className="py-3 px-4 text-text-muted">Show/hide the terminal panel</td>
              </tr>
            </tbody>
          </table>
        </div>

        <Screenshot
          src="/screenshots/lesson-3/quick-open.png"
          alt="Quick Open dialog in Cursor"
          caption="Quick Open (Cmd/Ctrl + P) lets you jump to any file by typing its name"
        />

        <DesignerNote variant="comfort">
          <p>
            Start with just <kbd>Cmd/Ctrl</kbd>+<kbd>L</kbd> for AI Chat and{" "}
            <kbd>Cmd/Ctrl</kbd>+<kbd>S</kbd> for Save. These two will get you 
            through most situations. Add more shortcuts to your toolkit as 
            you get comfortable.
          </p>
        </DesignerNote>
      </Section>

      <Quiz
        question="What keyboard shortcut opens the AI Chat in Cursor?"
        options={[
          {
            id: "a",
            text: "Cmd/Ctrl + K",
            isCorrect: false,
          },
          {
            id: "b",
            text: "Cmd/Ctrl + P",
            isCorrect: false,
          },
          {
            id: "c",
            text: "Cmd/Ctrl + L",
            isCorrect: true,
          },
          {
            id: "d",
            text: "Cmd/Ctrl + S",
            isCorrect: false,
          },
        ]}
        explanation="Cmd/Ctrl + L opens the AI Chat panel where you can ask questions, request code changes, and get explanations. It's one of the most important shortcuts to remember!"
      />
    </>
  ),
};
