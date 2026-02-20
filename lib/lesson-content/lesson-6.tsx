import { CodeBlock } from '@/components/ui/CodeBlock';
import { DesignerNote } from '@/components/ui/DesignerNote';
import { Screenshot } from '@/components/ui/Screenshot';
import { Quiz } from '@/components/ui/Quiz';
import { Section, SubSection } from '@/components/layout/LessonLayout';

export const lesson6Content = {
  tocItems: [
    { id: 'creating-project', text: 'Creating a New Project', level: 2 },
    { id: 'opening-project', text: 'Opening Your Project', level: 2 },
    { id: 'running-project', text: 'Running Your Project', level: 2 },
    { id: 'first-change', text: 'Making Your First Change', level: 2 },
    { id: 'hot-reload', text: 'Understanding Hot Reload', level: 2 },
  ],
  content: (
    <>
      <Section
        id='creating-project'
        title='Creating a New Project'
      >
        <p>
          This is it—the moment you create your first real web project. We&apos;ll use Next.js, a
          popular framework that makes building websites easier.
        </p>

        <SubSection
          id='navigate-to-projects'
          title='Step 1: Navigate to Your Projects Folder'
        >
          <p>
            Open Cursor&apos;s terminal (<kbd>Cmd/Ctrl</kbd> + <kbd>`</kbd>) and navigate to your
            Projects folder:
          </p>
          <CodeBlock
            code={`cd ~/Documents/Projects`}
            language='bash'
            showLineNumbers={false}
          />
          <p className='text-text-secondary text-sm mt-2'>
            If you created your Projects folder somewhere else, adjust the path accordingly.
          </p>
        </SubSection>

        <SubSection
          id='run-create-next-app'
          title='Step 2: Create the Project'
        >
          <p>Run this command to create a new Next.js project:</p>
          <CodeBlock
            code={`npx create-next-app@latest my-first-prototype`}
            language='bash'
            showLineNumbers={false}
          />
          <p className='text-text-secondary text-sm mt-2'>
            This downloads and runs the Next.js project creator. You can replace
            &ldquo;my-first-prototype&rdquo; with any name you like (no spaces!).
          </p>
        </SubSection>

        <SubSection
          id='answer-prompts'
          title='Step 3: Answer the Setup Questions'
        >
          <p>You&apos;ll be asked several questions. Here are the recommended answers:</p>
          <div className='overflow-x-auto my-4'>
            <table className='w-full text-sm'>
              <thead>
                <tr className='border-b border-text-muted/20'>
                  <th className='text-left py-3 px-4 font-semibold text-text-primary'>Question</th>
                  <th className='text-left py-3 px-4 font-semibold text-accent-primary'>Answer</th>
                </tr>
              </thead>
              <tbody>
                <tr className='border-b border-text-muted/10'>
                  <td className='py-3 px-4 text-text-secondary'>
                    Would you like to use TypeScript?
                  </td>
                  <td className='py-3 px-4 text-text-primary font-medium'>Yes ✓</td>
                </tr>
                <tr className='border-b border-text-muted/10'>
                  <td className='py-3 px-4 text-text-secondary'>Would you like to use ESLint?</td>
                  <td className='py-3 px-4 text-text-primary font-medium'>Yes ✓</td>
                </tr>
                <tr className='border-b border-text-muted/10'>
                  <td className='py-3 px-4 text-text-secondary'>
                    Would you like to use Tailwind CSS?
                  </td>
                  <td className='py-3 px-4 text-text-primary font-medium'>Yes ✓</td>
                </tr>
                <tr className='border-b border-text-muted/10'>
                  <td className='py-3 px-4 text-text-secondary'>
                    Would you like to use `src/` directory?
                  </td>
                  <td className='py-3 px-4 text-text-primary font-medium'>No</td>
                </tr>
                <tr className='border-b border-text-muted/10'>
                  <td className='py-3 px-4 text-text-secondary'>
                    Would you like to use App Router?
                  </td>
                  <td className='py-3 px-4 text-text-primary font-medium'>Yes ✓</td>
                </tr>
                <tr>
                  <td className='py-3 px-4 text-text-secondary'>
                    Would you like to customize the default import alias?
                  </td>
                  <td className='py-3 px-4 text-text-primary font-medium'>No</td>
                </tr>
              </tbody>
            </table>
          </div>

          <DesignerNote variant='tip'>
            <p>
              <strong>Why TypeScript?</strong> It helps Cursor understand your code better, leading
              to smarter AI suggestions. <strong>Why Tailwind?</strong> It lets you style elements
              directly in your HTML, which feels more intuitive for designers.
            </p>
          </DesignerNote>
        </SubSection>

        <Screenshot
          src='/screenshots/lesson-6/create-next-app-command.png'
          alt='Terminal showing create-next-app running'
          caption='The setup process takes about a minute'
        />
      </Section>

      <Section
        id='opening-project'
        title='Opening Your Project'
      >
        <p>Once the setup completes, you need to open the project in Cursor.</p>

        <div className='space-y-3 my-6'>
          <div className='p-4 rounded-xl bg-bg-secondary border border-text-muted/10'>
            <h5 className='font-semibold text-text-primary mb-2'>Option 1: From Cursor</h5>
            <p className='text-text-secondary text-sm'>
              Go to File → Open Folder, then navigate to and select your
              <code>my-first-prototype</code> folder.
            </p>
          </div>
          <div className='p-4 rounded-xl bg-bg-secondary border border-text-muted/10'>
            <h5 className='font-semibold text-text-primary mb-2'>Option 2: Drag and Drop</h5>
            <p className='text-text-secondary text-sm'>
              Find the folder in Finder/Explorer and drag it onto the Cursor icon.
            </p>
          </div>
          <div className='p-4 rounded-xl bg-bg-secondary border border-text-muted/10'>
            <h5 className='font-semibold text-text-primary mb-2'>Option 3: From Terminal</h5>
            <p className='text-text-secondary text-sm'>
              In the terminal, run: <code>cd my-first-prototype && code .</code>
            </p>
          </div>
        </div>

        <p>Once open, you should see the project files in the sidebar.</p>

        <Screenshot
          src='/screenshots/lesson-6/project-structure.png'
          alt='Project opened in Cursor showing file tree'
          caption='Your project is now open in Cursor'
        />
      </Section>

      <Section
        id='running-project'
        title='Running Your Project'
      >
        <p>Now for the exciting part—let&apos;s see your project in action!</p>

        <SubSection
          id='start-dev-server'
          title='Start the Development Server'
        >
          <p>In the terminal (make sure you&apos;re in the project folder), run:</p>
          <CodeBlock
            code={`npm run dev`}
            language='bash'
            showLineNumbers={false}
          />
          <p className='text-text-secondary text-sm mt-2'>
            You&apos;ll see some output, and eventually a message saying your server is running.
          </p>
        </SubSection>

        <SubSection
          id='view-in-browser'
          title='View in Browser'
        >
          <p>Open your web browser and go to:</p>
          <div className='p-4 rounded-xl bg-bg-code my-4'>
            <code className='text-accent-primary text-lg'>http://localhost:3000</code>
          </div>
          <p>
            🎉 <strong>You&apos;re running a website!</strong> You should see the default Next.js
            welcome page.
          </p>
        </SubSection>

        <Screenshot
          src='/screenshots/lesson-6/my-first-app.png'
          alt='Browser showing Next.js welcome page'
          caption='Your first web application is alive!'
        />

        <DesignerNote variant='milestone'>
          <p>
            Take a moment to appreciate this. You just created a real web application that&apos;s
            running on your computer. Most people never get this far. You&apos;re already ahead of
            the curve!
          </p>
        </DesignerNote>
      </Section>

      <Section
        id='first-change'
        title='Making Your First Change'
      >
        <p>Let&apos;s make a change to prove this is really your project.</p>

        <SubSection
          id='open-page-file'
          title='Step 1: Open the Page File'
        >
          <p>
            In the sidebar, navigate to <code>app/page.tsx</code> and click to open it.
          </p>
        </SubSection>

        <SubSection
          id='find-text'
          title='Step 2: Find Some Text to Change'
        >
          <p>
            Look for the text &ldquo;Welcome to My First App&rdquo; in the file. It should be around
            line 8.
          </p>
        </SubSection>

        <SubSection
          id='make-change'
          title='Step 3: Make Your Change'
        >
          <p>Replace that text with something personal, like:</p>
          <CodeBlock
            code={`Hello! I'm a designer who codes now! 🎨`}
            language='typescript'
            showLineNumbers={false}
          />
          <p className='text-text-secondary text-sm mt-2'>
            You can also try changing the description text on line 10: &ldquo;This is a prototype
            built with Cursor and Next.js.&rdquo;
          </p>
        </SubSection>

        <SubSection
          id='save-and-see'
          title='Step 4: Save and See the Magic'
        >
          <p>
            Press <kbd>Cmd/Ctrl</kbd> + <kbd>S</kbd> to save. Now look at your browser—it should
            update automatically!
          </p>
        </SubSection>

        <Screenshot
          src='/screenshots/lesson-6/save-and-see-the-magic.png'
          alt='Browser showing customized text'
          caption='Your change appears instantly in the browser'
        />
      </Section>

      <Section
        id='hot-reload'
        title='Understanding Hot Reload'
      >
        <p>
          What you just experienced is called <strong>Hot Reload</strong> (or Fast Refresh).
          It&apos;s one of the best features of modern web development.
        </p>

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 my-6'>
          <div className='p-4 rounded-xl bg-success/5 border border-success/20'>
            <h5 className='font-semibold text-success mb-2'>What Hot Reload Does</h5>
            <ul className='text-text-secondary text-sm space-y-1'>
              <li>• Watches for file changes</li>
              <li>• Updates the browser automatically</li>
              <li>• Preserves your application state</li>
              <li>• Shows errors inline</li>
            </ul>
          </div>
          <div className='p-4 rounded-xl bg-accent-primary/5 border border-accent-primary/20'>
            <h5 className='font-semibold text-accent-primary mb-2'>Why It Matters</h5>
            <ul className='text-text-secondary text-sm space-y-1'>
              <li>• No manual refreshing</li>
              <li>• See changes instantly</li>
              <li>• Faster iteration</li>
              <li>• More like designing</li>
            </ul>
          </div>
        </div>

        <DesignerNote variant='analogy'>
          <p>
            Hot Reload is like Figma&apos;s auto-layout updating as you resize frames. You make a
            change, and you immediately see the result. No export, no refresh, no waiting. This
            tight feedback loop makes coding feel more like designing.
          </p>
        </DesignerNote>
      </Section>

      <Quiz
        question="After running 'npm run dev', where do you view your project?"
        options={[
          {
            id: 'a',
            text: 'In the Cursor editor',
            isCorrect: false,
          },
          {
            id: 'b',
            text: 'At localhost:3000 in your web browser',
            isCorrect: true,
          },
          {
            id: 'c',
            text: 'In the terminal output',
            isCorrect: false,
          },
          {
            id: 'd',
            text: 'In a separate preview window',
            isCorrect: false,
          },
        ]}
        explanation='npm run dev starts a local development server at localhost:3000. Open any web browser and go to that address to see your project running live.'
      />
    </>
  ),
};
