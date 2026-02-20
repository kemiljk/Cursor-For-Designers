"use client";

import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { glossaryTerms, GlossaryTerm } from "@/lib/glossary";
import { Search, BookOpen, Terminal, Code, Rocket } from "lucide-react";

const categoryConfig: Record<
  GlossaryTerm["category"],
  { label: string; icon: React.ElementType; color: string }
> = {
  general: { label: "General", icon: BookOpen, color: "text-accent-primary" },
  react: { label: "React", icon: Code, color: "text-accent-secondary" },
  terminal: { label: "Terminal", icon: Terminal, color: "text-success" },
  deployment: { label: "Deployment", icon: Rocket, color: "text-warning" },
};

export function GlossaryContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    GlossaryTerm["category"] | "all"
  >("all");

  const filteredTerms = useMemo(() => {
    let terms = glossaryTerms;

    if (selectedCategory !== "all") {
      terms = terms.filter((term) => term.category === selectedCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      terms = terms.filter(
        (term) =>
          term.term.toLowerCase().includes(query) ||
          term.definition.toLowerCase().includes(query)
      );
    }

    return terms.sort((a, b) => a.term.localeCompare(b.term));
  }, [searchQuery, selectedCategory]);

  const groupedTerms = useMemo(() => {
    const groups: Record<string, GlossaryTerm[]> = {};
    filteredTerms.forEach((term) => {
      const letter = term.term[0].toUpperCase();
      if (!groups[letter]) {
        groups[letter] = [];
      }
      groups[letter].push(term);
    });
    return groups;
  }, [filteredTerms]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input
            type="text"
            placeholder="Search terms..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={cn(
              "w-full pl-12 pr-4 py-3 rounded-xl",
              "bg-white border border-text-muted/20",
              "focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20",
              "outline-none transition-all"
            )}
          />
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
              selectedCategory === "all"
                ? "bg-text-primary text-white"
                : "bg-bg-secondary text-text-secondary hover:text-text-primary"
            )}
          >
            All
          </button>
          {(Object.keys(categoryConfig) as GlossaryTerm["category"][]).map(
            (category) => {
              const config = categoryConfig[category];
              const Icon = config.icon;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                    selectedCategory === category
                      ? "bg-text-primary text-white"
                      : "bg-bg-secondary text-text-secondary hover:text-text-primary"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {config.label}
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* Results count */}
      <p className="text-text-muted text-sm mb-6">
        {filteredTerms.length} term{filteredTerms.length !== 1 && "s"} found
      </p>

      {/* Terms */}
      {Object.keys(groupedTerms).length === 0 ? (
        <div className="text-center py-12">
          <p className="text-text-muted">
            No terms found matching your search.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {Object.entries(groupedTerms).map(([letter, terms]) => (
            <div key={letter}>
              <h2 className="text-2xl font-bold text-accent-primary mb-4">
                {letter}
              </h2>
              <div className="space-y-4">
                {terms.map((term) => {
                  const config = categoryConfig[term.category];
                  const Icon = config.icon;
                  return (
                    <div
                      key={term.term}
                      className={cn(
                        "p-5 rounded-xl bg-white border border-text-muted/10",
                        "hover:border-accent-primary/20 transition-colors"
                      )}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={cn(
                            "flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center",
                            "bg-bg-secondary"
                          )}
                        >
                          <Icon className={cn("w-5 h-5", config.color)} />
                        </div>
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-text-primary text-lg">
                              {term.term}
                            </h3>
                            <span
                              className={cn(
                                "px-2 py-0.5 rounded-full text-xs font-medium",
                                "bg-bg-secondary",
                                config.color
                              )}
                            >
                              {config.label}
                            </span>
                          </div>
                          <p className="text-text-secondary leading-relaxed">
                            {term.definition}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
