import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";
import { resources, getResourcesByType } from "@/lib/resources";
import {
  Terminal,
  Keyboard,
  Code,
  Palette,
  MessageSquare,
  BookOpen,
  Users,
  Download,
  Github,
  Rocket,
  Image,
  ExternalLink,
  FileText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Resources | Cursor for Designers",
  description:
    "Cheatsheets, learning resources, and community links to help you on your coding journey.",
};

const iconMap: Record<string, React.ElementType> = {
  terminal: Terminal,
  keyboard: Keyboard,
  code: Code,
  palette: Palette,
  message: MessageSquare,
  book: BookOpen,
  users: Users,
  download: Download,
  github: Github,
  rocket: Rocket,
  image: Image,
};

export default function ResourcesPage() {
  const cheatsheets = getResourcesByType("cheatsheet");
  const learning = getResourcesByType("learning");
  const community = getResourcesByType("community");
  const tools = getResourcesByType("tool");

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-bg-secondary border-b border-text-muted/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
            <h1 className="text-4xl sm:text-5xl font-bold text-text-primary mb-4">
              Resources
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl">
              Cheatsheets, documentation, and community links to support your 
              journey from designer to designer-who-codes.
            </p>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          {/* Cheatsheets */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent-primary/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-accent-primary" />
              </div>
              <h2 className="text-2xl font-bold text-text-primary">
                Downloadable Cheatsheets
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {cheatsheets.map((resource) => {
                const Icon = iconMap[resource.icon] || FileText;
                return (
                  <ResourceCard
                    key={resource.title}
                    resource={resource}
                    Icon={Icon}
                  />
                );
              })}
            </div>
          </section>

          {/* Learning Resources */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent-secondary/10 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-accent-secondary" />
              </div>
              <h2 className="text-2xl font-bold text-text-primary">
                Recommended Learning
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {learning.map((resource) => {
                const Icon = iconMap[resource.icon] || BookOpen;
                return (
                  <ResourceCard
                    key={resource.title}
                    resource={resource}
                    Icon={Icon}
                  />
                );
              })}
            </div>
          </section>

          {/* Tools */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
                <Download className="w-5 h-5 text-success" />
              </div>
              <h2 className="text-2xl font-bold text-text-primary">
                Essential Tools
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {tools.map((resource) => {
                const Icon = iconMap[resource.icon] || Download;
                return (
                  <ResourceCard
                    key={resource.title}
                    resource={resource}
                    Icon={Icon}
                    compact
                  />
                );
              })}
            </div>
          </section>

          {/* Community */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-warning" />
              </div>
              <h2 className="text-2xl font-bold text-text-primary">
                Community
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {community.map((resource) => {
                const Icon = iconMap[resource.icon] || Users;
                return (
                  <ResourceCard
                    key={resource.title}
                    resource={resource}
                    Icon={Icon}
                  />
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function ResourceCard({
  resource,
  Icon,
  compact = false,
}: {
  resource: (typeof resources)[0];
  Icon: React.ElementType;
  compact?: boolean;
}) {
  const isExternal = resource.href.startsWith("http");
  const Component = isExternal ? "a" : Link;
  const externalProps = isExternal
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Component
      href={resource.href}
      {...externalProps}
      className={cn(
        "group block p-5 rounded-xl bg-white border border-text-muted/10",
        "hover:border-accent-primary/30 hover:shadow-lg transition-all duration-200",
        compact && "p-4"
      )}
    >
      <div className="flex items-start gap-4">
        <div
          className={cn(
            "flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center",
            "bg-bg-secondary group-hover:bg-accent-primary/10 transition-colors",
            compact && "w-8 h-8"
          )}
        >
          <Icon
            className={cn(
              "w-5 h-5 text-text-muted group-hover:text-accent-primary transition-colors",
              compact && "w-4 h-4"
            )}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3
              className={cn(
                "font-semibold text-text-primary group-hover:text-accent-primary transition-colors",
                compact && "text-sm"
              )}
            >
              {resource.title}
            </h3>
            {isExternal && (
              <ExternalLink className="w-3.5 h-3.5 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
            )}
          </div>
          {!compact && (
            <p className="text-text-secondary text-sm mt-1 line-clamp-2">
              {resource.description}
            </p>
          )}
        </div>
      </div>
    </Component>
  );
}
