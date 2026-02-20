"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
  highlightLines?: number[];
  className?: string;
}

const languageLabels: Record<string, string> = {
  bash: "Terminal",
  shell: "Terminal",
  typescript: "TypeScript",
  tsx: "TypeScript",
  javascript: "JavaScript",
  jsx: "JavaScript",
  css: "CSS",
  json: "JSON",
  html: "HTML",
};

export function CodeBlock({
  code,
  language = "typescript",
  filename,
  showLineNumbers = true,
  highlightLines = [],
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = code.trim().split("\n");
  const isTerminal = language === "bash" || language === "shell";

  return (
    <div
      className={cn(
        "group relative rounded-xl overflow-hidden",
        "bg-bg-code shadow-lg",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#16161E] border-b border-white/5">
        <div className="flex items-center gap-2">
          {/* Window dots */}
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
            <div className="w-3 h-3 rounded-full bg-[#28C840]" />
          </div>
          {/* Filename or language label */}
          <span className="ml-3 text-sm text-white/50 font-mono">
            {filename || (isTerminal ? (
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5" />
                Terminal
              </span>
            ) : (
              languageLabels[language] || language
            ))}
          </span>
        </div>
        {/* Copy button */}
        <button
          onClick={copyToClipboard}
          className={cn(
            "flex items-center gap-1.5 px-2 py-1 rounded text-xs",
            "text-white/50 hover:text-white hover:bg-white/10",
            "transition-all duration-200",
            "opacity-0 group-hover:opacity-100 focus:opacity-100"
          )}
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-success" />
              <span className="text-success">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code content */}
      <div className="overflow-x-auto">
        <pre className="p-4 text-sm leading-relaxed">
          <code className="font-mono">
            {lines.map((line, index) => {
              const lineNumber = index + 1;
              const isHighlighted = highlightLines.includes(lineNumber);

              return (
                <div
                  key={index}
                  className={cn(
                    "flex",
                    isHighlighted && "bg-accent-primary/10 -mx-4 px-4"
                  )}
                >
                  {showLineNumbers && (
                    <span
                      className={cn(
                        "select-none mr-4 text-white/20 w-6 text-right flex-shrink-0",
                        isHighlighted && "text-accent-primary/60"
                      )}
                    >
                      {lineNumber}
                    </span>
                  )}
                  <span className="text-white/90 flex-1">
                    {highlightSyntax(line, language)}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
}

const syntaxColors = {
  comment: "#5C6370",
  string: "#98C379",
  keyword: "#C678DD",
  number: "#D19A66",
  variable: "#E5C07B",
  function: "#61AFEF",
};

function highlightSyntax(line: string, language: string): React.ReactNode {
  if (language === "bash" || language === "shell") {
    if (line.startsWith("#")) {
      return <span style={{ color: syntaxColors.comment }}>{line}</span>;
    }
    const parts = line.split(" ");
    return (
      <>
        <span style={{ color: syntaxColors.function }}>{parts[0]}</span>
        {parts.length > 1 && (
          <span style={{ color: "rgba(255,255,255,0.9)" }}> {parts.slice(1).join(" ")}</span>
        )}
      </>
    );
  }

  const tokens: Array<{ text: string; color?: string }> = [];
  let remaining = line;
  
  while (remaining.length > 0) {
    let matched = false;
    
    // Comments
    const commentMatch = remaining.match(/^(\/\/.*$|\/\*[\s\S]*?\*\/)/);
    if (commentMatch) {
      tokens.push({ text: commentMatch[0], color: syntaxColors.comment });
      remaining = remaining.slice(commentMatch[0].length);
      matched = true;
      continue;
    }
    
    // Strings
    const stringMatch = remaining.match(/^(['"`])(?:(?!\1)[^\\]|\\.)*\1/);
    if (stringMatch) {
      tokens.push({ text: stringMatch[0], color: syntaxColors.string });
      remaining = remaining.slice(stringMatch[0].length);
      matched = true;
      continue;
    }
    
    // Keywords
    const keywordMatch = remaining.match(/^(const|let|var|function|return|if|else|for|while|import|export|from|default|async|await|try|catch|class|extends|new|this|typeof|interface|type)\b/);
    if (keywordMatch) {
      tokens.push({ text: keywordMatch[0], color: syntaxColors.keyword });
      remaining = remaining.slice(keywordMatch[0].length);
      matched = true;
      continue;
    }
    
    // Numbers
    const numberMatch = remaining.match(/^\d+\.?\d*/);
    if (numberMatch) {
      tokens.push({ text: numberMatch[0], color: syntaxColors.number });
      remaining = remaining.slice(numberMatch[0].length);
      matched = true;
      continue;
    }
    
    // Component/Class names (PascalCase)
    const componentMatch = remaining.match(/^[A-Z][a-zA-Z0-9]*/);
    if (componentMatch) {
      tokens.push({ text: componentMatch[0], color: syntaxColors.variable });
      remaining = remaining.slice(componentMatch[0].length);
      matched = true;
      continue;
    }
    
    // Function calls
    const funcMatch = remaining.match(/^([a-zA-Z_][a-zA-Z0-9_]*)(\s*\()/);
    if (funcMatch) {
      tokens.push({ text: funcMatch[1], color: syntaxColors.function });
      tokens.push({ text: funcMatch[2] });
      remaining = remaining.slice(funcMatch[0].length);
      matched = true;
      continue;
    }
    
    // Identifiers
    const identMatch = remaining.match(/^[a-zA-Z_][a-zA-Z0-9_]*/);
    if (identMatch) {
      tokens.push({ text: identMatch[0] });
      remaining = remaining.slice(identMatch[0].length);
      matched = true;
      continue;
    }
    
    // Default: take one character
    if (!matched) {
      tokens.push({ text: remaining[0] });
      remaining = remaining.slice(1);
    }
  }
  
  return (
    <>
      {tokens.map((token, i) => (
        token.color 
          ? <span key={i} style={{ color: token.color }}>{token.text}</span>
          : <span key={i}>{token.text}</span>
      ))}
    </>
  );
}

export function InlineCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="px-1.5 py-0.5 rounded bg-bg-secondary text-accent-primary font-mono text-[0.9em]">
      {children}
    </code>
  );
}
