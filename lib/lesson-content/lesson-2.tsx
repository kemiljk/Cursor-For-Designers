import { CodeBlock } from '@/components/ui/CodeBlock';
import { DesignerNote } from '@/components/ui/DesignerNote';
import { Screenshot } from '@/components/ui/Screenshot';
import { Quiz } from '@/components/ui/Quiz';
import { Section, SubSection } from '@/components/layout/LessonLayout';

export const lesson2Content = {
  tocItems: [
    { id: 'download-cursor', text: 'Download Cursor', level: 2 },
    { id: 'first-launch-setup', text: 'First Launch Setup', level: 2 },
    { id: 'quick-settings', text: 'Quick Settings for Designers', level: 2 },
    { id: 'checkpoint', text: "Checkpoint: You're Ready!", level: 2 },
  ],
  content: (
    <>
      <Section
        id='download-cursor'
        title='Download Cursor'
      >
        <p>
          Let&apos;s get Cursor installed on your machine. The process is straightforward—similar to
          installing any other app.
        </p>

        <SubSection
          id='step-1'
          title='Step 1: Visit the Website'
        >
          <p>
            Open your browser and go to{' '}
            <a
              href='https://cursor.com'
              target='_blank'
              rel='noopener noreferrer'
              className='text-accent-primary hover:underline'
            >
              cursor.com
            </a>
            . The website will automatically detect whether you&apos;re on Mac or Windows.
          </p>

          <Screenshot
            src='/screenshots/lesson-2/cursor-download.png'
            alt='Cursor.com download page'
            caption='The Cursor homepage with the download button'
          />
        </SubSection>

        <SubSection
          id='step-2'
          title='Step 2: Download and Install'
        >
          <p>Click the prominent &ldquo;Download&rdquo; button. Once the download completes:</p>

          <div className='my-6 space-y-4'>
            <div className='p-4 rounded-xl bg-bg-secondary border border-text-muted/10'>
              <h5 className='font-semibold text-text-primary mb-2'>On Mac:</h5>
              <ol className='list-decimal list-inside space-y-1 text-text-secondary text-sm'>
                <li>Open the downloaded .dmg file</li>
                <li>Drag Cursor to your Applications folder</li>
                <li>
                  Open Cursor from Applications (you may need to right-click and select
                  &ldquo;Open&rdquo; the first time)
                </li>
              </ol>
            </div>

            <div className='p-4 rounded-xl bg-bg-secondary border border-text-muted/10'>
              <h5 className='font-semibold text-text-primary mb-2'>On Windows:</h5>
              <ol className='list-decimal list-inside space-y-1 text-text-secondary text-sm'>
                <li>Run the downloaded .exe installer</li>
                <li>Follow the installation wizard</li>
                <li>Launch Cursor from the Start menu or desktop shortcut</li>
              </ol>
            </div>
          </div>
        </SubSection>
      </Section>

      <Section
        id='first-launch-setup'
        title='First Launch Setup'
      >
        <p>
          When you first open Cursor, you&apos;ll be guided through a quick setup process.
          Here&apos;s what to expect:
        </p>

        <SubSection
          id='sign-in'
          title='Sign In (Optional)'
        >
          <p>
            Cursor will ask you to sign in or create an account. This is optional but recommended—it
            enables cloud sync of your settings and gives you access to AI features.
          </p>
          <p>
            You can sign in with Google, GitHub, or create an account with your email. If
            you&apos;re not ready, you can skip this step and do it later.
          </p>
        </SubSection>

        <SubSection
          id='choose-theme'
          title='Choose Your Theme'
        >
          <p>
            You&apos;ll be asked to pick a color theme. For coding, many people prefer dark themes
            because:
          </p>
          <ul className='list-disc list-inside space-y-1 text-text-secondary my-4'>
            <li>Easier on the eyes during long sessions</li>
            <li>Better contrast for syntax highlighting</li>
            <li>Feels more &ldquo;developer-y&rdquo; (if that matters to you!)</li>
          </ul>
          <p>
            That said, light themes work great too. Pick whatever feels comfortable— you can always
            change it later.
          </p>
        </SubSection>
      </Section>

      <Section
        id='quick-settings'
        title='Quick Settings for Designers'
      >
        <p>
          Before we dive into building, let&apos;s adjust a few settings to make your experience
          smoother. Open Settings with <kbd>Cmd</kbd>+<kbd>,</kbd>
          (Mac) or <kbd>Ctrl</kbd>+<kbd>,</kbd> (Windows).
        </p>

        <div className='my-6 space-y-4'>
          <div className='p-4 rounded-xl bg-bg-secondary border border-text-muted/10'>
            <h5 className='font-semibold text-text-primary mb-2'>Font Size: 14-16px</h5>
            <p className='text-text-secondary text-sm'>
              Search for &ldquo;font size&rdquo; in settings. The default is usually fine, but if
              you find yourself squinting, bump it up to 15 or 16.
            </p>
          </div>

          <div className='p-4 rounded-xl bg-bg-secondary border border-text-muted/10'>
            <h5 className='font-semibold text-text-primary mb-2'>Auto Save: Enable</h5>
            <p className='text-text-secondary text-sm'>
              Search for &ldquo;auto save&rdquo; and set it to &ldquo;afterDelay&rdquo;. This saves
              your files automatically, so you don&apos;t lose work.
            </p>
          </div>

          <div className='p-4 rounded-xl bg-bg-secondary border border-text-muted/10'>
            <h5 className='font-semibold text-text-primary mb-2'>Word Wrap: Enable</h5>
            <p className='text-text-secondary text-sm'>
              Search for &ldquo;word wrap&rdquo; and turn it on. This prevents long lines from
              running off the screen.
            </p>
          </div>
        </div>

        <DesignerNote variant='tip'>
          <p>
            Create a folder called <code>Projects</code> in your Documents folder. This is where all
            your prototypes will live. Keeping everything organized from the start will save you
            headaches later.
          </p>
        </DesignerNote>

        <Screenshot
          src='/screenshots/lesson-2/cursor-settings.png'
          alt='Cursor settings panel'
          caption='The Settings panel with recommended options highlighted'
        />
      </Section>

      <Section
        id='checkpoint'
        title="Checkpoint: You're Ready!"
      >
        <p>
          If you&apos;ve made it this far, congratulations! You now have Cursor installed and
          configured. Your setup should look something like this:
        </p>

        <ul className='list-disc list-inside space-y-2 text-text-secondary my-4'>
          <li>✅ Cursor is installed and opens without errors</li>
          <li>✅ You&apos;ve signed in (or skipped for now)</li>
          <li>✅ AI features are enabled</li>
          <li>✅ You&apos;ve created a Projects folder</li>
        </ul>

        <Screenshot
          src='/screenshots/lesson-2/cursor-welcome.png'
          alt='Cursor welcome screen after setup'
          caption='Your Cursor is ready to go!'
        />

        <DesignerNote variant='milestone'>
          <p>
            You&apos;ve completed the setup! This might seem like a small step, but you&apos;ve just
            equipped yourself with one of the most powerful tools for turning designs into reality.
            In the next lesson, we&apos;ll take a tour of the interface.
          </p>
        </DesignerNote>
      </Section>

      <Quiz
        question="What should you enable during Cursor's first launch setup?"
        options={[
          {
            id: 'a',
            text: 'Only the code completion feature',
            isCorrect: false,
          },
          {
            id: 'b',
            text: 'All AI features including Copilot++, Chat, and Cmd+K',
            isCorrect: true,
          },
          {
            id: 'c',
            text: 'Nothing—AI features slow down the editor',
            isCorrect: false,
          },
          {
            id: 'd',
            text: 'Only the Chat feature',
            isCorrect: false,
          },
        ]}
        explanation="Enabling all AI features (Copilot++, Chat, and Cmd+K) gives you the full power of Cursor. These features work together to help you write code faster and understand what's happening."
      />
    </>
  ),
};
