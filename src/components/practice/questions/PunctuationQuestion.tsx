import { CheckCircle2, XCircle } from "lucide-react";
import { formatPunctuatedSentence } from "@/lib/engine/grade";
import { MineableText } from "@/components/vocab/MineableText";
import { cn } from "@/lib/utils";
import type { PunctuationQuestion as PunctuationQuestionType } from "@/types";

interface PunctuationQuestionProps {
  question: PunctuationQuestionType;
  selected: string | null;
  isChecked: boolean;
  onSelect: (value: string) => void;
}

export function PunctuationQuestion({
  question,
  selected,
  isChecked,
  onSelect,
}: PunctuationQuestionProps) {
  const hasSelection = selected !== null;
  const isCorrect = selected === question.answer;
  const fullSentence = formatPunctuatedSentence(
    question.beforeSlot,
    isChecked ? question.answer : selected ?? "",
    question.afterSlot
  );

  const renderSlotChip = (value: string | null) => {
    if (value === null) return " ? ";
    if (value === "") return "∅";
    return value;
  };

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
      <p className="text-sm font-medium text-slate-500">{question.prompt}</p>

      {/* Interactive live sentence preview */}
      <div className="mt-4 rounded-xl border border-slate-200/90 bg-slate-50/80 p-5 sm:p-6">
        <p className="font-serif text-lg leading-[1.95] text-slate-900 sm:text-xl">
          <span>
            <MineableText
              text={question.beforeSlot}
              fullText={fullSentence}
              baseOffset={0}
              sourceTitle={question.skillTag}
            />
          </span>
          <span
            className={cn(
              "mx-1 inline-flex min-w-8 items-center justify-center rounded-md border px-2 py-0.5 font-mono text-base font-bold transition-all",
              !hasSelection &&
                "border-dashed border-amber-400 bg-amber-50 text-amber-700",
              hasSelection &&
                !isChecked &&
                "border-blue-600 bg-blue-100 text-blue-900",
              isChecked &&
                isCorrect &&
                "border-emerald-600 bg-emerald-100 text-emerald-900",
              isChecked &&
                !isCorrect &&
                "border-rose-500 bg-rose-100 text-rose-900 line-through"
            )}
          >
            {renderSlotChip(selected)}
          </span>
          {isChecked && !isCorrect && (
            <span className="mr-1 inline-flex min-w-8 items-center justify-center rounded-md border border-emerald-600 bg-emerald-100 px-2 py-0.5 font-mono text-base font-bold text-emerald-900">
              {renderSlotChip(question.answer)}
            </span>
          )}
          <span>
            <MineableText
              text={question.afterSlot}
              fullText={fullSentence}
              baseOffset={Math.max(0, fullSentence.indexOf(question.afterSlot))}
              sourceTitle={question.skillTag}
            />
          </span>
        </p>
        <p className="mt-3 text-xs text-slate-500">
          Select an option below to preview punctuation, or click any word to save it to your Word Bank.
        </p>
      </div>

      {/* Punctuation options */}
      <div
        className="mt-6 grid gap-3 sm:grid-cols-2"
        role="radiogroup"
        aria-label="Punctuation choices"
      >
        {question.options.map((opt) => {
          const isSelected = selected === opt.value;
          const isCorrectOption = opt.value === question.answer;

          let stateStyle =
            "border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40";
          if (!isChecked && isSelected) {
            stateStyle =
              "border-blue-600 bg-blue-50/70 text-blue-900 ring-1 ring-blue-600";
          } else if (isChecked && isCorrectOption) {
            stateStyle =
              "border-emerald-500 bg-emerald-50/80 text-emerald-900 ring-1 ring-emerald-500";
          } else if (isChecked && isSelected && !isCorrectOption) {
            stateStyle =
              "border-rose-400 bg-rose-50/80 text-rose-900 ring-1 ring-rose-400";
          } else if (isChecked) {
            stateStyle = "border-slate-200 bg-slate-50/40 text-slate-500 opacity-70";
          }

          return (
            <button
              key={opt.label}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isChecked}
              onClick={() => onSelect(opt.value)}
              className={cn(
                "flex items-center justify-between gap-2 rounded-xl border px-4 py-3.5 text-left text-sm font-semibold transition-all sm:text-base",
                stateStyle,
                !isChecked && "cursor-pointer"
              )}
            >
              <span>{opt.label}</span>
              {isChecked && isCorrectOption && (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              )}
              {isChecked && isSelected && !isCorrectOption && (
                <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
