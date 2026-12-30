import { CheckCircle2, XCircle } from "lucide-react";
import { MineableText } from "@/components/vocab/MineableText";
import { cn } from "@/lib/utils";
import type { ClozeQuestion as ClozeQuestionType } from "@/types";

interface ClozeQuestionProps {
  question: ClozeQuestionType;
  selected: string;
  isChecked: boolean;
  onSelect: (value: string) => void;
}

export function ClozeQuestion({
  question,
  selected,
  isChecked,
  onSelect,
}: ClozeQuestionProps) {
  const isCorrect = selected === question.answer;
  const blankText = selected || "________";
  const filledWord = isChecked ? question.answer : selected || "___";
  const afterJoin =
    question.afterBlank.startsWith(",") ||
    question.afterBlank.startsWith(".") ||
    question.afterBlank.startsWith(";")
      ? question.afterBlank
      : ` ${question.afterBlank}`;
  const fullSentence = `${
    question.beforeBlank ? `${question.beforeBlank} ` : ""
  }${filledWord === "(no article)" ? "" : filledWord}${
    question.afterBlank ? afterJoin : ""
  }`
    .replace(/\s+/g, " ")
    .trim();

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
      <p className="text-sm font-medium text-slate-500">{question.prompt}</p>

      {/* Live-filled sentence preview */}
      <div className="mt-4 rounded-xl border border-slate-200/90 bg-slate-50/80 p-5 sm:p-6">
        <p className="font-serif text-lg leading-[1.9] text-slate-900 sm:text-xl">
          {question.beforeBlank && (
            <span>
              <MineableText
                text={question.beforeBlank}
                fullText={fullSentence}
                baseOffset={0}
                sourceTitle={question.skillTag}
              />{" "}
            </span>
          )}
          <span
            className={cn(
              "inline-block rounded-lg border-b-2 px-2.5 py-0.5 font-sans text-base font-semibold transition-colors sm:text-lg",
              !selected && "border-slate-400 bg-white text-slate-400",
              selected &&
                !isChecked &&
                "border-blue-600 bg-blue-50 text-blue-800",
              isChecked &&
                isCorrect &&
                "border-emerald-600 bg-emerald-100 text-emerald-900",
              isChecked &&
                !isCorrect &&
                "border-rose-500 bg-rose-100 text-rose-900 line-through decoration-rose-500"
            )}
          >
            {blankText}
          </span>
          {isChecked && !isCorrect && (
            <span className="ml-1.5 inline-block rounded-lg border-b-2 border-emerald-600 bg-emerald-100 px-2.5 py-0.5 font-sans text-base font-semibold text-emerald-900 sm:text-lg">
              {question.answer}
            </span>
          )}
          {question.afterBlank && (
            <span>
              {question.afterBlank.startsWith(",") ||
              question.afterBlank.startsWith(".") ||
              question.afterBlank.startsWith(";") ? (
                <MineableText
                  text={question.afterBlank}
                  fullText={fullSentence}
                  baseOffset={Math.max(
                    0,
                    fullSentence.indexOf(question.afterBlank)
                  )}
                  sourceTitle={question.skillTag}
                />
              ) : (
                <>
                  {" "}
                  <MineableText
                    text={question.afterBlank}
                    fullText={fullSentence}
                    baseOffset={Math.max(
                      0,
                      fullSentence.indexOf(question.afterBlank)
                    )}
                    sourceTitle={question.skillTag}
                  />
                </>
              )}
            </span>
          )}
        </p>
        <p className="mt-2.5 text-[11px] text-slate-400">
          Click any word in the sentence to save it to your Word Bank.
        </p>
      </div>

      {/* Option chips */}
      <div
        className="mt-6 grid gap-3 sm:grid-cols-2"
        role="radiogroup"
        aria-label="Fill in the blank options"
      >
        {question.options.map((opt) => {
          const isSelected = selected === opt;
          const isCorrectOption = opt === question.answer;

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
              key={opt}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isChecked}
              onClick={() => onSelect(opt)}
              className={cn(
                "flex items-center justify-between gap-2 rounded-xl border px-4 py-3.5 text-left text-sm font-semibold transition-all sm:text-base",
                stateStyle,
                !isChecked && "cursor-pointer"
              )}
            >
              <span>{opt}</span>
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
