import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { lessons } from "@/lib/lessons";

interface NavigationFooterProps {
  currentSlug: string;
  className?: string;
}

export function NavigationFooter({
  currentSlug,
  className,
}: NavigationFooterProps) {
  const currentIndex = lessons.findIndex((l) => l.slug === currentSlug);
  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;

  return (
    <nav
      className={cn(
        "flex flex-col sm:flex-row items-stretch gap-4 mt-12 pt-8 border-t border-text-muted/10",
        className
      )}
      aria-label="Lesson navigation"
    >
      {prevLesson ? (
        <Link
          href={`/lessons/${prevLesson.slug}`}
          className={cn(
            "flex-1 group flex items-center gap-4 p-4 rounded-xl",
            "border border-text-muted/20 hover:border-accent-primary/50",
            "bg-white hover:bg-accent-primary/5 transition-all"
          )}
        >
          <div className="w-10 h-10 rounded-full bg-bg-secondary group-hover:bg-accent-primary/10 flex items-center justify-center transition-colors">
            <ArrowLeft className="w-5 h-5 text-text-muted group-hover:text-accent-primary transition-colors" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-xs text-text-muted uppercase tracking-wide">
              Previous
            </span>
            <p className="font-medium text-text-primary truncate group-hover:text-accent-primary transition-colors">
              {prevLesson.title}
            </p>
          </div>
        </Link>
      ) : (
        <div className="flex-1" />
      )}

      {nextLesson ? (
        <Link
          href={`/lessons/${nextLesson.slug}`}
          className={cn(
            "flex-1 group flex items-center gap-4 p-4 rounded-xl",
            "border border-text-muted/20 hover:border-accent-primary/50",
            "bg-white hover:bg-accent-primary/5 transition-all",
            "sm:flex-row-reverse sm:text-right"
          )}
        >
          <div className="w-10 h-10 rounded-full bg-bg-secondary group-hover:bg-accent-primary/10 flex items-center justify-center transition-colors">
            <ArrowRight className="w-5 h-5 text-text-muted group-hover:text-accent-primary transition-colors" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-xs text-text-muted uppercase tracking-wide">
              Next
            </span>
            <p className="font-medium text-text-primary truncate group-hover:text-accent-primary transition-colors">
              {nextLesson.title}
            </p>
          </div>
        </Link>
      ) : (
        <Link
          href="/"
          className={cn(
            "flex-1 group flex items-center gap-4 p-4 rounded-xl",
            "border border-success/30 hover:border-success",
            "bg-success/5 hover:bg-success/10 transition-all",
            "sm:flex-row-reverse sm:text-right"
          )}
        >
          <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
            <span className="text-xl">🎉</span>
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-xs text-success uppercase tracking-wide">
              Complete!
            </span>
            <p className="font-medium text-success">
              You finished the course!
            </p>
          </div>
        </Link>
      )}
    </nav>
  );
}
