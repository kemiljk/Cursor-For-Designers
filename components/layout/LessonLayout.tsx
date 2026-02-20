"use client";

import { cn } from "@/lib/utils";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { NavigationFooter } from "./NavigationFooter";
import { ProgressBar, ProgressTracker } from "./ProgressTracker";
import { TableOfContents } from "./TableOfContents";
import { Clock, BookOpen } from "lucide-react";
import { motion } from "motion/react";

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

interface LessonLayoutProps {
  slug: string;
  number: number;
  title: string;
  description: string;
  duration: number;
  learningGoal: string;
  tocItems: TOCItem[];
  children: React.ReactNode;
}

export function LessonLayout({
  slug,
  number,
  title,
  description,
  duration,
  learningGoal,
  tocItems,
  children,
}: LessonLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Progress bar (mobile) */}
        <div className="lg:hidden bg-bg-secondary border-b border-text-muted/10 px-4 py-3">
          <ProgressBar />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
          <div className="lg:grid lg:grid-cols-[1fr_280px] lg:gap-12">
            {/* Main content */}
            <article className="max-w-3xl">
              {/* Lesson header */}
              <motion.header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-8"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-accent-primary/10 text-accent-primary text-sm font-medium">
                    Lesson {number}
                  </span>
                  <div className="flex items-center gap-1.5 text-text-muted text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{duration} min</span>
                  </div>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
                  {title}
                </h1>

                <p className="text-lg text-text-secondary leading-relaxed">
                  {description}
                </p>

                {/* Learning goal */}
                <div className="mt-6 p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-4 h-4 text-accent-secondary" />
                    <span className="text-sm font-semibold text-accent-secondary uppercase tracking-wide">
                      Learning Goal
                    </span>
                  </div>
                  <p className="text-text-primary">{learningGoal}</p>
                </div>
              </motion.header>

              {/* Lesson content */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="prose-content"
              >
                {children}
              </motion.div>

              {/* Navigation */}
              <NavigationFooter currentSlug={slug} />
            </article>

            {/* Sidebar (desktop) */}
            <aside className="hidden lg:block">
              <div className="sticky top-24 space-y-8">
                {/* Progress tracker */}
                <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
                  <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-4">
                    Course Progress
                  </h4>
                  <ProgressTracker variant="vertical" />
                </div>

                {/* Table of contents */}
                {tocItems.length > 0 && (
                  <div className="p-4 rounded-xl bg-bg-secondary border border-text-muted/10">
                    <TableOfContents items={tocItems} />
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function Section({ id, title, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-24", className)}>
      <h2 className="text-2xl font-bold text-text-primary mb-4">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function SubSection({ id, title, children, className }: SectionProps) {
  return (
    <div id={id} className={cn("scroll-mt-24", className)}>
      <h3 className="text-xl font-semibold text-text-primary mb-3">{title}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
