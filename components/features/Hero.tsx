"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRight, BookOpen } from "lucide-react";
import { motion } from "motion/react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-secondary/5 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(var(--text-primary) 1px, transparent 1px),
                             linear-gradient(90deg, var(--text-primary) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-32">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2 rounded-full",
                "bg-accent-secondary/10 text-accent-secondary text-sm font-medium",
                "border border-accent-secondary/20"
              )}
            >
              <BookOpen className="w-4 h-4" />
              Internal Training Resource
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-8 text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight"
          >
            Cursor for{" "}
            <span className="gradient-text">Designers</span>
          </motion.h1>

          {/* Subhead */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-text-secondary leading-relaxed max-w-2xl mx-auto"
          >
            Learn to build interactive prototypes using Cursor. 
            This guide takes you from zero coding knowledge to deploying your first project.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/lessons/1-what-is-cursor"
              className={cn(
                "group flex items-center gap-2 px-8 py-4 rounded-xl",
                "bg-accent-primary text-white font-semibold text-lg",
                "hover:bg-accent-primary-hover transition-all duration-200",
                "shadow-lg shadow-accent-primary/25 hover:shadow-xl hover:shadow-accent-primary/30",
                "hover:-translate-y-0.5"
              )}
            >
              Start Learning
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/resources"
              className={cn(
                "px-8 py-4 rounded-xl font-semibold text-lg",
                "text-text-primary border-2 border-text-muted/20",
                "hover:border-accent-primary/50 hover:bg-accent-primary/5",
                "transition-all duration-200"
              )}
            >
              View Resources
            </Link>
          </motion.div>

          {/* Hero illustration placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 relative"
          >
            <div
              className={cn(
                "aspect-video max-w-4xl mx-auto rounded-2xl overflow-hidden",
                "bg-bg-code border border-text-muted/10",
                "shadow-2xl shadow-text-primary/10"
              )}
            >
              {/* Animated illustration placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-8">
                    {/* Design sketch */}
                    <div className="w-32 h-32 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                      <div className="space-y-2">
                        <div className="w-16 h-2 bg-white/20 rounded" />
                        <div className="w-12 h-2 bg-white/20 rounded" />
                        <div className="w-8 h-6 bg-accent-primary/40 rounded mt-3" />
                      </div>
                    </div>

                    {/* Arrow */}
                    <motion.div
                      animate={{ x: [0, 10, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <ArrowRight className="w-8 h-8 text-white/30" />
                    </motion.div>

                    {/* Browser window */}
                    <div className="w-40 h-32 rounded-xl bg-white/5 border border-white/10 overflow-hidden">
                      <div className="h-6 bg-white/5 flex items-center gap-1.5 px-2">
                        <div className="w-2 h-2 rounded-full bg-[#FF5F57]" />
                        <div className="w-2 h-2 rounded-full bg-[#FEBC2E]" />
                        <div className="w-2 h-2 rounded-full bg-[#28C840]" />
                      </div>
                      <div className="p-3 space-y-2">
                        <div className="w-full h-2 bg-accent-primary/40 rounded" />
                        <div className="w-3/4 h-2 bg-white/20 rounded" />
                        <div className="w-12 h-5 bg-accent-primary rounded mt-2" />
                      </div>
                    </div>
                  </div>
                  <p className="mt-6 text-white/40 text-sm">
                    From design sketch to working prototype
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
