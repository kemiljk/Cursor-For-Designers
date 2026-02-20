import { CodeBlock } from '@/components/ui/CodeBlock';
import { DesignerNote } from '@/components/ui/DesignerNote';
import { Screenshot } from '@/components/ui/Screenshot';
import { Quiz } from '@/components/ui/Quiz';
import { Section, SubSection } from '@/components/layout/LessonLayout';

export const lesson10Content = {
  tocItems: [
    { id: 'why-deploy', text: 'Why Deploy?', level: 2 },
    { id: 'deployment-options', text: 'Deployment Options', level: 2 },
    { id: 'deploying-vercel', text: 'Deploying to Vercel', level: 2 },
    { id: 'custom-domains', text: 'Custom Domains (Optional)', level: 2 },
    { id: 'sharing-work', text: 'Sharing Your Work', level: 2 },
  ],
  content: (
    <>
      <Section
        id='why-deploy'
        title='Why Deploy?'
      >
        <p>
          Deployment means putting your project on the internet so anyone can access it. Right now,
          your project only runs on your computer at
          <code>localhost:3000</code>. Deploying makes it available to the world.
        </p>

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 my-6'>
          <div className='p-4 rounded-xl bg-bg-secondary border border-text-muted/10'>
            <h5 className='font-semibold text-text-primary mb-2'>Share with Stakeholders</h5>
            <p className='text-text-secondary text-sm'>
              Send a link to clients, teammates, or anyone who needs to see your work.
            </p>
          </div>
          <div className='p-4 rounded-xl bg-bg-secondary border border-text-muted/10'>
            <h5 className='font-semibold text-text-primary mb-2'>Test on Real Devices</h5>
            <p className='text-text-secondary text-sm'>
              See how your prototype works on phones, tablets, and different browsers.
            </p>
          </div>
          <div className='p-4 rounded-xl bg-bg-secondary border border-text-muted/10'>
            <h5 className='font-semibold text-text-primary mb-2'>Build Your Portfolio</h5>
            <p className='text-text-secondary text-sm'>
              Add live projects to your portfolio—much more impressive than static mockups.
            </p>
          </div>
          <div className='p-4 rounded-xl bg-bg-secondary border border-text-muted/10'>
            <h5 className='font-semibold text-text-primary mb-2'>It&apos;s Free!</h5>
            <p className='text-text-secondary text-sm'>
              Most hosting platforms offer generous free tiers perfect for prototypes.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id='deployment-options'
        title='Deployment Options'
      >
        <p>Several platforms make deployment easy. Here are the most popular:</p>

        <div className='overflow-x-auto my-6'>
          <table className='w-full text-sm'>
            <thead>
              <tr className='border-b border-text-muted/20'>
                <th className='text-left py-3 px-4 font-semibold text-text-primary'>Platform</th>
                <th className='text-left py-3 px-4 font-semibold text-text-primary'>Pros</th>
                <th className='text-left py-3 px-4 font-semibold text-text-primary'>Best For</th>
              </tr>
            </thead>
            <tbody>
              <tr className='border-b border-text-muted/10 bg-accent-primary/5'>
                <td className='py-3 px-4 font-semibold text-accent-primary'>Vercel ⭐</td>
                <td className='py-3 px-4 text-text-secondary'>
                  Made for Next.js, automatic deploys, great free tier
                </td>
                <td className='py-3 px-4 text-text-secondary'>Recommended for this course</td>
              </tr>
              <tr className='border-b border-text-muted/10'>
                <td className='py-3 px-4 text-text-primary'>Netlify</td>
                <td className='py-3 px-4 text-text-secondary'>
                  Simple setup, great free tier, good docs
                </td>
                <td className='py-3 px-4 text-text-secondary'>Alternative to Vercel</td>
              </tr>
              <tr>
                <td className='py-3 px-4 text-text-primary'>GitHub Pages</td>
                <td className='py-3 px-4 text-text-secondary'>Free, integrates with GitHub</td>
                <td className='py-3 px-4 text-text-secondary'>Static sites only</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          We&apos;ll use <strong>Vercel</strong> because it&apos;s made by the same team that
          created Next.js. It understands Next.js projects perfectly and requires zero
          configuration.
        </p>
      </Section>

      <Section
        id='deploying-vercel'
        title='Deploying to Vercel'
      >
        <p>Follow these steps to deploy your project:</p>

        <SubSection
          id='step-1-github'
          title='Step 1: Create a GitHub Account'
        >
          <p>
            If you don&apos;t have one already, go to{' '}
            <a
              href='https://github.com'
              target='_blank'
              rel='noopener noreferrer'
              className='text-accent-primary hover:underline'
            >
              github.com
            </a>{' '}
            and sign up for a free account. GitHub is where your code will live online.
          </p>

          <Screenshot
            src='/screenshots/lesson-10/github-signup.png'
            alt='GitHub signup page'
            caption='Create a free GitHub account'
          />
        </SubSection>

        <SubSection
          id='step-2-push-code'
          title='Step 2: Push Your Code to GitHub'
        >
          <p>
            In Cursor&apos;s terminal, run these commands to initialize git and make your first
            commit:
          </p>

          <CodeBlock
            code={`# Initialize git (if not already done)
git init

# Add all files
git add .

# Make your first commit
git commit -m "My first prototype"`}
            language='bash'
            showLineNumbers={false}
          />

          <Screenshot
            src='/screenshots/lesson-10/git-status.png'
            alt='Git status command in terminal'
            caption='Use git status to see what files have changed'
          />

          <p>Now, use Cursor&apos;s Source Control panel to publish to GitHub:</p>

          <ol className='list-decimal list-inside space-y-2 text-text-secondary my-4'>
            <li>
              Click the Source Control icon in the sidebar (or press <kbd>Cmd/Ctrl + Shift + G</kbd>
              )
            </li>
            <li>Click &ldquo;Publish to GitHub&rdquo;</li>
            <li>Choose &ldquo;Publish to GitHub public repository&rdquo;</li>
            <li>Sign in to GitHub if prompted</li>
          </ol>

          <Screenshot
            src='/screenshots/lesson-10/source-control.png'
            alt='Cursor Source Control panel'
            caption='Use the Source Control panel to publish to GitHub'
          />
        </SubSection>

        <SubSection
          id='step-3-vercel'
          title='Step 3: Connect to Vercel'
        >
          <p>Now let&apos;s deploy:</p>

          <ol className='list-decimal list-inside space-y-2 text-text-secondary my-4'>
            <li>
              Go to{' '}
              <a
                href='https://vercel.com'
                target='_blank'
                rel='noopener noreferrer'
                className='text-accent-primary hover:underline'
              >
                vercel.com
              </a>{' '}
              and click &ldquo;Sign Up&rdquo;
            </li>
            <li>Sign up with GitHub (this connects your accounts)</li>
            <li>Click &ldquo;Add New...&rdquo; → &ldquo;Project&rdquo;</li>
            <li>Find your repository in the list and click &ldquo;Import&rdquo;</li>
            <li>Leave all settings as default and click &ldquo;Deploy&rdquo;</li>
          </ol>

          <Screenshot
            src='/screenshots/lesson-10/vercel-import.png'
            alt='Vercel import project screen'
            caption='Import your GitHub repository into Vercel'
          />
        </SubSection>

        <SubSection
          id='step-4-live'
          title='Step 4: Your Site is Live!'
        >
          <p>After a minute or two, Vercel will give you a URL like:</p>

          <div className='p-4 rounded-xl bg-success/10 border border-success/30 my-4'>
            <code className='text-success text-lg'>my-first-prototype.vercel.app</code>
          </div>

          <p>
            🎉 <strong>Congratulations!</strong> Your prototype is now live on the internet. Anyone
            with the link can see it.
          </p>
        </SubSection>

        <DesignerNote variant='tip'>
          <p>
            <strong>Automatic deployments:</strong> Every time you push changes to GitHub, Vercel
            automatically rebuilds and deploys your site. No manual steps needed—just push and
            it&apos;s live.
          </p>
        </DesignerNote>

        <Screenshot
          src='/screenshots/lesson-10/npm-build.png'
          alt='npm run build command'
          caption="Vercel runs 'npm run build' automatically when you deploy"
        />
      </Section>

      <Section
        id='custom-domains'
        title='Custom Domains (Optional)'
      >
        <p>
          Want a custom domain like <code>myportfolio.com</code>? Vercel makes this easy:
        </p>

        <ol className='list-decimal list-inside space-y-2 text-text-secondary my-4'>
          <li>Buy a domain from a registrar (Namecheap, Google Domains, etc.)</li>
          <li>In your Vercel project, go to Settings → Domains</li>
          <li>Add your domain and follow the DNS instructions</li>
          <li>Vercel handles SSL certificates automatically</li>
        </ol>

        <p>
          For now, the free <code>.vercel.app</code> domain works great for prototypes and portfolio
          pieces.
        </p>
      </Section>

      <Section
        id='sharing-work'
        title='Sharing Your Work'
      >
        <p>Now that your prototype is live, here are some ways to share it:</p>

        <div className='space-y-3 my-6'>
          <div className='p-4 rounded-xl bg-bg-secondary border border-text-muted/10'>
            <h5 className='font-semibold text-text-primary mb-2'>Direct Link</h5>
            <p className='text-text-secondary text-sm'>
              Send the URL directly in emails, Slack, or messages.
            </p>
          </div>
          <div className='p-4 rounded-xl bg-bg-secondary border border-text-muted/10'>
            <h5 className='font-semibold text-text-primary mb-2'>Embed in Notion</h5>
            <p className='text-text-secondary text-sm'>
              Use Notion&apos;s embed block to show your prototype inline in documentation.
            </p>
          </div>
          <div className='p-4 rounded-xl bg-bg-secondary border border-text-muted/10'>
            <h5 className='font-semibold text-text-primary mb-2'>Add to Portfolio</h5>
            <p className='text-text-secondary text-sm'>
              Include it in your design portfolio with a &ldquo;View Live Prototype&rdquo; link.
            </p>
          </div>
          <div className='p-4 rounded-xl bg-bg-secondary border border-text-muted/10'>
            <h5 className='font-semibold text-text-primary mb-2'>QR Code</h5>
            <p className='text-text-secondary text-sm'>
              Generate a QR code for the URL to share in presentations or print.
            </p>
          </div>
        </div>

        <DesignerNote variant='milestone'>
          <p>
            🚀 <strong>You did it!</strong> You&apos;ve gone from zero coding knowledge to a
            deployed web prototype. You now have skills that most designers don&apos;t—the ability
            to bring your designs to life without waiting for engineering.
          </p>
          <p className='mt-4'>
            This is just the beginning. Keep building, keep experimenting, and keep pushing the
            boundaries of what you can create. You&apos;re now a designer who codes.
          </p>
        </DesignerNote>
      </Section>

      <Quiz
        question='What happens when you push changes to GitHub after connecting to Vercel?'
        options={[
          {
            id: 'a',
            text: 'Nothing—you need to manually deploy each time',
            isCorrect: false,
          },
          {
            id: 'b',
            text: 'Vercel automatically rebuilds and deploys your site',
            isCorrect: true,
          },
          {
            id: 'c',
            text: 'You need to run a deploy command in the terminal',
            isCorrect: false,
          },
          {
            id: 'd',
            text: 'The site goes offline until you approve the changes',
            isCorrect: false,
          },
        ]}
        explanation="Vercel watches your GitHub repository and automatically deploys whenever you push changes. This is called continuous deployment—push your code, and it's live within minutes."
      />
    </>
  ),
};
