"use client";

import { useState } from "react";
import { CheckCircle2, ChevronRight, Loader2, AlertCircle, Info } from "lucide-react";
import { clsx } from "clsx";

interface Option {
  label: string;
  value: string;
}

interface Question {
  id: string;
  priority: "critical" | "high" | "mid";
  question: string;
  rationale: string;
  options: Option[];
  allowFreeText?: boolean;
}

// The answer shape sent to the Refiner per question
export interface QuestionAnswer {
  question: string;
  selected: string[];   // labels of selected options
  freeText: string;     // always present (may be empty)
}

interface WizardProps {
  questions: Question[];
  onRefine: (answers: Record<string, QuestionAnswer>) => void;
  isLoading: boolean;
  oracleError?: string | null;
}

const PRIORITY_CONFIG = {
  critical: {
    label: "Critical",
    className: "text-red-400 bg-red-400/10 border-red-400/20",
    icon: AlertCircle,
  },
  high: {
    label: "High Priority",
    className: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    icon: Info,
  },
  mid: {
    label: "Good to Know",
    className: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    icon: Info,
  },
};

function isQuestionAnswered(selected: string[], freeText: string): boolean {
  return selected.length > 0 || freeText.trim().length > 0;
}

export function Wizard({ questions, onRefine, isLoading, oracleError }: WizardProps) {
  // Multi-select: array of selected option labels per question
  const [selected, setSelected] = useState<Record<string, string[]>>({});
  // Free text: one string per question
  const [freeTexts, setFreeTexts] = useState<Record<string, string>>({});

  const toggleOption = (questionId: string, label: string) => {
    setSelected((prev) => {
      const current = prev[questionId] ?? [];
      const isOn = current.includes(label);
      return {
        ...prev,
        [questionId]: isOn ? current.filter((v) => v !== label) : [...current, label],
      };
    });
  };

  const setFreeText = (questionId: string, text: string) => {
    setFreeTexts((prev) => ({ ...prev, [questionId]: text }));
  };

  // Build the structured answer object to send to the Refiner
  const buildAnswers = (): Record<string, QuestionAnswer> => {
    const result: Record<string, QuestionAnswer> = {};
    for (const q of questions) {
      result[q.id] = {
        question: q.question,
        selected: selected[q.id] ?? [],
        freeText: freeTexts[q.id] ?? "",
      };
    }
    return result;
  };

  // If Oracle failed or returned no questions, show a bypass state
  if (!questions || questions.length === 0) {
    return (
      <div className="flex flex-col h-full bg-[#0a0a0a] border-r border-[#1a1a1a] p-8">
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-2">Refinement</h2>
          <p className="text-gray-500 text-sm">Your prompt is already well-structured.</p>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-4">
          <div className="w-12 h-12 rounded-2xl bg-[#1a1a1a] border border-[#333] flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-gray-500" />
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            The generated prompt is ready to use as-is. Copy it from the right panel.
          </p>
          {oracleError && (
            <details className="mt-4 text-left w-full">
              <summary className="text-[10px] text-red-400/60 cursor-pointer uppercase tracking-widest hover:text-red-400 transition-colors">
                Debug: Oracle error
              </summary>
              <pre className="mt-2 text-[9px] text-red-400/50 bg-red-400/5 border border-red-400/10 rounded p-3 whitespace-pre-wrap leading-relaxed">
                {oracleError}
              </pre>
            </details>
          )}
        </div>
        <div className="mt-8 pt-8 border-t border-[#1a1a1a]">
          <button
            onClick={() => onRefine({})}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 py-4 bg-[#1a1a1a] border border-[#333] text-gray-400 rounded-2xl font-semibold hover:bg-[#222] disabled:opacity-50 transition-all text-sm"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Use as-is"}
          </button>
        </div>
      </div>
    );
  }

  const criticalQuestions = questions.filter((q) => q.priority === "critical");

  const isComplete = criticalQuestions.length > 0
    ? criticalQuestions.every((q) =>
        isQuestionAnswered(selected[q.id] ?? [], freeTexts[q.id] ?? "")
      )
    : questions.every((q) =>
        isQuestionAnswered(selected[q.id] ?? [], freeTexts[q.id] ?? "")
      );

  // Sort: critical first, then high, then mid
  const sortedQuestions = [...questions].sort((a, b) => {
    const order = { critical: 0, high: 1, mid: 2 };
    return order[a.priority] - order[b.priority];
  });

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] border-r border-[#1a1a1a] overflow-y-auto p-8">
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-2">Refine your prompt</h2>
        <p className="text-gray-500 text-sm">
          {criticalQuestions.length > 0
            ? `Answer the ${criticalQuestions.length > 1 ? `${criticalQuestions.length} critical questions` : "critical question"} to unlock refinement.`
            : "Select all that apply — or add your own."}
        </p>
      </div>

      <div className="space-y-8 flex-1">
        {sortedQuestions.map((q, idx) => {
          const config = PRIORITY_CONFIG[q.priority];
          const PriorityIcon = config.icon;
          const selectedForQ = selected[q.id] ?? [];
          const freeTextForQ = freeTexts[q.id] ?? "";
          const answered = isQuestionAnswered(selectedForQ, freeTextForQ);

          return (
            <div key={q.id} className="space-y-3">
              {/* Priority badge + answered indicator */}
              <div className="flex items-center justify-between">
                <span
                  className={clsx(
                    "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                    config.className
                  )}
                >
                  <PriorityIcon className="w-2.5 h-2.5" />
                  {config.label}
                </span>
                {answered && (
                  <span className="text-[10px] text-green-400/60 uppercase tracking-widest font-mono">
                    ✓ answered
                  </span>
                )}
              </div>

              {/* Question + rationale */}
              <div className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#1a1a1a] border border-[#333] text-[10px] flex items-center justify-center text-gray-400 font-bold mt-0.5">
                  {idx + 1}
                </span>
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-medium text-gray-200 leading-relaxed">
                    {q.question}
                  </p>
                  <p className="text-xs text-gray-500 leading-relaxed italic">
                    {q.rationale}
                  </p>
                </div>
              </div>

              {/* Multi-select options */}
              <div className="grid gap-2 pl-9">
                {q.options.map((opt) => {
                  const isOn = selectedForQ.includes(opt.label);
                  return (
                    <button
                      key={opt.value}
                      onClick={() => toggleOption(q.id, opt.label)}
                      className={clsx(
                        "group relative text-left px-4 py-3 rounded-xl border text-sm transition-all duration-200 flex items-center justify-between",
                        isOn
                          ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.08)]"
                          : "bg-[#111] text-gray-400 border-[#222] hover:border-[#555] hover:bg-[#161616]"
                      )}
                    >
                      <span>{opt.label}</span>
                      {isOn && (
                        <CheckCircle2 className="w-4 h-4 text-black animate-in zoom-in duration-200 flex-shrink-0" />
                      )}
                    </button>
                  );
                })}

                {/* Free text — always visible */}
                <input
                  type="text"
                  placeholder="Add your own detail..."
                  value={freeTextForQ}
                  className="w-full bg-[#111] border border-[#222] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#444] transition-all"
                  onChange={(e) => setFreeText(q.id, e.target.value)}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 pt-8 border-t border-[#1a1a1a]">
        {!isComplete && criticalQuestions.length > 0 && (
          <p className="text-xs text-red-400/70 text-center mb-3">
            Answer the critical {criticalQuestions.length === 1 ? "question" : "questions"} above to continue.
          </p>
        )}
        <button
          onClick={() => onRefine(buildAnswers())}
          disabled={isLoading || !isComplete}
          className="w-full flex items-center justify-center gap-2 py-4 bg-white text-black rounded-2xl font-semibold hover:bg-gray-200 disabled:opacity-50 transition-all"
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              Improve Prompt
              <ChevronRight className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
