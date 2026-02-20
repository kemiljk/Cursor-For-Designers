"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Check, X, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

interface QuizProps {
  question: string;
  options: QuizOption[];
  explanation?: string;
  className?: string;
}

export function Quiz({ question, options, explanation, className }: QuizProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const selectedOption = options.find((opt) => opt.id === selectedId);
  const isCorrect = selectedOption?.isCorrect ?? false;

  const handleSelect = (optionId: string) => {
    if (showResult) return;
    setSelectedId(optionId);
  };

  const handleSubmit = () => {
    if (!selectedId) return;
    setShowResult(true);
  };

  const handleReset = () => {
    setSelectedId(null);
    setShowResult(false);
  };

  return (
    <div
      className={cn(
        "rounded-xl border border-text-muted/20 bg-bg-secondary p-6 my-8",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-full bg-accent-secondary/10 flex items-center justify-center">
          <HelpCircle className="w-4 h-4 text-accent-secondary" />
        </div>
        <span className="text-sm font-semibold text-accent-secondary uppercase tracking-wide">
          Knowledge Check
        </span>
      </div>

      {/* Question */}
      <h4 className="text-lg font-semibold text-text-primary mb-4">
        {question}
      </h4>

      {/* Options */}
      <div className="space-y-3 mb-6">
        {options.map((option) => {
          const isSelected = selectedId === option.id;
          const showCorrectness = showResult && isSelected;

          return (
            <button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              disabled={showResult}
              className={cn(
                "w-full text-left px-4 py-3 rounded-lg border-2 transition-all duration-200",
                "focus:outline-none focus:ring-2 focus:ring-accent-primary/50",
                !showResult && [
                  "hover:border-accent-primary/50 hover:bg-accent-primary/5",
                  isSelected
                    ? "border-accent-primary bg-accent-primary/5"
                    : "border-text-muted/20 bg-white",
                ],
                showResult && [
                  isSelected && option.isCorrect && "border-success bg-success/10",
                  isSelected && !option.isCorrect && "border-error bg-error/10",
                  !isSelected && option.isCorrect && "border-success/50 bg-success/5",
                  !isSelected && !option.isCorrect && "border-text-muted/10 bg-white opacity-50",
                ]
              )}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0",
                    !showResult && [
                      isSelected
                        ? "border-accent-primary bg-accent-primary"
                        : "border-text-muted/30",
                    ],
                    showCorrectness && option.isCorrect && "border-success bg-success",
                    showCorrectness && !option.isCorrect && "border-error bg-error",
                    showResult && !isSelected && option.isCorrect && "border-success bg-success"
                  )}
                >
                  {showResult && option.isCorrect && (
                    <Check className="w-3 h-3 text-white" />
                  )}
                  {showCorrectness && !option.isCorrect && (
                    <X className="w-3 h-3 text-white" />
                  )}
                  {!showResult && isSelected && (
                    <div className="w-2 h-2 rounded-full bg-white" />
                  )}
                </div>
                <span
                  className={cn(
                    "text-text-primary",
                    showResult && !isSelected && !option.isCorrect && "text-text-muted"
                  )}
                >
                  {option.text}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Result & Actions */}
      <AnimatePresence mode="wait">
        {!showResult ? (
          <motion.button
            key="submit"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleSubmit}
            disabled={!selectedId}
            className={cn(
              "px-6 py-2.5 rounded-lg font-medium transition-all duration-200",
              selectedId
                ? "bg-accent-primary text-white hover:bg-accent-primary-hover"
                : "bg-text-muted/20 text-text-muted cursor-not-allowed"
            )}
          >
            Check Answer
          </motion.button>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {/* Result message */}
            <div
              className={cn(
                "flex items-center gap-2 px-4 py-3 rounded-lg",
                isCorrect ? "bg-success/10" : "bg-error/10"
              )}
            >
              {isCorrect ? (
                <>
                  <Check className="w-5 h-5 text-success" />
                  <span className="font-medium text-success">
                    Correct! Great job!
                  </span>
                </>
              ) : (
                <>
                  <X className="w-5 h-5 text-error" />
                  <span className="font-medium text-error">
                    Not quite. Try again!
                  </span>
                </>
              )}
            </div>

            {/* Explanation */}
            {explanation && isCorrect && (
              <p className="text-text-secondary text-sm leading-relaxed">
                {explanation}
              </p>
            )}

            {/* Try again button */}
            {!isCorrect && (
              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-lg font-medium bg-text-primary text-white hover:bg-text-primary/90 transition-colors"
              >
                Try Again
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
