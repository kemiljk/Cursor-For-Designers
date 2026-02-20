import { cn } from "@/lib/utils";
import {
  Lightbulb,
  Trophy,
  Pencil,
  Search,
  Target,
  Wrench,
  AlertCircle,
} from "lucide-react";

type NoteVariant =
  | "tip"
  | "milestone"
  | "practice"
  | "exploration"
  | "comfort"
  | "challenge"
  | "warning"
  | "analogy";

interface DesignerNoteProps {
  variant?: NoteVariant;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const variantConfig: Record<
  NoteVariant,
  {
    icon: React.ElementType;
    defaultTitle: string;
    bgClass: string;
    borderClass: string;
    iconClass: string;
  }
> = {
  tip: {
    icon: Lightbulb,
    defaultTitle: "Pro tip",
    bgClass: "bg-warning/10",
    borderClass: "border-warning/30",
    iconClass: "text-warning",
  },
  milestone: {
    icon: Trophy,
    defaultTitle: "Milestone",
    bgClass: "bg-success/10",
    borderClass: "border-success/30",
    iconClass: "text-success",
  },
  practice: {
    icon: Pencil,
    defaultTitle: "Practice",
    bgClass: "bg-accent-secondary/10",
    borderClass: "border-accent-secondary/30",
    iconClass: "text-accent-secondary",
  },
  exploration: {
    icon: Search,
    defaultTitle: "Exploration",
    bgClass: "bg-accent-primary/10",
    borderClass: "border-accent-primary/30",
    iconClass: "text-accent-primary",
  },
  comfort: {
    icon: Target,
    defaultTitle: "Comfort zone",
    bgClass: "bg-success/10",
    borderClass: "border-success/30",
    iconClass: "text-success",
  },
  challenge: {
    icon: Wrench,
    defaultTitle: "Build challenge",
    bgClass: "bg-accent-secondary/10",
    borderClass: "border-accent-secondary/30",
    iconClass: "text-accent-secondary",
  },
  warning: {
    icon: AlertCircle,
    defaultTitle: "Heads up",
    bgClass: "bg-error/10",
    borderClass: "border-error/30",
    iconClass: "text-error",
  },
  analogy: {
    icon: Lightbulb,
    defaultTitle: "Designer analogy",
    bgClass: "bg-bg-secondary",
    borderClass: "border-text-muted/20",
    iconClass: "text-accent-primary",
  },
};

export function DesignerNote({
  variant = "tip",
  title,
  children,
  className,
}: DesignerNoteProps) {
  const config = variantConfig[variant];
  const Icon = config.icon;
  const displayTitle = title || config.defaultTitle;

  return (
    <aside
      className={cn(
        "rounded-xl border-l-4 p-5 my-6",
        config.bgClass,
        config.borderClass,
        className
      )}
      role="note"
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
            config.bgClass
          )}
        >
          <Icon className={cn("w-4 h-4", config.iconClass)} />
        </div>
        <div className="flex-1 min-w-0">
          <h4
            className={cn(
              "font-semibold text-sm uppercase tracking-wide mb-2",
              config.iconClass
            )}
          >
            {displayTitle}
          </h4>
          <div className="text-text-primary leading-relaxed prose-content">
            {children}
          </div>
        </div>
      </div>
    </aside>
  );
}
