import { CodeBlock } from '@/components/ui/CodeBlock';
import { DesignerNote } from '@/components/ui/DesignerNote';
import { Screenshot } from '@/components/ui/Screenshot';
import { Quiz } from '@/components/ui/Quiz';
import { Section, SubSection } from '@/components/layout/LessonLayout';

export const lesson8Content = {
  tocItems: [
    { id: 'what-are-packages', text: 'What Are Packages?', level: 2 },
    { id: 'package-json', text: 'package.json: Your Shopping List', level: 2 },
    { id: 'installing-packages', text: 'Installing Packages', level: 2 },
    { id: 'useful-packages', text: 'Useful Packages for Designers', level: 2 },
    { id: 'using-packages', text: 'Using an Installed Package', level: 2 },
    { id: 'when-packages-break', text: 'When Packages Break', level: 2 },
  ],
  content: (
    <>
      <Section
        id='what-are-packages'
        title='What Are Packages?'
      >
        <p>
          Packages are pre-built code that you can add to your project. Instead of writing
          everything from scratch, you can use code that others have already written and tested.
        </p>

        <DesignerNote variant='analogy'>
          <p>
            Packages are like plugins in Figma. Want to add animations? There&apos;s a package for
            that. Need icons? There&apos;s a package. Date formatting? Package. Thousands of
            packages are available for free, saving you weeks of work.
          </p>
        </DesignerNote>

        <p>
          The ecosystem of packages is called <strong>npm</strong> (Node Package Manager). Think of
          it as an app store for code—you browse, find what you need, and install it with a single
          command.
        </p>
      </Section>

      <Section
        id='package-json'
        title='package.json: Your Shopping List'
      >
        <p>
          Every project has a file called <code>package.json</code>. This file lists all the
          packages your project uses—like a shopping list or recipe ingredients.
        </p>

        <CodeBlock
          code={`{
  "name": "my-project",
  "version": "0.1.0",
  "dependencies": {
    "next": "14.0.0",
    "react": "18.2.0",
    "framer-motion": "10.16.0",
    "lucide-react": "0.290.0"
  },
  "devDependencies": {
    "typescript": "5.0.0",
    "tailwindcss": "3.3.0"
  }
}`}
          language='json'
          filename='package.json'
        />

        <div className='space-y-3 my-6'>
          <div className='p-4 rounded-xl bg-bg-secondary border border-text-muted/10'>
            <h5 className='font-semibold text-text-primary mb-2'>dependencies</h5>
            <p className='text-text-secondary text-sm'>
              Packages your project needs to run. These get included in your final website.
            </p>
          </div>
          <div className='p-4 rounded-xl bg-bg-secondary border border-text-muted/10'>
            <h5 className='font-semibold text-text-primary mb-2'>devDependencies</h5>
            <p className='text-text-secondary text-sm'>
              Packages only needed during development. Things like TypeScript and testing tools.
            </p>
          </div>
        </div>

        <DesignerNote variant='tip'>
          <p>
            You rarely need to edit <code>package.json</code> manually. When you install packages,
            npm updates this file automatically. It&apos;s more for reference—to see what&apos;s
            installed.
          </p>
        </DesignerNote>

        <Screenshot
          src='/screenshots/lesson-8/package-json.png'
          alt='package.json file in Cursor'
          caption="The package.json file lists all your project's dependencies"
        />
      </Section>

      <Section
        id='installing-packages'
        title='Installing Packages'
      >
        <p>Installing a package is simple. In your terminal, run:</p>

        <CodeBlock
          code={`npm install package-name`}
          language='bash'
          showLineNumbers={false}
        />

        <p>For example, to install the popular animation library Framer Motion:</p>

        <CodeBlock
          code={`npm install framer-motion`}
          language='bash'
          showLineNumbers={false}
        />

        <p>You can install multiple packages at once:</p>

        <CodeBlock
          code={`npm install framer-motion lucide-react date-fns`}
          language='bash'
          showLineNumbers={false}
        />

        <Screenshot
          src='/screenshots/lesson-8/npm-install.png'
          alt='Terminal showing package installation'
          caption='npm install downloads the package and adds it to your project'
        />
      </Section>

      <Section
        id='useful-packages'
        title='Useful Packages for Designers'
      >
        <p>Here are some packages that designers find particularly useful:</p>

        <div className='overflow-x-auto my-6'>
          <table className='w-full text-sm'>
            <thead>
              <tr className='border-b border-text-muted/20'>
                <th className='text-left py-3 px-4 font-semibold text-text-primary'>Package</th>
                <th className='text-left py-3 px-4 font-semibold text-text-primary'>
                  What It Does
                </th>
                <th className='text-left py-3 px-4 font-semibold text-text-muted'>
                  Install Command
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className='border-b border-text-muted/10'>
                <td className='py-3 px-4'>
                  <code className='text-accent-primary'>framer-motion</code>
                </td>
                <td className='py-3 px-4 text-text-secondary'>
                  Beautiful, production-ready animations
                </td>
                <td className='py-3 px-4 text-text-muted font-mono text-xs'>
                  npm install framer-motion
                </td>
              </tr>
              <tr className='border-b border-text-muted/10'>
                <td className='py-3 px-4'>
                  <code className='text-accent-primary'>lucide-react</code>
                </td>
                <td className='py-3 px-4 text-text-secondary'>
                  Beautiful, consistent icon library
                </td>
                <td className='py-3 px-4 text-text-muted font-mono text-xs'>
                  npm install lucide-react
                </td>
              </tr>
              <tr className='border-b border-text-muted/10'>
                <td className='py-3 px-4'>
                  <code className='text-accent-primary'>@radix-ui/*</code>
                </td>
                <td className='py-3 px-4 text-text-secondary'>
                  Accessible, unstyled UI components
                </td>
                <td className='py-3 px-4 text-text-muted font-mono text-xs'>
                  npm install @radix-ui/react-dialog
                </td>
              </tr>
              <tr className='border-b border-text-muted/10'>
                <td className='py-3 px-4'>
                  <code className='text-accent-primary'>clsx</code>
                </td>
                <td className='py-3 px-4 text-text-secondary'>Conditionally combine CSS classes</td>
                <td className='py-3 px-4 text-text-muted font-mono text-xs'>npm install clsx</td>
              </tr>
              <tr className='border-b border-text-muted/10'>
                <td className='py-3 px-4'>
                  <code className='text-accent-primary'>date-fns</code>
                </td>
                <td className='py-3 px-4 text-text-secondary'>
                  Format and manipulate dates easily
                </td>
                <td className='py-3 px-4 text-text-muted font-mono text-xs'>
                  npm install date-fns
                </td>
              </tr>
              <tr>
                <td className='py-3 px-4'>
                  <code className='text-accent-primary'>tailwind-merge</code>
                </td>
                <td className='py-3 px-4 text-text-secondary'>
                  Merge Tailwind classes intelligently
                </td>
                <td className='py-3 px-4 text-text-muted font-mono text-xs'>
                  npm install tailwind-merge
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <DesignerNote variant='exploration'>
          <p>
            Browse{' '}
            <a
              href='https://npmjs.com'
              target='_blank'
              rel='noopener noreferrer'
              className='text-accent-primary hover:underline'
            >
              npmjs.com
            </a>{' '}
            to discover packages. Search for things like &ldquo;react animation&rdquo; or
            &ldquo;react carousel.&rdquo; Look at weekly downloads to gauge popularity—more
            downloads usually means better maintained.
          </p>
        </DesignerNote>
      </Section>

      <Section
        id='using-packages'
        title='Using an Installed Package'
      >
        <p>
          Once installed, you need to <strong>import</strong> the package into your code to use it.
          Here&apos;s an example with framer-motion:
        </p>

        <CodeBlock
          code={`import { motion } from 'motion/react'

function FadeInBox() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      I fade in smoothly!
    </motion.div>
  )
}`}
          language='tsx'
          filename='FadeInBox.tsx'
        />

        <p>And here&apos;s an example with lucide-react icons:</p>

        <CodeBlock
          code={`import { Heart, Star, ArrowRight } from 'lucide-react'

function IconExample() {
  return (
    <div className="flex gap-4">
      <Heart className="w-6 h-6 text-red-500" />
      <Star className="w-6 h-6 text-yellow-500" />
      <ArrowRight className="w-6 h-6 text-blue-500" />
    </div>
  )
}`}
          language='tsx'
          filename='IconExample.tsx'
        />

        <DesignerNote variant='tip'>
          <p>
            Don&apos;t memorize import syntax! When you want to use a package, ask Cursor:
            &ldquo;How do I use framer-motion to animate this component?&rdquo; The AI will write
            the correct import and usage.
          </p>
        </DesignerNote>
      </Section>

      <Section
        id='when-packages-break'
        title='When Packages Break'
      >
        <p>
          Sometimes packages cause issues. Here&apos;s the universal fix that solves 90% of package
          problems:
        </p>

        <CodeBlock
          code={`# Step 1: Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Step 2: Reinstall everything
npm install`}
          language='bash'
          showLineNumbers={false}
        />

        <p>
          This is the &ldquo;turn it off and on again&rdquo; of web development. It clears out all
          installed packages and reinstalls them fresh.
        </p>

        <div className='p-4 rounded-xl bg-warning/10 border border-warning/30 my-6'>
          <h5 className='font-semibold text-warning mb-2'>Common Package Issues</h5>
          <ul className='text-text-secondary text-sm space-y-2'>
            <li>
              <strong>&ldquo;Module not found&rdquo;</strong> — The package isn&apos;t installed.
              Run <code>npm install package-name</code>.
            </li>
            <li>
              <strong>&ldquo;Version conflict&rdquo;</strong> — Two packages need different
              versions. Delete node_modules and reinstall.
            </li>
            <li>
              <strong>&ldquo;Peer dependency&rdquo; warnings</strong> — Usually ignorable, but if
              things break, try the delete/reinstall fix.
            </li>
          </ul>
        </div>
      </Section>

      <Quiz
        question='What command installs a new package in your project?'
        options={[
          {
            id: 'a',
            text: 'npm add package-name',
            isCorrect: false,
          },
          {
            id: 'b',
            text: 'npm install package-name',
            isCorrect: true,
          },
          {
            id: 'c',
            text: 'npm get package-name',
            isCorrect: false,
          },
          {
            id: 'd',
            text: 'npm download package-name',
            isCorrect: false,
          },
        ]}
        explanation="npm install package-name downloads and installs the package, adding it to your package.json automatically. You can also use 'npm i' as a shorthand."
      />
    </>
  ),
};
