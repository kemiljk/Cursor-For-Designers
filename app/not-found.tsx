import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackButton } from "@/components/ui/BackButton";
import { cn } from "@/lib/utils";
import { Home, BookOpen } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center">
        <div className="max-w-md mx-auto px-4 py-16 text-center">
          {/* 404 Illustration */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-bg-secondary">
              <span className="text-6xl font-bold text-text-muted">404</span>
            </div>
          </div>

          {/* Message */}
          <h1 className="text-3xl font-bold text-text-primary mb-4">
            Page Not Found
          </h1>
          <p className="text-text-secondary mb-8">
            Looks like this page got lost in the codebase. Don&apos;t worry—even 
            experienced developers mistype URLs sometimes.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-xl",
                "bg-accent-primary text-white font-medium",
                "hover:bg-accent-primary-hover transition-colors"
              )}
            >
              <Home className="w-4 h-4" />
              Go Home
            </Link>
            <Link
              href="/lessons/1-what-is-cursor"
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-xl",
                "border-2 border-text-muted/20 text-text-primary font-medium",
                "hover:border-accent-primary/50 hover:bg-accent-primary/5 transition-all"
              )}
            >
              <BookOpen className="w-4 h-4" />
              Start Learning
            </Link>
          </div>

          {/* Back link */}
          <BackButton />
        </div>
      </main>

      <Footer />
    </div>
  );
}
