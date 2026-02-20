"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import {
  Download,
  FolderTree,
  Rocket,
  Package,
  Blocks,
  Globe,
} from "lucide-react";

const outcomes = [
  {
    icon: Download,
    title: "Download and set up Cursor",
    description: "Get started in minutes with the AI-powered code editor",
  },
  {
    icon: FolderTree,
    title: "Understand files, folders, and the terminal",
    description: "Navigate code projects with confidence",
  },
  {
    icon: Rocket,
    title: "Create your first React project",
    description: "Build a real web application from scratch",
  },
  {
    icon: Package,
    title: "Install and use packages",
    description: "Leverage pre-built code to enhance your prototypes",
  },
  {
    icon: Blocks,
    title: "Build real UI components",
    description: "Create reusable pieces just like Figma symbols",
  },
  {
    icon: Globe,
    title: "Deploy to a live URL",
    description: "Share your prototype with stakeholders",
  },
];

export function Outcomes() {
  return (
    <section className="py-16 bg-bg-secondary">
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
            What You&apos;ll Learn
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            By the end of this course, you&apos;ll be able to turn designs
            into working prototypes.
          </p>
        </motion.div>

        {/* Outcomes grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {outcomes.map((outcome, index) => {
            const Icon = outcome.icon;
            return (
              <motion.div
                key={outcome.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={cn(
                  "group p-6 rounded-2xl",
                  "bg-white border border-text-muted/10",
                  "hover:border-accent-primary/30 hover:shadow-lg hover:shadow-accent-primary/5",
                  "transition-all duration-300"
                )}
              >
                <div
                  className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
                    "bg-accent-primary/10 group-hover:bg-accent-primary/20",
                    "transition-colors"
                  )}
                >
                  <Icon className="w-6 h-6 text-accent-primary" />
                </div>
                <h3 className="font-semibold text-text-primary mb-2">
                  {outcome.title}
                </h3>
                <p className="text-text-secondary text-sm">
                  {outcome.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
