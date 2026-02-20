"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { Clock, ArrowRight } from "lucide-react";
import { lessons, getTotalDuration } from "@/lib/lessons";
import { formatDuration } from "@/lib/utils";

export function CourseTimeline() {
  const totalDuration = getTotalDuration();

  return (
    <section className="py-20 bg-bg-secondary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
            Course Overview
          </h2>
          <p className="text-lg text-text-secondary">
            10 lessons • {formatDuration(totalDuration)} total
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line (desktop) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-text-muted/20 -translate-x-1/2" />

          <div className="space-y-6 lg:space-y-0">
            {lessons.map((lesson, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={lesson.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className={cn(
                    "relative lg:grid lg:grid-cols-2 lg:gap-8",
                    !isEven && "lg:direction-rtl"
                  )}
                >
                  {/* Timeline dot (desktop) */}
                  <div className="hidden lg:flex absolute left-1/2 top-6 -translate-x-1/2 z-10">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center",
                        "bg-white border-4 border-accent-primary",
                        "text-accent-primary font-bold text-sm"
                      )}
                    >
                      {lesson.number}
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    className={cn(
                      "lg:col-span-1",
                      isEven ? "lg:pr-12" : "lg:pl-12 lg:col-start-2"
                    )}
                  >
                    <Link
                      href={`/lessons/${lesson.slug}`}
                      className={cn(
                        "group block p-6 rounded-2xl bg-white",
                        "border border-text-muted/10",
                        "hover:border-accent-primary/30 hover:shadow-lg",
                        "transition-all duration-300"
                      )}
                    >
                      <div className="flex items-start gap-4">
                        {/* Mobile number */}
                        <div
                          className={cn(
                            "lg:hidden flex-shrink-0 w-10 h-10 rounded-full",
                            "flex items-center justify-center",
                            "bg-accent-primary text-white font-bold"
                          )}
                        >
                          {lesson.number}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs text-text-muted uppercase tracking-wide">
                              Lesson {lesson.number}
                            </span>
                            <span className="text-text-muted">•</span>
                            <span className="flex items-center gap-1 text-xs text-text-muted">
                              <Clock className="w-3 h-3" />
                              {lesson.duration} min
                            </span>
                          </div>

                          <h3 className="font-semibold text-text-primary text-lg mb-2 group-hover:text-accent-primary transition-colors">
                            {lesson.title}
                          </h3>

                          <p className="text-text-secondary text-sm line-clamp-2">
                            {lesson.description}
                          </p>

                          <div className="mt-4 flex items-center gap-1 text-accent-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                            Start lesson
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>

                  {/* Empty column for alternating layout */}
                  <div className="hidden lg:block lg:col-span-1" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            href="/lessons/1-what-is-cursor"
            className={cn(
              "inline-flex items-center gap-2 px-8 py-4 rounded-xl",
              "bg-accent-primary text-white font-semibold",
              "hover:bg-accent-primary-hover transition-colors",
              "shadow-lg shadow-accent-primary/25"
            )}
          >
            Begin Your Journey
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
