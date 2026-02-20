import { CodeBlock } from "@/components/ui/CodeBlock";
import { DesignerNote } from "@/components/ui/DesignerNote";
import { Screenshot } from "@/components/ui/Screenshot";
import { Quiz } from "@/components/ui/Quiz";
import { Section, SubSection } from "@/components/layout/LessonLayout";

export const lesson4Content = {
  tocItems: [
    { id: "folder-equals-project", text: "The Folder = Your Project", level: 2 },
    { id: "file-types", text: "File Types You'll See", level: 2 },
    { id: "nextjs-anatomy", text: "Anatomy of a Next.js Project", level: 2 },
    { id: "node-modules-mystery", text: "The node_modules Mystery", level: 2 },
  ],
  content: (
    <>
      <Section id="folder-equals-project" title="The Folder = Your Project">
        <p>
          In the world of code, one folder equals one project. Everything your 
          project needs—all the code, images, configuration files—lives inside 
          this single folder.
        </p>

        <p>
          When you open a folder in Cursor, you&apos;re telling it: &ldquo;This is 
          my project. Help me work on everything inside here.&rdquo;
        </p>

        <DesignerNote variant="analogy">
          <p>
            Think of a project folder like a Figma file. Just as a Figma file 
            contains all your frames, components, and styles, a project folder 
            contains all your code files, assets, and configuration. One folder 
            = one complete project.
          </p>
        </DesignerNote>

        <p>
          This is why we created a <code>Projects</code> folder in the last 
          lesson. Each project you create will be its own folder inside 
          <code>Projects</code>:
        </p>

        <CodeBlock
          code={`Documents/
└── Projects/
    ├── my-portfolio/        ← One project
    ├── client-prototype/    ← Another project
    └── learning-cursor/     ← Yet another project`}
          language="bash"
          showLineNumbers={false}
        />
      </Section>

      <Section id="file-types" title="File Types You'll See">
        <p>
          Unlike design tools where everything is in one file format, code 
          projects have many different file types. Each serves a specific purpose.
        </p>

        <div className="overflow-x-auto my-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-text-muted/20">
                <th className="text-left py-3 px-4 font-semibold text-text-primary">
                  Extension
                </th>
                <th className="text-left py-3 px-4 font-semibold text-text-primary">
                  What It Is
                </th>
                <th className="text-left py-3 px-4 font-semibold text-text-muted">
                  Designer Translation
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-text-muted/10">
                <td className="py-3 px-4">
                  <code className="text-accent-primary">.tsx / .jsx</code>
                </td>
                <td className="py-3 px-4 text-text-primary">
                  React components
                </td>
                <td className="py-3 px-4 text-text-muted">
                  Your UI building blocks (like Figma components)
                </td>
              </tr>
              <tr className="border-b border-text-muted/10">
                <td className="py-3 px-4">
                  <code className="text-accent-primary">.css</code>
                </td>
                <td className="py-3 px-4 text-text-primary">
                  Stylesheets
                </td>
                <td className="py-3 px-4 text-text-muted">
                  Colors, fonts, spacing (like your Figma styles)
                </td>
              </tr>
              <tr className="border-b border-text-muted/10">
                <td className="py-3 px-4">
                  <code className="text-accent-primary">.json</code>
                </td>
                <td className="py-3 px-4 text-text-primary">
                  Configuration/data
                </td>
                <td className="py-3 px-4 text-text-muted">
                  Settings and structured information
                </td>
              </tr>
              <tr className="border-b border-text-muted/10">
                <td className="py-3 px-4">
                  <code className="text-accent-primary">.md</code>
                </td>
                <td className="py-3 px-4 text-text-primary">
                  Markdown documentation
                </td>
                <td className="py-3 px-4 text-text-muted">
                  README files and notes
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4">
                  <code className="text-accent-primary">.ts / .js</code>
                </td>
                <td className="py-3 px-4 text-text-primary">
                  Logic/functionality
                </td>
                <td className="py-3 px-4 text-text-muted">
                  Behind-the-scenes code (like Figma plugins)
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <DesignerNote variant="tip">
          <p>
            The <code>x</code> in <code>.tsx</code> and <code>.jsx</code> stands 
            for &ldquo;XML&rdquo;—it means the file can contain HTML-like syntax 
            mixed with JavaScript. The <code>t</code> means TypeScript, which 
            adds extra safety features. Don&apos;t worry about memorizing this; 
            Cursor handles the details.
          </p>
        </DesignerNote>

        <Screenshot
          src="/screenshots/lesson-4/file-open.png"
          alt="A file open in the Cursor editor"
          caption="Click a file in the sidebar to open it in the editor"
        />

        <Screenshot
          src="/screenshots/lesson-4/multiple-tabs.png"
          alt="Multiple files open as tabs"
          caption="Open multiple files at once—they appear as tabs at the top"
        />
      </Section>

      <Section id="nextjs-anatomy" title="Anatomy of a Next.js Project">
        <p>
          When you create a Next.js project (which we&apos;ll do in Lesson 6), 
          you&apos;ll see a specific folder structure. Here&apos;s what each 
          part does:
        </p>

        <CodeBlock
          code={`my-project/
├── app/                  ← Your pages live here
│   ├── page.tsx          ← Homepage (shows at /)
│   ├── layout.tsx        ← Wrapper for all pages
│   └── globals.css       ← Global styles
├── components/           ← Reusable UI pieces
├── public/               ← Images, fonts, static files
├── package.json          ← Project info & dependencies
├── node_modules/         ← Installed packages (ignore this!)
└── next.config.js        ← Next.js settings`}
          language="bash"
          showLineNumbers={false}
        />

        <SubSection id="app-folder" title="The app/ Folder">
          <p>
            This is where your pages live. In Next.js, the folder structure 
            determines your URLs:
          </p>
          <ul className="list-disc list-inside space-y-2 text-text-secondary my-4">
            <li><code>app/page.tsx</code> → Your homepage (yoursite.com)</li>
            <li><code>app/about/page.tsx</code> → About page (yoursite.com/about)</li>
            <li><code>app/blog/page.tsx</code> → Blog page (yoursite.com/blog)</li>
          </ul>
        </SubSection>

        <SubSection id="components-folder" title="The components/ Folder">
          <p>
            This is where you&apos;ll put reusable UI pieces—buttons, cards, 
            navigation bars. Think of it like your Figma component library.
          </p>
        </SubSection>

        <SubSection id="public-folder" title="The public/ Folder">
          <p>
            Static files like images go here. Anything in <code>public/</code> 
            can be accessed directly by URL. For example, 
            <code>public/logo.png</code> would be available at 
            <code>yoursite.com/logo.png</code>.
          </p>
        </SubSection>

        <Screenshot
          src="/screenshots/lesson-4/file-tree.png"
          alt="Next.js project structure in Cursor sidebar"
          caption="A typical Next.js project structure as seen in Cursor's sidebar"
        />

        <DesignerNote variant="analogy">
          <p>
            Think of folders like Figma pages, and files like frames. Your 
            <code>components/</code> folder is like your design system symbols—
            reusable pieces you can drop in anywhere. The <code>app/</code> 
            folder contains your actual screens/pages.
          </p>
        </DesignerNote>
      </Section>

      <Section id="node-modules-mystery" title="The node_modules Mystery">
        <p>
          When you look at your project, you&apos;ll notice a folder called 
          <code>node_modules</code>. It&apos;s probably huge—sometimes hundreds 
          of megabytes. Don&apos;t panic!
        </p>

        <div className="p-6 rounded-xl bg-warning/10 border border-warning/30 my-6">
          <h4 className="font-semibold text-warning mb-2">
            Important: Never edit node_modules
          </h4>
          <p className="text-text-secondary">
            This folder contains all the code from packages you install. It&apos;s 
            automatically generated and should never be edited manually. Think 
            of it like the engine of a car—you don&apos;t need to understand how 
            it works to drive.
          </p>
        </div>

        <p>
          Here&apos;s what you need to know about <code>node_modules</code>:
        </p>

        <ul className="list-disc list-inside space-y-2 text-text-secondary my-4">
          <li>
            <strong>It&apos;s huge:</strong> Can be hundreds of MB. This is normal.
          </li>
          <li>
            <strong>Never edit it:</strong> Changes will be overwritten.
          </li>
          <li>
            <strong>Never commit it:</strong> It&apos;s automatically excluded from 
            version control.
          </li>
          <li>
            <strong>It&apos;s regeneratable:</strong> Delete it anytime, run 
            <code>npm install</code>, and it comes back.
          </li>
        </ul>

        <DesignerNote variant="comfort">
          <p>
            You can completely ignore <code>node_modules</code>. In fact, Cursor 
            often hides it from the sidebar by default. If you see it, just 
            pretend it&apos;s not there. The only time you&apos;ll interact with 
            it is when troubleshooting—and even then, the fix is usually 
            &ldquo;delete it and reinstall.&rdquo;
          </p>
        </DesignerNote>
      </Section>

      <Quiz
        question="In a Next.js project, where do your page files live?"
        options={[
          {
            id: "a",
            text: "In the node_modules/ folder",
            isCorrect: false,
          },
          {
            id: "b",
            text: "In the public/ folder",
            isCorrect: false,
          },
          {
            id: "c",
            text: "In the app/ folder",
            isCorrect: true,
          },
          {
            id: "d",
            text: "In the components/ folder",
            isCorrect: false,
          },
        ]}
        explanation="The app/ folder is where your pages live in Next.js. The folder structure inside app/ determines your URL structure. For example, app/about/page.tsx creates the /about page."
      />
    </>
  ),
};
