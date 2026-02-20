"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { lessons } from "@/lib/lessons";

interface ProgressTrackerProps {
  className?: string;
  variant?: "horizontal" | "vertical";
}

export function ProgressTracker({
  className,
  variant = "horizontal",
}: ProgressTrackerProps) {
  const pathname = usePathname();

  const currentLessonIndex = lessons.findIndex(
    (lesson) => `/lessons/${lesson.slug}` === pathname
  );

  if (variant === "vertical") {
    return (
      <nav className={cn("space-y-1", className)} aria-label="Lesson progress">
        {lessons.map((lesson, index) => {
          const isCompleted = index < currentLessonIndex;
          const isCurrent = index === currentLessonIndex;
          const isUpcoming = index > currentLessonIndex;

          return (
            <Link
              key={lesson.slug}
              href={`/lessons/${lesson.slug}`}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-all",
                "text-sm",
                isCurrent && "bg-accent-primary/10 text-accent-primary font-medium",
                isCompleted && "text-success hover:bg-success/5",
                isUpcoming && "text-text-muted hover:text-text-secondary hover:bg-bg-secondary"
              )}
            >
              <div
                className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium",
                  isCurrent && "bg-accent-primary text-white",
                  isCompleted && "bg-success text-white",
                  isUpcoming && "bg-text-muted/20 text-text-muted"
                )}
              >
                {isCompleted ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  lesson.number
                )}
              </div>
              <span className="truncate">{lesson.title}</span>
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {lessons.map((lesson, index) => {
        const isCompleted = index < currentLessonIndex;
        const isCurrent = index === currentLessonIndex;

        return (
          <Link
            key={lesson.slug}
            href={`/lessons/${lesson.slug}`}
            className="group flex flex-col items-center"
            title={lesson.title}
          >
            <div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all",
                isCurrent && "bg-accent-primary text-white scale-110",
                isCompleted && "bg-success text-white",
                !isCurrent && !isCompleted && "bg-text-muted/20 text-text-muted group-hover:bg-text-muted/30"
              )}
            >
              {isCompleted ? <Check className="w-4 h-4" /> : lesson.number}
            </div>
            {index < lessons.length - 1 && (
              <div
                className={cn(
                  "hidden sm:block w-8 h-0.5 mt-4 -mb-4",
                  isCompleted ? "bg-success" : "bg-text-muted/20"
                )}
              />
            )}
          </Link>
        );
      })}
    </div>
  );
}

export function ProgressBar({ className }: { className?: string }) {
  const pathname = usePathname();
  const currentLessonIndex = lessons.findIndex(
    (lesson) => `/lessons/${lesson.slug}` === pathname
  );

  const progress =
    currentLessonIndex >= 0
      ? ((currentLessonIndex + 1) / lessons.length) * 100
      : 0;

  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-text-secondary">Course Progress</span>
        <span className="text-sm font-medium text-text-primary">
          {currentLessonIndex + 1} of {lessons.length}
        </span>
      </div>
      <div className="h-2 bg-text-muted/20 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
