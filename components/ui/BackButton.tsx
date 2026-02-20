"use client";

import { ArrowLeft } from "lucide-react";

export function BackButton() {
  return (
    <button
      onClick={() => window.history.back()}
      className="mt-8 inline-flex items-center gap-2 text-text-muted hover:text-text-primary transition-colors"
    >
      <ArrowLeft className="w-4 h-4" />
      Go back
    </button>
  );
}
