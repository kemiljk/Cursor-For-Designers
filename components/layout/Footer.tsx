import Link from "next/link";
import { BookOpen } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-text-muted/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-accent-primary flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-text-primary">
                Cursor for Designers
              </span>
            </Link>
            <p className="text-text-secondary text-sm max-w-sm">
              Internal training resource for designers learning to build 
              interactive prototypes with Cursor.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Learn</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/lessons/1-what-is-cursor"
                  className="text-text-secondary hover:text-accent-primary text-sm transition-colors"
                >
                  Start Course
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="text-text-secondary hover:text-accent-primary text-sm transition-colors"
                >
                  Resources
                </Link>
              </li>
              <li>
                <Link
                  href="/glossary"
                  className="text-text-secondary hover:text-accent-primary text-sm transition-colors"
                >
                  Glossary
                </Link>
              </li>
            </ul>
          </div>

          {/* External Resources */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">External Resources</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://cursor.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-accent-primary text-sm transition-colors"
                >
                  Cursor Website
                </a>
              </li>
              <li>
                <a
                  href="https://nextjs.org/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-accent-primary text-sm transition-colors"
                >
                  Next.js Docs
                </a>
              </li>
              <li>
                <a
                  href="https://tailwindcss.com/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-accent-primary text-sm transition-colors"
                >
                  Tailwind CSS Docs
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-text-muted/10">
          <p className="text-text-muted text-sm text-center">
            Internal training resource • {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
