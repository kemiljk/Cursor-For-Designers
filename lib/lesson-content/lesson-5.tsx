import { CodeBlock } from "@/components/ui/CodeBlock";
import { DesignerNote } from "@/components/ui/DesignerNote";
import { Screenshot } from "@/components/ui/Screenshot";
import { Quiz } from "@/components/ui/Quiz";
import { Section, SubSection } from "@/components/layout/LessonLayout";

export const lesson5Content = {
  tocItems: [
    { id: "what-is-terminal", text: "What is the Terminal?", level: 2 },
    { id: "opening-terminal", text: "Opening the Terminal in Cursor", level: 2 },
    { id: "first-commands", text: "Your First Commands", level: 2 },
    { id: "commands-youll-use", text: "The Commands You'll Actually Use", level: 2 },
    { id: "when-things-go-wrong", text: "When Things Go Wrong", level: 2 },
  ],
  content: (
    <>
      <Section id="what-is-terminal" title="What is the Terminal?">
        <p>
          The terminal is a text-based way to control your computer. Instead of 
          clicking through menus and folders, you type commands. It might seem 
          old-school, but it&apos;s actually faster for many tasks—and it&apos;s 
          required for modern web development.
        </p>

        <p>
          Think of it like keyboard shortcuts, but for everything. Just as 
          <kbd>Cmd</kbd>+<kbd>C</kbd> is faster than right-click → Copy, terminal 
          commands are faster than navigating through Finder or File Explorer.
        </p>

        <DesignerNote variant="analogy">
          <p>
            The terminal is like the search bar in Figma or Spotlight on Mac. 
            You type what you want, and it happens. Except instead of searching, 
            you&apos;re giving instructions: &ldquo;Go to this folder,&rdquo; 
            &ldquo;Install this package,&rdquo; &ldquo;Start my project.&rdquo;
          </p>
        </DesignerNote>

        <p>
          Good news: you only need to know about 5-6 commands for everything 
          we&apos;ll do in this course. The AI can help with anything else.
        </p>
      </Section>

      <Section id="opening-terminal" title="Opening the Terminal in Cursor">
        <p>
          Cursor has a built-in terminal, so you don&apos;t need to open a 
          separate app. Here&apos;s how to access it:
        </p>

        <div className="space-y-3 my-6">
          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <h5 className="font-semibold text-text-primary mb-2">Option 1: Keyboard Shortcut</h5>
            <p className="text-text-secondary">
              Press <kbd className="px-2 py-1 rounded bg-text-primary text-white text-xs">Cmd/Ctrl</kbd> + <kbd className="px-2 py-1 rounded bg-text-primary text-white text-xs">`</kbd> (the backtick key, usually above Tab)
            </p>
          </div>
          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <h5 className="font-semibold text-text-primary mb-2">Option 2: Menu</h5>
            <p className="text-text-secondary">
              Go to View → Terminal in the menu bar
            </p>
          </div>
        </div>

        <p>
          The terminal opens at the bottom of Cursor. You&apos;ll see a blinking 
          cursor waiting for your commands.
        </p>

        <Screenshot
          src="/screenshots/lesson-5/terminal-panel.png"
          alt="Terminal panel in Cursor"
          caption="The terminal panel appears at the bottom of Cursor"
        />
      </Section>

      <Section id="first-commands" title="Your First Commands">
        <p>
          Let&apos;s learn the basic navigation commands. These work on both 
          Mac and Windows (with slight variations).
        </p>

        <div className="space-y-6 my-6">
          <div className="p-4 rounded-xl bg-bg-code">
            <div className="flex items-center gap-3 mb-2">
              <code className="text-accent-primary font-mono">pwd</code>
              <span className="text-white/50 text-sm">Print Working Directory</span>
            </div>
            <p className="text-white/70 text-sm mb-3">
              Shows you where you currently are in the file system.
            </p>
            <CodeBlock
              code={`pwd
# Output: /Users/yourname/Documents/Projects`}
              language="bash"
              showLineNumbers={false}
            />
          </div>

          <div className="p-4 rounded-xl bg-bg-code">
            <div className="flex items-center gap-3 mb-2">
              <code className="text-accent-primary font-mono">ls</code>
              <span className="text-white/50 text-sm">List</span>
            </div>
            <p className="text-white/70 text-sm mb-3">
              Shows what files and folders are in your current location.
            </p>
            <CodeBlock
              code={`ls
# Output: my-project  another-project  notes.txt`}
              language="bash"
              showLineNumbers={false}
            />
          </div>

          <div className="p-4 rounded-xl bg-bg-code">
            <div className="flex items-center gap-3 mb-2">
              <code className="text-accent-primary font-mono">cd folder-name</code>
              <span className="text-white/50 text-sm">Change Directory</span>
            </div>
            <p className="text-white/70 text-sm mb-3">
              Move into a folder. Use <code>cd ..</code> to go back up one level.
            </p>
            <CodeBlock
              code={`cd my-project     # Go into my-project folder
cd ..             # Go back up one level
cd ~/Documents    # Go to Documents (~ means home folder)`}
              language="bash"
              showLineNumbers={false}
            />
          </div>

          <div className="p-4 rounded-xl bg-bg-code">
            <div className="flex items-center gap-3 mb-2">
              <code className="text-accent-primary font-mono">clear</code>
              <span className="text-white/50 text-sm">Clear Screen</span>
            </div>
            <p className="text-white/70 text-sm mb-3">
              Cleans up the terminal screen when it gets cluttered.
            </p>
            <CodeBlock
              code={`clear
# Terminal is now clean!`}
              language="bash"
              showLineNumbers={false}
            />
          </div>
        </div>

        <DesignerNote variant="tip">
          <p>
            Pro tip: Press <kbd>Tab</kbd> while typing a folder name, and the 
            terminal will auto-complete it for you. This saves typing and 
            prevents typos.
          </p>
        </DesignerNote>
      </Section>

      <Section id="commands-youll-use" title="The Commands You'll Actually Use">
        <p>
          For web development, you&apos;ll use these npm commands constantly. 
          npm is the &ldquo;app store&rdquo; for code packages.
        </p>

        <div className="space-y-4 my-6">
          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <CodeBlock
              code={`npm install`}
              language="bash"
              showLineNumbers={false}
            />
            <p className="text-text-secondary text-sm mt-3">
              <strong>When to use:</strong> After downloading a project, or when 
              you see &ldquo;node_modules not found&rdquo; errors. This installs 
              all the packages the project needs.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <CodeBlock
              code={`npm run dev`}
              language="bash"
              showLineNumbers={false}
            />
            <p className="text-text-secondary text-sm mt-3">
              <strong>When to use:</strong> To start your project locally. This 
              runs a development server so you can see your work in the browser.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
            <CodeBlock
              code={`npm install package-name`}
              language="bash"
              showLineNumbers={false}
            />
            <p className="text-text-secondary text-sm mt-3">
              <strong>When to use:</strong> To add a new package to your project. 
              Replace &ldquo;package-name&rdquo; with the actual package, like 
              <code>npm install framer-motion</code>.
            </p>
          </div>
        </div>

        <DesignerNote variant="comfort">
          <p>
            That&apos;s really it! <code>npm install</code>, <code>npm run dev</code>, 
            and <code>npm install [package]</code>. These three commands will 
            cover 90% of what you need. The AI can help with anything else.
          </p>
        </DesignerNote>
      </Section>

      <Section id="when-things-go-wrong" title="When Things Go Wrong">
        <p>
          You&apos;ll see error messages. They&apos;re often red and scary-looking. 
          Here&apos;s the thing: red text isn&apos;t always bad, and error messages 
          usually tell you exactly what&apos;s wrong.
        </p>

        <SubSection id="reading-errors" title="Reading Error Messages">
          <p>
            Error messages follow a pattern:
          </p>
          <ol className="list-decimal list-inside space-y-2 text-text-secondary my-4">
            <li><strong>What went wrong</strong> — Usually the first line</li>
            <li><strong>Where it happened</strong> — File name and line number</li>
            <li><strong>Suggestions</strong> — Often includes &ldquo;Did you mean...?&rdquo; or &ldquo;Try running...&rdquo;</li>
          </ol>
        </SubSection>

        <Screenshot
          src="/screenshots/lesson-5/terminal-ls-command.png"
          alt="Terminal showing ls command output"
          caption="The ls command shows you files and folders in the current directory"
        />

        <SubSection id="common-fixes" title="Common Fixes">
          <div className="space-y-3 my-4">
            <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
              <h5 className="font-semibold text-text-primary mb-2">
                &ldquo;Module not found&rdquo; or &ldquo;Cannot find module&rdquo;
              </h5>
              <p className="text-text-secondary text-sm">
                Run <code>npm install</code> to install missing packages.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
              <h5 className="font-semibold text-text-primary mb-2">
                &ldquo;Port 3000 is already in use&rdquo;
              </h5>
              <p className="text-text-secondary text-sm">
                Another project is running. Close it or use a different port.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
              <h5 className="font-semibold text-text-primary mb-2">
                Everything is broken and nothing makes sense
              </h5>
              <p className="text-text-secondary text-sm">
                Delete <code>node_modules</code> folder and run <code>npm install</code> 
                again. The classic &ldquo;turn it off and on again.&rdquo;
              </p>
            </div>
          </div>
        </SubSection>

        <DesignerNote variant="tip">
          <p>
            When you see an error you don&apos;t understand, copy the entire 
            error message and paste it into Cursor&apos;s AI chat. Ask: 
            &ldquo;What does this error mean and how do I fix it?&rdquo; The AI 
            is excellent at explaining errors.
          </p>
        </DesignerNote>
      </Section>

      <Quiz
        question="What command do you run to start a Next.js project locally?"
        options={[
          {
            id: "a",
            text: "npm start",
            isCorrect: false,
          },
          {
            id: "b",
            text: "npm run dev",
            isCorrect: true,
          },
          {
            id: "c",
            text: "npm install",
            isCorrect: false,
          },
          {
            id: "d",
            text: "npm build",
            isCorrect: false,
          },
        ]}
        explanation="npm run dev starts the development server, which lets you see your project in the browser at localhost:3000. You'll use this command every time you work on your project."
      />
    </>
  ),
};
